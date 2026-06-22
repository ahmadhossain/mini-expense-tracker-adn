import { useForm } from 'react-hook-form';
import { toInputDate, toTimestamp } from '../utils/formatDate';

function validateAmount(value) {
  if (value === '' || value == null) return 'Amount is required';
  const num = parseFloat(value);
  if (Number.isNaN(num) || num < 0.01) return 'Amount must be at least 0.01';
  if (!/^\d+(\.\d{1,2})?$/.test(String(value))) {
    return 'Amount must have at most 2 decimal places';
  }
  return true;
}

export default function ExpenseForm({
  defaultValues,
  categorySuggestions = [],
  onSubmit,
  onCancel,
  submitLabel = 'Save',
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: defaultValues ?? {
      amount: '',
      category: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    },
  });

  const handleFormSubmit = async (data) => {
    const body = {
      amount: parseFloat(data.amount),
      category: data.category.trim(),
      date: toTimestamp(data.date),
    };
    if (data.note?.trim()) {
      body.note = data.note.trim();
    }
    await onSubmit(body);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <label htmlFor="amount" className="mb-1 block text-sm font-medium text-gray-700">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0.01"
          {...register('amount', { validate: validateAmount })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="0.00"
        />
        {errors.amount && (
          <p className="mt-1 text-sm text-red-600">{errors.amount.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium text-gray-700">
          Category
        </label>
        <input
          id="category"
          list="category-suggestions"
          {...register('category', { required: 'Category is required' })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="e.g. Food"
        />
        <datalist id="category-suggestions">
          {categorySuggestions.map((cat) => (
            <option key={cat} value={cat} />
          ))}
        </datalist>
        {errors.category && (
          <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="date" className="mb-1 block text-sm font-medium text-gray-700">
          Date
        </label>
        <input
          id="date"
          type="date"
          {...register('date', { required: 'Date is required' })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        {errors.date && (
          <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="note" className="mb-1 block text-sm font-medium text-gray-700">
          Note <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="note"
          rows={3}
          {...register('note')}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Add a note..."
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export function expenseToFormValues(expense) {
  if (!expense) return undefined;
  return {
    amount: expense.amount,
    category: expense.category,
    date: toInputDate(expense.date),
    note: expense.note ?? '',
  };
}
