import { useLayoutEffect, useState } from 'react'
import '../styles/TopBanner.css'

// 브라우저(localStorage)에 '닫은 날짜'를 적어 두는 이름
const CLOSED_KEY = 'topBannerClosedDate'

// 오늘 날짜 문자열 (예: 2026-11-25). 날짜가 바뀌면 다시 보이게 하려고 쓴다
function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// 오늘 이미 닫았는지 확인한다 (저장소를 못 쓰는 브라우저에서는 그냥 보여 준다)
function isClosedToday() {
  try {
    return localStorage.getItem(CLOSED_KEY) === getToday()
  } catch {
    return false
  }
}

// Header 맨 위에 놓는 띠배너. x 를 누르면 닫히고, 오늘 하루는 다시 나오지 않는다
function TopBanner() {
  const [visible, setVisible] = useState(() => !isClosedToday())

  function handleClose() {
    try {
      localStorage.setItem(CLOSED_KEY, getToday())
    } catch {
      // 저장하지 못해도 지금 화면에서는 닫는다
    }
    setVisible(false)
  }

  // 배너가 보이는 동안 body 에 표시를 달아, Header 가 배너 높이만큼 아래에 붙게 한다
  useLayoutEffect(() => {
    if (!visible) return undefined
    document.body.classList.add('has-top-banner')
    return () => document.body.classList.remove('has-top-banner')
  }, [visible])

  if (!visible) return null

  return (
    <div className="top-banner">
      <p className="top-banner-text">첫 주문 10% 할인해요</p>
      <button
        type="button"
        className="top-banner-close"
        aria-label="띠배너 닫기"
        onClick={handleClose}
      >
        ×
      </button>
    </div>
  )
}

export default TopBanner
