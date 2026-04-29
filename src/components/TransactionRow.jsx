import { formatDate, formatZmw } from '../lib/formatters'

function TransactionRow({ tx }) {
  const isIncome = tx.type === 'income'

  return (
    <div className="rounded-xl bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium">{tx.description}</p>
          <p className="text-xs text-slate-500">
            {formatDate(tx.transaction_date)} • {tx.category} • {tx.payment_method}
          </p>
        </div>
        <p className={`font-semibold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
          {isIncome ? '+' : '-'}
          {formatZmw(tx.amount_zmw)}
        </p>
      </div>
    </div>
  )
}

export default TransactionRow
