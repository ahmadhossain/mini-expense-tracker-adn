export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      className="mb-4 flex items-start justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800"
      role="alert"
    >
      <p className="text-sm">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="ml-4 shrink-0 text-red-600 hover:text-red-800"
          aria-label="Dismiss error"
        >
          &times;
        </button>
      )}
    </div>
  );
}
