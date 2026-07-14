import { useEffect, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseTable from './components/ExpenseTable'
import StatementStrip from './components/StatementStrip'
import { getAllExpenses, addExpense, updateExpense, deleteExpense } from './api/expenseApi'

const CATEGORIES = ['All', 'Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Entertainment', 'Other']

function App() {
  const [expenses, setExpenses] = useState([])
  const [editingExpense, setEditingExpense] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchExpenses = async () => {
    try {
      setLoading(true)
      const category = selectedCategory === 'All' ? undefined : selectedCategory
      const res = await getAllExpenses(category)
      setExpenses(res.data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Could not reach the backend. Confirm the Spring Boot server is running on port 8080.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExpenses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory])

  const handleAddOrUpdate = async (expenseData) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, expenseData)
        setEditingExpense(null)
      } else {
        await addExpense(expenseData)
      }
      fetchExpenses()
    } catch (err) {
      console.error(err)
      setError('The entry could not be saved.')
    }
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => setEditingExpense(null)

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this entry from the ledger?')) return
    try {
      await deleteExpense(id)
      fetchExpenses()
    } catch (err) {
      console.error(err)
      setError('The entry could not be removed.')
    }
  }

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  return (
    <div className="min-h-screen bg-paper">
      {/* Signature element: statement strip, styled like a bank passbook header */}
      <StatementStrip
        total={total}
        count={expenses.length}
        selectedCategory={selectedCategory}
        categories={CATEGORIES}
        onCategoryChange={setSelectedCategory}
      />

      <div className="max-w-3xl mx-auto px-6 -mt-10 pb-16">
        {error && (
          <div className="mb-6 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md px-4 py-3 font-body">
            {error}
          </div>
        )}

        <ExpenseForm
          onSubmit={handleAddOrUpdate}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
        />

        <div className="mt-8">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-display text-xl text-ink">Ledger</h2>
            <span className="font-mono text-xs text-slate-muted uppercase tracking-wide">
              {expenses.length} {expenses.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {loading ? (
            <div className="bg-white rounded-lg border border-gray-200 p-10 text-center text-slate-muted font-body">
              Loading ledger entries...
            </div>
          ) : (
            <ExpenseTable expenses={expenses} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
