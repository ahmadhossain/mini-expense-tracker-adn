const MONTHS = [
  { value: '', label: 'All time' },
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
];

export default function MonthFilter({ value, onChange }) {
  const currentYear = new Date().getFullYear();

  return (
    <div>
      <label htmlFor="month-filter" className="mb-1 block text-sm font-medium text-gray-700">
        Period <span className="font-normal text-gray-400">({currentYear})</span>
      </label>
      <select
        id="month-filter"
        value={value ?? ''}
        onChange={(e) => {
          const selected = e.target.value;
          onChange(selected === '' ? null : Number(selected));
        }}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:w-auto"
      >
        {MONTHS.map((month) => (
          <option key={month.label} value={month.value}>
            {month.label}
          </option>
        ))}
      </select>
    </div>
  );
}
