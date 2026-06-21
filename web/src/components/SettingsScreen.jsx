function SettingsScreen({
  open,
  onClose,
  locationLabel,
  budgetLabel,
  activeFilters,
  onOpenLocation,
  onOpenBudget,
  onResetFilters,
}) {
  return (
    <section className={`settings-screen ${open ? 'open' : ''}`}>
      <div className="settings-header">
        <button className="settings-back" onClick={onClose}>
          닫기
        </button>
        <strong>내 점심 설정</strong>
        <span />
      </div>

      <div className="settings-scroll">
        <div className="settings-card">
          <p className="settings-label">탐색 기준 위치</p>
          <strong>{locationLabel}</strong>
          <span>회사 위치를 저장하면 다음 방문에도 같은 기준으로 가게를 볼 수 있어요.</span>
          <button className="settings-action" onClick={onOpenLocation}>
            위치 변경
          </button>
        </div>

        <div className="settings-card">
          <p className="settings-label">식대 기준</p>
          <strong>{budgetLabel}</strong>
          <span>설정한 금액 이하 메뉴가 있는 가게 중심으로 보여줘요.</span>
          <button className="settings-action" onClick={onOpenBudget}>
            식대 변경
          </button>
        </div>

        <div className="settings-card">
          <p className="settings-label">활성 필터</p>
          <div className="settings-chip-row">
            {activeFilters.length > 0 ? (
              activeFilters.map((filter) => (
                <span className="tag" key={filter}>
                  {filter}
                </span>
              ))
            ) : (
              <span className="settings-muted">현재 적용된 필터가 없어요.</span>
            )}
          </div>
          <button className="settings-action ghost" onClick={onResetFilters}>
            필터 초기화
          </button>
        </div>
      </div>
    </section>
  )
}

export default SettingsScreen
