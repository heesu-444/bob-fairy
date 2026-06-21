function BottomSheet({ open, onClose, title, className = '', backdropClassName = '', children }) {
  return (
    <>
      <button
        className={`sheet-backdrop ${backdropClassName} ${open ? 'show' : ''}`.trim()}
        onClick={onClose}
        aria-label="닫기"
      />
      <section className={`sheet ${className} ${open ? 'show' : ''}`.trim()}>
        <div className="sheet-handle" />
        {title ? <h2>{title}</h2> : null}
        {children}
      </section>
    </>
  )
}

export default BottomSheet
