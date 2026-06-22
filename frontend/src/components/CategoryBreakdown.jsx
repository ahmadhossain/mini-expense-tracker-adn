import { formatCurrency } from '../utils/formatCurrency'

export default function CategoryBreakdown({ breakdown, totalSpend }) {
  if (!breakdown || breakdown.length === 0) {
    return (
      <p className="text-sm text-gray-500">No spending data for this period.</p>
    )
  }

  const total =
    typeof totalSpend === 'string' ? parseFloat(totalSpend) : totalSpend

  return (
    <ul className="divide-y divide-gray-100">
      {breakdown.map((item) => {
        return (
          <li
            key={item.category}
            className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
          >
            <div>
              <p className="font-medium text-gray-900">{item.category}</p>
            </div>
            <p className="font-semibold text-gray-900">
              {formatCurrency(item.total)}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
