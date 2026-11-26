import HeroBanner from '../components/HeroBanner.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import FaqSection from '../components/FaqSection.jsx'

// 찜 목록은 모든 화면이 함께 쓰므로 App 에서 받아 온다
function Home({ likedIds, onToggleLike }) {
  return (
    <>
      <HeroBanner />
      <ProductList likedIds={likedIds} onToggleLike={onToggleLike} />
      <UsageGuide />
      <FaqSection />
    </>
  )
}

export default Home
