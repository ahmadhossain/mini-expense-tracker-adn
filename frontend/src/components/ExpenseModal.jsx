import ExpenseForm, { expenseToFormValues } from './ExpenseForm';

export default function ExpenseModal({
  isOpen,
  title,
  defaultValues,
  categorySuggestions,
  onSubmit,
  onClose,
  submitLabel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="expense-modal-title"
      >
        <h2 id="expense-modal-title" className="mb-4 text-lg font-semibold text-gray-900">
          {title}
        </h2>
        <ExpenseForm
          defaultValues={expenseToFormValues(defaultValues)}
          categorySuggestions={categorySuggestions}
          onSubmit={onSubmit}
          onCancel={onClose}
          submitLabel={submitLabel}
        />
      </div>
    </div>
  );
}
