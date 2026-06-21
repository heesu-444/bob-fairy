import { useEffect, useMemo, useRef, useState } from 'react'
import CommentComposerSheet from './components/CommentComposerSheet'
import DetailSheet from './components/DetailSheet'
import EmptyState from './components/EmptyState'
import KakaoMap from './components/KakaoMap'
import BottomSheet from './components/BottomSheet'
import SettingsScreen from './components/SettingsScreen'
import {
  budgetOptions,
  filterLabels,
  formatPrice,
  locationOptions,
  restaurantSeed,
  seedCommentsByRestaurant,
  sortOptions,
} from './data/mockData'
import {
  readStoredComments,
  readStoredPreferences,
  writeStoredPreferences,
  writeStoredComments,
} from './lib/preferences'

const WAITLIST_URL = 'https://tally.so/r/ODrB88'

function App() {
  const stored = readStoredPreferences()
  const storedComments = readStoredComments()

  const [activeFilters, setActiveFilters] = useState(stored?.activeFilters ?? [])
  const [listView, setListView] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [budgetOpen, setBudgetOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [commentOpen, setCommentOpen] = useState(false)
  const [detailRestaurantId, setDetailRestaurantId] = useState(null)
  const [locationSelected, setLocationSelected] = useState(stored?.locationSelected ?? 'seolleung')
  const [locationInput, setLocationInput] = useState(stored?.locationInput ?? '')
  const [budgetSelected, setBudgetSelected] = useState(stored?.budgetSelected ?? 15000)
  const [customBudget, setCustomBudget] = useState(stored?.customBudget ?? '')
  const [isCustomBudget, setIsCustomBudget] = useState(stored?.isCustomBudget ?? false)
  const [sortKey, setSortKey] = useState(stored?.sortKey ?? 'near')
  const [searchQuery, setSearchQuery] = useState('')
  const [commentsByRestaurant, setCommentsByRestaurant] = useState(storedComments ?? seedCommentsByRestaurant)
  const searchInputRef = useRef(null)

  const effectiveBudget = isCustomBudget && Number(customBudget) > 0 ? Number(customBudget) : budgetSelected
  const locationLabel =
    locationSelected === 'seolleung'
      ? '선릉역'
      : locationSelected === 'current'
        ? '내 위치'
        : locationInput || '직접 입력'

  useEffect(() => {
    writeStoredPreferences({
      activeFilters,
      locationSelected,
      locationInput,
      budgetSelected,
      customBudget,
      isCustomBudget,
      sortKey,
    })
  }, [activeFilters, locationSelected, locationInput, budgetSelected, customBudget, isCustomBudget, sortKey])

  useEffect(() => {
    writeStoredComments(commentsByRestaurant)
  }, [commentsByRestaurant])

  const restaurants = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return restaurantSeed
      .filter((restaurant) => {
        const withinBudget = restaurant.menus.some((menu) => menu.price <= effectiveBudget)
        const matchesFilter = activeFilters.every((filter) => restaurant.tags.includes(filter))
        const matchesQuery =
          normalizedQuery.length === 0 ||
          restaurant.name.toLowerCase().includes(normalizedQuery) ||
          restaurant.category.toLowerCase().includes(normalizedQuery) ||
          restaurant.menus.some((menu) => menu.name.toLowerCase().includes(normalizedQuery))

        return withinBudget && matchesFilter && matchesQuery
      })
      .sort((a, b) => {
        if (sortKey === 'popular') return b.moreCount - a.moreCount
        if (sortKey === 'recent') return a.name.localeCompare(b.name, 'ko')
        return Number.parseInt(a.walk, 10) - Number.parseInt(b.walk, 10)
      })
  }, [activeFilters, effectiveBudget, searchQuery, sortKey])

  const selectedRestaurant = restaurants.find((restaurant) => restaurant.id === detailRestaurantId) ?? null
  const selectedComments = selectedRestaurant ? commentsByRestaurant[selectedRestaurant.id] ?? [] : []

  useEffect(() => {
    if (!selectedRestaurant && detailRestaurantId !== null) {
      setDetailRestaurantId(null)
    }
  }, [detailRestaurantId, selectedRestaurant])

  const toggleFilter = (label) => {
    setActiveFilters((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    )
  }

  const openRestaurant = (restaurantId, nextView = listView) => {
    setListView(nextView)
    setDetailRestaurantId(restaurantId)
  }

  const selectBudgetOption = (amount) => {
    setBudgetSelected(amount)
    setIsCustomBudget(false)
    setBudgetOpen(false)
  }

  const confirmBudget = () => {
    if (Number(customBudget) > 0) {
      setIsCustomBudget(true)
    }
    setBudgetOpen(false)
  }

  const emptyMessage =
    searchQuery.trim().length > 0
      ? '검색어와 식대 조건을 모두 만족하는 가게가 아직 없어요.'
      : '현재 필터와 식대 조건에 맞는 가게가 아직 없어요.'

  const submitComment = ({ restaurantId, text, tags }) => {
    setCommentsByRestaurant((current) => ({
      ...current,
      [restaurantId]: [
        {
          id: `${restaurantId}-${Date.now()}`,
          text,
          tags,
        },
        ...(current[restaurantId] ?? []),
      ],
    }))
  }

  const openSearchMode = () => {
    setListView(true)
    setDetailRestaurantId(null)
  }

  return (
    <main className="app-shell">
      <section className="intro-panel">
        <p className="eyebrow">Lunch discovery web service</p>
        <h1>식대요정</h1>
        <p className="intro-copy">
          선릉역 직장인이 식대 안에서 먹을 수 있는 점심 후보를 빠르게 찾는 모바일 웹 서비스
        </p>
      </section>

      <section className="phone-frame">
        <header className="status-bar">
          <span>9:41</span>
          <div className="status-icons">
            <span className="bars" />
            <span className="wifi" />
            <span className="battery" />
          </div>
        </header>

        <div className="search-bar">
          <button
            className="search-input search-shell"
            onClick={() => {
              openSearchMode()
              searchInputRef.current?.focus()
            }}
          >
            <svg className="search-icon" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" />
            </svg>
            <input
              ref={searchInputRef}
              className="search-real-input"
              placeholder="가게명 또는 메뉴 검색"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onFocus={openSearchMode}
            />
          </button>
        </div>

        <div className="map-area">
          <KakaoMap
            restaurants={restaurants}
            selectedId={detailRestaurantId}
            onSelect={(id) => openRestaurant(id, false)}
          />
          <div className="map-gradient" />

          {locationSelected !== 'seolleung' && (
            <a className="area-banner" href={WAITLIST_URL} target="_blank" rel="noreferrer">
              선릉역 데이터 기준이에요 · 우리 동네 신청하기 →
            </a>
          )}

          <div className="chip-row">
            <button className="chip chip-dark" onClick={() => setLocationOpen(true)}>
              <span>{locationLabel}</span>
              <svg className="chip-chevron" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5L6 8L9.5 4.5" />
              </svg>
            </button>
            <button className="chip chip-dark" onClick={() => setBudgetOpen(true)}>
              <span>{formatPrice(effectiveBudget)}</span>
              <svg className="chip-chevron" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5L6 8L9.5 4.5" />
              </svg>
            </button>
            <button className="chip" onClick={() => setSettingsOpen(true)}>
              설정
            </button>
            {filterLabels.map((label) => (
              <button
                key={label}
                className={`chip ${activeFilters.includes(label) ? 'chip-active' : ''}`}
                onClick={() => toggleFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <button className="locate-button" aria-label="현재 위치" onClick={() => setLocationSelected('current')}>
            ◎
          </button>

          <div className="map-toggle-wrap">
            <button className="map-toggle" onClick={() => setListView(true)}>
              목록으로 보기
            </button>
          </div>
        </div>

        <div className={`bottom-cards ${listView ? 'hidden' : ''}`}>
          <div className="cards-row">
            {restaurants.length === 0 ? (
              <EmptyState message={emptyMessage} />
            ) : (
              restaurants.map((restaurant) => (
                <button
                  className={`restaurant-card ${detailRestaurantId === restaurant.id ? 'active-card' : ''}`}
                  key={restaurant.id}
                  onClick={() => openRestaurant(restaurant.id, false)}
                >
                  <div className="card-header">
                    <div className="card-copy">
                      <div className="title-row">
                        <strong>{restaurant.name}</strong>
                        <span>{restaurant.category}</span>
                      </div>
                      <p className="meta-text">도보 {restaurant.walk}</p>
                      <p className="meta-text ellipsis">{restaurant.tags.join(' · ')}</p>
                    </div>
                    <div className="thumb" style={{ background: restaurant.color }}>
                      {restaurant.color === '#eeeff1' ? restaurant.name[0] : ''}
                    </div>
                  </div>

                  <div className="menu-box">
                    <div className="menu-caption">
                      <span>식대 안 메뉴</span>
                      <span>외 {restaurant.moreCount}개</span>
                    </div>
                    {restaurant.menus
                      .filter((menu) => menu.price <= effectiveBudget)
                      .slice(0, 2)
                      .map((menu) => (
                        <div className="menu-row" key={menu.name}>
                          <span>{menu.name}</span>
                          <strong>{formatPrice(menu.price)}</strong>
                        </div>
                      ))}
                  </div>

                  <div className="card-comment-row">
                    <div className="comment-avatar" aria-hidden="true">
                      <div className="comment-avatar-core" />
                    </div>
                    <p className="comment-text">“{restaurant.comment}”</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <section className={`list-panel ${listView ? 'open' : ''}`}>
          <div className="list-header">
            <strong>가게 목록</strong>
          </div>

          <div className="sort-row">
            {sortOptions.map((option) => (
              <button
                key={option.key}
                className={`sort-chip ${sortKey === option.key ? 'sort-chip-active' : ''}`}
                onClick={() => setSortKey(option.key)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="list-scroll">
            {locationSelected !== 'seolleung' && (
              <a className="area-notice-card area-notice-card-list" href={WAITLIST_URL} target="_blank" rel="noreferrer">
                <strong>앗, 이곳에는 식대요정이 없어요</strong>
                <p>식대요정은 내 회사 주변에서 식대 안에서 먹을 수 있는 점심 후보를 찾아드리고 있어요. 현재 위치에서는 바로 이용하기 어렵지만, 회사 동네를 알려주시면 다음에 식대요정이 찾아갈게요.</p>
                <span className="area-notice-cta">우리 회사 동네 신청하기</span>
              </a>
            )}
            {restaurants.length === 0 ? (
              <div className="list-empty-wrap">
                <EmptyState message={emptyMessage} />
              </div>
            ) : (
              restaurants.map((restaurant) => (
                <button
                  className={`list-item ${detailRestaurantId === restaurant.id ? 'active-list-item' : ''}`}
                  key={restaurant.id}
                  onClick={() => openRestaurant(restaurant.id, true)}
                >
                  <div className="list-copy">
                    <div className="title-row">
                      <strong>{restaurant.name}</strong>
                      <span>{restaurant.category}</span>
                    </div>
                    <p className="meta-text">도보 {restaurant.walk}</p>

                    <div className="tag-row">
                      {restaurant.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="menu-box">
                      <div className="menu-caption">
                        <span>식대 안 메뉴</span>
                        <span>외 {restaurant.moreCount}개</span>
                      </div>
                      {restaurant.menus
                        .filter((menu) => menu.price <= effectiveBudget)
                        .slice(0, 2)
                        .map((menu) => (
                          <div className="menu-row" key={menu.name}>
                            <span>{menu.name}</span>
                            <strong>{formatPrice(menu.price)}</strong>
                          </div>
                        ))}
                    </div>

                    <p className="comment-text">“{restaurant.comment}”</p>
                  </div>
                  <div className="thumb list-thumb" style={{ background: restaurant.color }}>
                    {restaurant.color === '#eeeff1' ? restaurant.name[0] : ''}
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="list-map-wrap">
            <button className="map-toggle" onClick={() => setListView(false)}>
              지도로 보기
            </button>
          </div>
        </section>

        <DetailSheet
          restaurant={selectedRestaurant}
          budget={effectiveBudget}
          comments={selectedComments}
          open={selectedRestaurant !== null}
          onClose={() => setDetailRestaurantId(null)}
          onOpenComment={() => setCommentOpen(true)}
        />

        <CommentComposerSheet
          open={commentOpen}
          restaurant={selectedRestaurant}
          onClose={() => setCommentOpen(false)}
          onSubmit={submitComment}
        />

        <BottomSheet open={locationOpen} onClose={() => setLocationOpen(false)} title="어디 근처로 찾을까요?">
          {locationOptions.map((option) => {
            const selected = locationSelected === option.key
            return (
              <button
                key={option.key}
                className="sheet-option"
                onClick={() => setLocationSelected(option.key)}
              >
                <div>
                  <strong>{option.label}</strong>
                  <span>{option.desc}</span>
                </div>
                <i className={selected ? 'check on' : 'check'} />
              </button>
            )
          })}

          {locationSelected === 'custom' ? (
            <input
              className="sheet-input"
              placeholder="건물명 또는 주소 입력"
              value={locationInput}
              onChange={(event) => setLocationInput(event.target.value)}
            />
          ) : null}

          <button className="sheet-confirm" onClick={() => setLocationOpen(false)}>
            확인
          </button>
        </BottomSheet>

        <BottomSheet open={budgetOpen} onClose={() => setBudgetOpen(false)} title="식대 안 가게를 찾아드릴게요">
          {budgetOptions.map((amount) => {
            const selected = !isCustomBudget && budgetSelected === amount
            return (
              <button key={amount} className="sheet-option" onClick={() => selectBudgetOption(amount)}>
                <strong>{formatPrice(amount)}</strong>
                <i className={selected ? 'check on' : 'check'} />
              </button>
            )
          })}

          <div className="sheet-option static">
            <div className="custom-budget-copy">
              <strong>직접 입력</strong>
              {isCustomBudget ? <span>{formatPrice(effectiveBudget)}</span> : null}
            </div>
            <button className="custom-trigger" onClick={() => setIsCustomBudget(true)}>
              선택
            </button>
          </div>

          {isCustomBudget ? (
            <input
              className="sheet-input"
              type="number"
              placeholder="금액 입력 (원)"
              value={customBudget}
              onChange={(event) => setCustomBudget(event.target.value)}
            />
          ) : null}

          <button className="sheet-confirm" onClick={confirmBudget}>
            확인
          </button>
        </BottomSheet>

        <footer className="home-indicator">
          <div />
        </footer>

        <SettingsScreen
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          locationLabel={locationLabel}
          budgetLabel={formatPrice(effectiveBudget)}
          activeFilters={activeFilters}
          onOpenLocation={() => {
            setSettingsOpen(false)
            setLocationOpen(true)
          }}
          onOpenBudget={() => {
            setSettingsOpen(false)
            setBudgetOpen(true)
          }}
          onResetFilters={() => setActiveFilters([])}
        />
      </section>
    </main>
  )
}

export default App
