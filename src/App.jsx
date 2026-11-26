import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import products from './data/products.js'
import TopBanner from './components/TopBanner.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Order from './pages/Order.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import Admin from './pages/Admin.jsx'
import NotFound from './pages/NotFound.jsx'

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

function App() {
  // 찜한 상품 id 목록: 어느 화면에서나 Header 의 개수가 같도록 App 에 둔다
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
      <Routes>
        <Route
          path="/"
          element={<Home likedIds={likedIds} onToggleLike={toggleLike} />}
        />
        <Route path="/order" element={<Order />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
