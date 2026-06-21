export const STORAGE_KEY = 'bob-fairy.preferences.v1'

export const restaurantSeed = [
  {
    id: 1,
    name: '명동칼국수 선릉본점',
    category: '칼국수',
    walk: '2분',
    address: '선릉로94길 9, 강남구',
    summary: '선릉역 인근 실제 가게 데이터 기준으로 반영한 칼국수 매장',
    menus: [{ name: '메뉴/가격 확인 중', price: 13000, pending: true }],
    moreCount: 0,
    tags: ['혼밥 가능'],
    priceBand: '가격 수집 중',
    waitTime: '현장 정보 수집 중',
    bestFor: '점심 한 끼 · 실데이터 반영',
    comment: '실제 가게 반영 완료. 메뉴와 가격 정보는 현재 수집 중입니다.',
    notes: ['OpenStreetMap 공개 장소 데이터 기반', '선릉역 도보권 실제 가게', '메뉴/가격은 검증 후 추가 예정'],
    lat: 37.5075,
    lng: 127.0512,
    x: '37%',
    y: '54%',
    color: 'linear-gradient(145deg, #f5c18a 0%, #e8956e 60%, #d4754a 100%)',
  },
  {
    id: 2,
    name: '반포식스 선릉역점',
    category: '베트남',
    walk: '3분',
    address: '선릉로 518, 강남구',
    summary: '선릉역 도보권 실제 베트남 음식점 데이터로 반영한 매장',
    menus: [{ name: '메뉴/가격 확인 중', price: 13000, pending: true }],
    moreCount: 0,
    tags: ['혼밥 가능'],
    priceBand: '가격 수집 중',
    waitTime: '현장 정보 수집 중',
    bestFor: '가벼운 점심 · 실데이터 반영',
    comment: '실제 가게 반영 완료. 세부 메뉴와 가격은 추가 수집 예정입니다.',
    notes: ['OpenStreetMap 공개 장소 데이터 기반', '선릉역 도보권 실제 가게', '메뉴/가격은 검증 후 추가 예정'],
    lat: 37.5095,
    lng: 127.0482,
    x: '19%',
    y: '37%',
    color: 'linear-gradient(145deg, #ffbfb8 0%, #f48f7e 55%, #e06b5a 100%)',
  },
  {
    id: 3,
    name: '보울레시피 강남선릉점',
    category: '샐러드',
    walk: '5분',
    address: '선릉로93길 32, 강남구',
    summary: '선릉역 도보권 실제 샐러드/보울 매장 데이터로 반영한 가게',
    menus: [{ name: '메뉴/가격 확인 중', price: 13000, pending: true }],
    moreCount: 0,
    tags: ['클린식', '혼밥 가능'],
    priceBand: '가격 수집 중',
    waitTime: '현장 정보 수집 중',
    bestFor: '클린식 · 실데이터 반영',
    comment: '실제 가게 반영 완료. 가격 정보는 아직 검증 전입니다.',
    notes: ['OpenStreetMap 공개 장소 데이터 기반', '선릉역 도보권 실제 가게', '메뉴/가격은 검증 후 추가 예정'],
    lat: 37.5082,
    lng: 127.0528,
    x: '66%',
    y: '27%',
    color: '#eeeff1',
  },
  {
    id: 4,
    name: '찌개집1979',
    category: '한식',
    walk: '4분',
    address: '선릉로93길 15, 강남구',
    summary: '선릉역 도보권 실제 한식 매장 데이터로 반영한 가게',
    menus: [{ name: '메뉴/가격 확인 중', price: 13000, pending: true }],
    moreCount: 0,
    tags: ['팀 점심'],
    priceBand: '가격 수집 중',
    waitTime: '현장 정보 수집 중',
    bestFor: '든든한 점심 · 실데이터 반영',
    comment: '실제 가게 반영 완료. 메뉴와 가격 정보는 현재 확인 중입니다.',
    notes: ['OpenStreetMap 공개 장소 데이터 기반', '선릉역 도보권 실제 가게', '메뉴/가격은 검증 후 추가 예정'],
    lat: 37.5068,
    lng: 127.0518,
    x: '57%',
    y: '62%',
    color: 'linear-gradient(145deg, #b8d9cc 0%, #8dbfae 55%, #6aa393 100%)',
  },
]

export const locationOptions = [
  { key: 'seolleung', label: '선릉역', desc: '기본 위치' },
  { key: 'current', label: '현재 위치 사용', desc: 'GPS로 내 위치 기준' },
  { key: 'custom', label: '직접 입력', desc: '회사 주소 또는 건물명' },
]

export const budgetOptions = [10000, 12000, 15000]
export const filterLabels = ['혼밥 가능', '팀 점심', '클린식']
export const sortOptions = [
  { key: 'popular', label: '인기순' },
  { key: 'recent', label: '최신순' },
  { key: 'near', label: '가까운순' },
]

export const commentTagOptions = ['가성비 좋음', '웨이팅 적음', '혼밥 편함', '팀 점심 추천', '포장 괜찮음', '재방문 의사']

export const seedCommentsByRestaurant = {
  1: [
    { id: '1-a', tags: ['실제 가게'], text: '실제 가게 데이터는 반영했고, 코멘트는 사용자 입력으로 채워갈 예정입니다.' },
  ],
  2: [
    { id: '2-a', tags: ['실제 가게'], text: '실제 위치 데이터 기반으로 반영된 가게입니다.' },
  ],
  3: [
    { id: '3-a', tags: ['실제 가게'], text: '메뉴와 가격 정보는 검증 후 순차적으로 보강할 예정입니다.' },
  ],
  4: [
    { id: '4-a', tags: ['실제 가게'], text: '선릉역 도보권 실제 가게 목록에서 우선 반영한 항목입니다.' },
  ],
}

export const formatPrice = (value) => `${value.toLocaleString('ko-KR')}원`
