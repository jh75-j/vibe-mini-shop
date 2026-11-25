import { useEffect, useState } from 'react'
import products from '../data/products.js'
import TopBanner from '../components/TopBanner.jsx'
import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import FaqSection from '../components/FaqSection.jsx'

// 브라우저(localStorage)에 찜한 상품 id 를 적어 두는 이름
const LIKED_KEY = 'likedProductIds'

// 저장된 찜 목록을 읽는다. 없거나 깨져 있으면 빈 목록, 지금 없는 상품 id 는 버린다
function loadLikedIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(LIKED_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter((id) => products.some((product) => product.id === id))
  } catch {
    return []
  }
}

function Home() {
  // 찜한 상품 id 목록: Header(개수)와 ProductList(하트)가 함께 쓰므로 여기에 둔다
  const [likedIds, setLikedIds] = useState(loadLikedIds)

  // 찜이 바뀔 때마다 브라우저에 저장해서, 새로고침해도 남게 한다
  useEffect(() => {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(likedIds))
    } catch {
      // 저장하지 못해도 지금 화면에서는 그대로 동작한다
    }
  }, [likedIds])

  function toggleLike(id) {
    setLikedIds((current) =>
      current.includes(id)
        ? current.filter((likedId) => likedId !== id)
        : [...current, id],
    )
  }

  return (
    <>
      <TopBanner />
      <Header likedCount={likedIds.length} />
      <HeroBanner />
      <ProductList likedIds={likedIds} onToggleLike={toggleLike} />
      <UsageGuide />
      <FaqSection />
    </>
  )
}

export default Home
