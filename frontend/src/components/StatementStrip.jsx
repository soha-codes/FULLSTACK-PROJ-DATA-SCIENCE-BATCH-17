export default function StatementStrip({ total, count, selectedCategory, categories, onCategoryChange }) {
  return (
    <div className="bg-ink ledger-texture pt-10 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gold text-sm font-mono tracking-widest uppercase">Batch 17</span>
          <span className="text-slate-muted text-sm">·</span>
          <span className="text-slate-muted text-sm font-body">Daily Expense Statement</span>
        </div>

        <h1 className="font-display text-3xl md:text-4xl text-white mb-6">
          Expense Tracker
        </h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-slate-muted text-xs font-mono uppercase tracking-wide mb-1">
              Current Balance Spent
            </p>
            <p className="font-mono text-4xl md:text-5xl text-white font-medium tabular-nums">
              ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-slate-muted text-xs font-mono mt-1">
              across {count} recorded {count === 1 ? 'entry' : 'entries'}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-slate-muted text-xs font-mono uppercase tracking-wide">
              Filter by category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="bg-ink-light border border-ink-border text-white text-sm font-body rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
