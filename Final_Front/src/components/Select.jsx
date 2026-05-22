export default function Select({ label, error, options = [], className = '', id, ...props }) {
  const selectId = id || props.name
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`rounded-lg border bg-surface-800 px-3 py-2 text-gray-100 outline-none transition focus:border-accent-500 focus:ring-1 focus:ring-accent-500 ${
          error ? 'border-red-500' : 'border-surface-600'
        }`}
        {...props}
      >
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          )
        )}
      </select>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  )
}
