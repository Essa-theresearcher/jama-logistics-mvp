function Toast({ show, message, type }) {
  if (!show) return null

  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 mx-auto max-w-[480px] px-4">
      <div
        className={`rounded-xl px-4 py-3 text-sm text-white shadow-lg ${
          type === 'error' ? 'bg-red-600' : 'bg-[#0F6E56]'
        }`}
      >
        {message}
      </div>
    </div>
  )
}

export default Toast
