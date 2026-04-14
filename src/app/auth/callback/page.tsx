"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const supabase = getSupabaseClient();

        // Handle the auth callback for email confirmation
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error("Auth callback error:", error);
          setError(error.message);
          return;
        }

        if (data.session) {
          // Successfully authenticated, redirect to dashboard
          router.push("/dashboard");
        } else {
          // Check if this is an email confirmation callback
          const urlParams = new URLSearchParams(window.location.search);
          const tokenHash = urlParams.get("token_hash");
          const type = urlParams.get("type");

          if (tokenHash && type === "email") {
            // Handle email confirmation
            const { error: confirmError } = await supabase.auth.verifyOtp({
              token_hash: tokenHash,
              type: "email",
            });

            if (confirmError) {
              console.error("Email confirmation error:", confirmError);
              setError(confirmError.message);
              return;
            }

            // Success - redirect to dashboard
            router.push("/dashboard");
          } else {
            // No session and no valid confirmation params
            setError("Authentication failed. The link may have expired.");
          }
        }
      } catch (err) {
        console.error("Unexpected error in auth callback:", err);
        setError("An unexpected error occurred.");
      }
    };

    handleAuthCallback();
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6 text-red-400">
            <h1 className="text-xl font-bold mb-2">Authentication Error</h1>
            <p className="text-sm">{error}</p>
            <button
              onClick={() => router.push("/login")}
              className="mt-4 btn-primary"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-on-surface">Completing authentication...</p>
      </div>
    </div>
  );
}
