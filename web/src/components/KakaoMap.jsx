import { useEffect, useRef, useState } from 'react'

const APP_KEY = '25936a82e29fb08c0ea12323a9ad6ee4'
const SEOLLEUNG_LAT = 37.508756
const SEOLLEUNG_LNG = 127.049010

function KakaoMap({ restaurants, selectedId, onSelect }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const pinEls = useRef({})
  const onSelectRef = useRef(onSelect)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  useEffect(() => {
    const createMap = () => {
      if (!containerRef.current || mapRef.current) return
      window.kakao.maps.load(() => {
        const map = new window.kakao.maps.Map(containerRef.current, {
          center: new window.kakao.maps.LatLng(SEOLLEUNG_LAT, SEOLLEUNG_LNG),
          level: 4,
        })
        mapRef.current = map
        setMapReady(true)
      })
    }

    if (window.kakao) {
      createMap()
      return
    }

    let script = document.getElementById('kakao-maps-sdk')
    if (!script) {
      script = document.createElement('script')
      script.id = 'kakao-maps-sdk'
      script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${APP_KEY}&autoload=false`
      document.head.appendChild(script)
    }

    script.addEventListener('load', createMap)
    return () => script.removeEventListener('load', createMap)
  }, [])

  useEffect(() => {
    if (!mapReady) return

    Object.values(pinEls.current).forEach(({ overlay }) => overlay.setMap(null))
    pinEls.current = {}

    restaurants.forEach((restaurant) => {
      const el = document.createElement('button')
      el.className = 'map-pin'
      el.innerHTML = `<span>${restaurant.name}</span><i></i>`
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        onSelectRef.current(restaurant.id)
      })

      const overlay = new window.kakao.maps.CustomOverlay({
        position: new window.kakao.maps.LatLng(restaurant.lat, restaurant.lng),
        content: el,
        yAnchor: 1,
      })
      overlay.setMap(mapRef.current)
      pinEls.current[restaurant.id] = { el, overlay }
    })
  }, [restaurants, mapReady])

  useEffect(() => {
    Object.entries(pinEls.current).forEach(([id, { el }]) => {
      el.classList.toggle('selected', Number(id) === selectedId)
    })
  }, [selectedId])

  return <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
}

export default KakaoMap
