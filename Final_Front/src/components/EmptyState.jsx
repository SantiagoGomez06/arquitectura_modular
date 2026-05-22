export default function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-surface-600 py-16 text-center">
      <span className="mb-3 text-4xl" aria-hidden>
        {icon}
      </span>
      <h3 className="font-display text-lg font-semibold text-gray-300">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
