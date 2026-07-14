const CATEGORY_DOTS = {
  Food: 'bg-orange-400',
  Travel: 'bg-blue-400',
  Bills: 'bg-red-400',
  Shopping: 'bg-purple-400',
  Health: 'bg-emerald',
  Entertainment: 'bg-pink-400',
  Other: 'bg-gray-400',
}

export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-10 text-center">
        <p className="font-display text-lg text-ink mb-1">No entries yet</p>
        <p className="text-sm text-slate-muted font-body">
          Add your first expense above to start the ledger.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden divide-y divide-gray-100">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="group flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors"
        >
          <span className={`w-2 h-2 rounded-full shrink-0 ${CATEGORY_DOTS[expense.category] || CATEGORY_DOTS.Other}`} />

          <div className="flex-1 min-w-0">
            <p className="font-body font-medium text-ink truncate">{expense.title}</p>
            <p className="text-xs text-slate-muted font-mono mt-0.5">
              {expense.date} · {expense.category}
              {expense.note && <span className="font-body"> · {expense.note}</span>}
            </p>
          </div>

          <p className="font-mono text-ink font-medium tabular-nums shrink-0">
            ₹{Number(expense.amount).toFixed(2)}
          </p>

          <div className="flex gap-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(expense)}
              className="text-xs font-mono uppercase tracking-wide text-emerald hover:text-emerald-dark"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(expense.id)}
              className="text-xs font-mono uppercase tracking-wide text-red-600 hover:text-red-800"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
