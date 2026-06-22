import { useCallback, useEffect, useState } from 'react'
import ErrorMessage from './components/ErrorMessage'
import ExpenseList from './components/ExpenseList'
import ExpenseModal from './components/ExpenseModal'
import LoadingSpinner from './components/LoadingSpinner'
import SummaryView from './components/SummaryView'
import { useExpenses } from './hooks/useExpenses'

export default function App() {
  const {
    expenses,
    categories,
    summary,
    loading,
    error,
    setError,
    fetchExpenses,
    fetchCategories,
    fetchSummary,
    addExpense,
    editExpense,
    removeExpense,
  } = useExpenses()

  const [editingExpense, setEditingExpense] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [summaryMonth, setSummaryMonth] = useState(null)

  useEffect(() => {
    fetchExpenses()
    fetchCategories()
  }, [fetchExpenses, fetchCategories])

  useEffect(() => {
    fetchSummary(summaryMonth)
  }, [summaryMonth, fetchSummary])

  const refreshSummary = useCallback(async () => {
    await fetchSummary(summaryMonth)
  }, [fetchSummary, summaryMonth])

  const handleAddClick = () => {
    setEditingExpense(null)
    setIsModalOpen(true)
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setIsModalOpen(true)
  }

  const handleDelete = async (expense) => {
    const confirmed = window.confirm(
      `Delete expense "${expense.category}" (${expense.amount})?`,
    )
    if (!confirmed) return

    try {
      await removeExpense(expense.id)
      await refreshSummary()
    } catch {
      // error set in hook
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setEditingExpense(null)
  }

  const handleFormSubmit = async (body) => {
    try {
      if (editingExpense) {
        await editExpense(editingExpense.id, body)
      } else {
        await addExpense(body)
      }
      handleModalClose()
      await refreshSummary()
    } catch {
      // error set in hook; keep modal open
    }
  }

  const handleMonthChange = useCallback((month) => {
    setSummaryMonth(month)
  }, [])

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-4xl px-4">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Mini Expense Tracker
          </h1>
        </header>

        <main className="space-y-6">
          <ErrorMessage message={error} onDismiss={() => setError(null)} />

          <section className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Your expenses
              </h2>
              <button
                type="button"
                onClick={handleAddClick}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Add expense
              </button>
            </div>

            {loading && expenses.length === 0 ? (
              <LoadingSpinner />
            ) : (
              <ExpenseList
                expenses={expenses}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </section>

          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Spending summary
            </h2>
            <SummaryView
              summary={summary}
              summaryMonth={summaryMonth}
              onMonthChange={handleMonthChange}
              loading={loading}
            />
          </section>
        </main>

        <ExpenseModal
          isOpen={isModalOpen}
          title={editingExpense ? 'Edit expense' : 'Add expense'}
          defaultValues={editingExpense}
          categorySuggestions={categories}
          onSubmit={handleFormSubmit}
          onClose={handleModalClose}
          submitLabel={editingExpense ? 'Update' : 'Add'}
        />
      </div>
    </div>
  )
}
