import { formatCurrency } from '../utils/formatCurrency';
import CategoryBreakdown from './CategoryBreakdown';
import MonthFilter from './MonthFilter';
import LoadingSpinner from './LoadingSpinner';

export default function SummaryView({
  summary,
  summaryMonth,
  onMonthChange,
  loading,
}) {
  if (loading && !summary) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <MonthFilter value={summaryMonth} onChange={onMonthChange} />

      {summary && (
        <>
          <div className="rounded-lg bg-blue-50 p-6">
            <p className="text-sm font-medium text-blue-600">Total spend</p>
            <p className="mt-1 text-3xl font-bold text-blue-900">
              {formatCurrency(summary.totalSpend)}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-base font-semibold text-gray-900">
              Breakdown by category
            </h3>
            <CategoryBreakdown
              breakdown={summary.breakdownByCategory}
              totalSpend={summary.totalSpend}
            />
          </div>
        </>
      )}
    </div>
  );
}
