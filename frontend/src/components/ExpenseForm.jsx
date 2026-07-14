import { useState, useEffect } from 'react'

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Entertainment', 'Other']

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

export default function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date,
        note: editingExpense.note || '',
      })
    } else {
      setForm(EMPTY_FORM)
    }
  }, [editingExpense])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.title.trim()) {
      setError('Give this entry a name.')
      return
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Amount must be greater than 0.')
      return
    }

    onSubmit({ ...form, amount: parseFloat(form.amount) })
    if (!editingExpense) setForm(EMPTY_FORM)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 md:p-7"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-lg text-ink">
          {editingExpense ? 'Edit Entry' : 'New Entry'}
        </h2>
        <span className="font-mono text-xs text-slate-muted uppercase tracking-wide">
          {editingExpense ? `#${editingExpense.id}` : 'unsaved'}
        </span>
      </div>

      {error && (
        <div className="mb-5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md px-3 py-2 font-body">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-slate-muted mb-1.5">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Grocery shopping"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 font-body text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-slate-muted mb-1.5">
            Amount (₹)
          </label>
          <input
            type="number"
            step="0.01"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="250.00"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 font-mono text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-slate-muted mb-1.5">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 font-body text-ink focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-slate-muted mb-1.5">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 font-mono text-ink focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-mono uppercase tracking-wide text-slate-muted mb-1.5">
            Note (optional)
          </label>
          <input
            type="text"
            name="note"
            value={form.note}
            onChange={handleChange}
            placeholder="Any extra detail..."
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 font-body text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="bg-emerald hover:bg-emerald-dark text-white font-body font-medium text-sm px-5 py-2.5 rounded-md transition-colors"
        >
          {editingExpense ? 'Update Entry' : 'Add to Ledger'}
        </button>

        {editingExpense && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-gray-100 hover:bg-gray-200 text-ink font-body font-medium text-sm px-5 py-2.5 rounded-md transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
