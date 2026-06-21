function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <strong>조건에 맞는 가게를 찾는 중이에요</strong>
      <p>{message}</p>
    </div>
  )
}

export default EmptyState
