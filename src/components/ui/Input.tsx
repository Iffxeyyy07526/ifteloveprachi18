interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-on-surface">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-3
          bg-surface border border-primary/10 rounded-lg
          text-on-surface placeholder:text-on-surface-muted
          focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30
          transition disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? "border-red-500/50" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
