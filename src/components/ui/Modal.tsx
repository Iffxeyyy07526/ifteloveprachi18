"use client";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
        <div className="bg-surface border border-primary/20 rounded-xl shadow-lg overflow-hidden">
          {title && (
            <div className="flex items-center justify-between p-6 border-b border-primary/10">
              <h2 className="text-lg font-semibold text-on-surface">{title}</h2>
              <button
                onClick={onClose}
                className="text-on-surface-muted hover:text-on-surface transition"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
          )}

          <div className="p-6">{children}</div>
        </div>
      </div>
    </>
  );
}
