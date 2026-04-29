function Modal({ open, title, onClose, children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 bg-black/40">
      <div className="absolute bottom-0 left-0 right-0 mx-auto max-h-[88vh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">{title}</h3>
          <button className="h-11 min-w-11 rounded-lg bg-slate-100 px-3" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
