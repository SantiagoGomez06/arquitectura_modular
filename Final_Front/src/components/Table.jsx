export default function Table({ columns, data, keyField = 'id', emptyMessage = 'Sin datos' }) {
  if (!data?.length) {
    return (
      <p className="py-12 text-center text-gray-500">{emptyMessage}</p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-surface-600">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead>
          <tr className="border-b border-surface-600 bg-surface-800">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 font-display text-xs font-semibold uppercase tracking-wide text-gray-400"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row[keyField]}
              className="border-b border-surface-700/50 transition hover:bg-surface-800/50"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-gray-200">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
