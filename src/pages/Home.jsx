import { useState } from 'react'
import HeroBanner from '../components/HeroBanner.jsx'
import BudgetPicks from '../components/BudgetPicks.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import FaqSection from '../components/FaqSection.jsx'

// 찜 목록은 모든 화면이 함께 쓰므로 App 에서 받아 온다
function Home({ likedIds, onToggleLike }) {
  // 선택한 카테고리 tab: Hero 의 '바로 찾기' 버튼과 상품 목록이 함께 쓰므로 여기서 갖고 있다
  const [category, setCategory] = useState('전체')

  return (
    <>
      <HeroBanner onQuickFind={setCategory} />
      <BudgetPicks likedIds={likedIds} onToggleLike={onToggleLike} />
      <ProductList
        likedIds={likedIds}
        onToggleLike={onToggleLike}
        category={category}
        onCategoryChange={setCategory}
      />
      <UsageGuide />
      <FaqSection />
    </>
  )
}

export default Home
