import BottomSheet from './BottomSheet'
import { formatPrice } from '../data/mockData'

function DetailSheet({ restaurant, budget, comments = [], open, onClose, onOpenComment }) {
  const visibleMenus = restaurant ? restaurant.menus.filter((menu) => menu.price <= budget) : []

  return (
    <>
      <button
        className={`sheet-backdrop detail-backdrop ${open ? 'show' : ''}`}
        onClick={onClose}
        aria-label="상세 닫기"
      />
      <BottomSheet open={open} onClose={onClose} className="detail-sheet">
        {restaurant ? (
          <>
            <div className="detail-header">
              <div>
                <div className="title-row">
                  <strong>{restaurant.name}</strong>
                  <span>{restaurant.category}</span>
                </div>
                <p className="detail-summary">{restaurant.summary}</p>
              </div>
              <button className="detail-close" onClick={onClose}>
                닫기
              </button>
            </div>

            <div className="detail-hero" style={{ background: restaurant.color }}>
              <div className="detail-hero-copy">
                <span>{restaurant.address}</span>
                <strong>도보 {restaurant.walk}</strong>
              </div>
              <a
                className="kakaomap-link"
                href={`https://map.kakao.com/link/map/${encodeURIComponent(restaurant.name)},${restaurant.lat},${restaurant.lng}`}
                target="_blank"
                rel="noreferrer"
              >
                카카오맵에서 보기
              </a>
            </div>

            <div className="detail-section">
              <div className="detail-mini-grid">
                <InfoCard label="가격대" value={restaurant.priceBand} />
                <InfoCard label="웨이팅" value={restaurant.waitTime} />
                <InfoCard label="추천 상황" value={restaurant.bestFor} />
              </div>
            </div>

            <div className="detail-section">
              <h3>식대 안 메뉴</h3>
              <div className="detail-menu-list">
                {visibleMenus.map((menu) => (
                  <div className="detail-menu-row" key={menu.name}>
                    <span>{menu.name}</span>
                    <strong>{formatPrice(menu.price)}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <div className="detail-section-title">
                <h3>최근 코멘트</h3>
                <button className="detail-cta" onClick={onOpenComment}>
                  코멘트 남기기
                </button>
              </div>
              <div className="detail-tag-row">
                {restaurant.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="detail-quote">“{restaurant.comment}”</p>
              <div className="comment-stack">
                {comments.map((comment) => (
                  <article className="comment-card" key={comment.id}>
                    <div className="detail-tag-row">
                      {comment.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p>{comment.text}</p>
                  </article>
                ))}
              </div>
              <ul className="detail-note-list">
                {restaurant.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </BottomSheet>
    </>
  )
}

function InfoCard({ label, value }) {
  return (
    <div className="detail-info-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default DetailSheet
