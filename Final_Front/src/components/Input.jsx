export default function Input({
  label,
  error,
  className = '',
  id,
  ...props
}) {
  const inputId = id || props.name
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`rounded-lg border bg-surface-800 px-3 py-2 text-gray-100 placeholder-gray-500 outline-none transition focus:border-accent-500 focus:ring-1 focus:ring-accent-500 ${
          error ? 'border-red-500' : 'border-surface-600'
        }`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  )
}
