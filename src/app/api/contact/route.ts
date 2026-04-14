import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY");
  }
  return new Resend(apiKey);
}

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = contactSchema.parse(body);

    // Send email to support
    const response = await getResendClient().emails.send({
      from: "The Capital Guru <noreply@thecapitalguru.net>",
      to: "support@thecapitalguru.net",
      replyTo: validatedData.email,
      subject: `New Contact Form: ${validatedData.subject}`,
      html: `
        <div style="background: #0F0F0F; color: #e2e2e2; padding: 20px; font-family: 'Inter', sans-serif;">
          <div style="max-width: 600px; margin: 0 auto;">
            <h2 style="color: #5DD62C; margin-bottom: 20px;">New Contact Form Submission</h2>
            
            <div style="background: #202020; padding: 20px; border-radius: 8px; border: 1px solid #5DD62C33;">
              <p><strong>From:</strong> ${validatedData.name}</p>
              <p><strong>Email:</strong> ${validatedData.email}</p>
              <p><strong>Subject:</strong> ${validatedData.subject}</p>
              
              <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #5DD62C33;">
                <p><strong>Message:</strong></p>
                <p style="white-space: pre-wrap; color: #888888;">${validatedData.message}</p>
              </div>
            </div>

            <p style="color: #888888; font-size: 12px; margin-top: 20px;">
              Reply directly to this email to respond to the contact.
            </p>
          </div>
        </div>
      `,
    });

    if (response.error) {
      console.error("Resend error:", response.error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 },
      );
    }

    // Send confirmation email to user
    await getResendClient().emails.send({
      from: "The Capital Guru <noreply@thecapitalguru.net>",
      to: validatedData.email,
      subject: "We received your message - The Capital Guru",
      html: `
        <div style="background: #0F0F0F; color: #e2e2e2; padding: 20px; font-family: 'Inter', sans-serif;">
          <div style="max-width: 600px; margin: 0 auto;">
            <h2 style="color: #5DD62C; margin-bottom: 20px;">Message Received</h2>
            
            <p>Hi ${validatedData.name},</p>
            
            <p style="color: #888888; line-height: 1.6;">
              Thank you for reaching out to The Capital Guru. We've received your message and will respond within 24 hours during business hours.
            </p>

            <div style="background: #202020; padding: 20px; border-radius: 8px; border: 1px solid #5DD62C33; margin: 20px 0;">
              <p style="color: #888888; font-size: 12px; margin: 0;"><strong>Subject:</strong> ${validatedData.subject}</p>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #5DD62C33;">
              <p style="color: #888888; font-size: 12px;">
                In the meantime, you can join our community:
              </p>
              <p style="margin: 10px 0;">
                <a href="https://t.me/thecapitalguru_support" style="color: #5DD62C; text-decoration: none;">Support Group on Telegram</a> |
                <a href="https://t.me/thecapitalguru" style="color: #5DD62C; text-decoration: none;">Main Community</a>
              </p>
            </div>

            <p style="color: #888888; font-size: 12px; margin-top: 30px;">
              Regards,<br/>
              The Capital Guru Team
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.issues },
        { status: 400 },
      );
    }

    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
