import '../styles/HeroBanner.css'

// '상품 보러 가기' 버튼이 이동할 위치 이름.
// 다음에 만들 상품 목록 영역에 id="product-list" 를 붙이면 그곳으로 이동한다.
const PRODUCT_LIST_ID = 'product-list'

// 배경 사진: public/images/hero.png. 배포 주소에서도 보이도록 BASE_URL 을 앞에 붙인다
const HERO_IMAGE = `${import.meta.env.BASE_URL}images/hero.png`

// '바로 찾기' 버튼으로 보여 줄 카테고리 (상품 목록의 tab 이름과 같다)
const QUICK_CATEGORIES = ['생활', '주방', '문구']

// onQuickFind: '바로 찾기' 버튼을 눌렀을 때, 누른 카테고리 이름을 알려 주는 함수
function HeroBanner({ onQuickFind }) {
  // HashRouter 를 쓰므로 href="#..." 대신 스크립트로 부드럽게 이동한다.
  const scrollToList = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleClick = () => scrollToList()

  // 카테고리를 먼저 고르고(tab 선택), 상품 목록으로 이동한다
  const handleQuickFind = (name) => {
    onQuickFind(name)
    scrollToList()
  }

  return (
    <section
      className="hero"
      style={{ '--hero-image': `url(${HERO_IMAGE})` }}
    >
      <div className="hero-inner">
        <h1 className="hero-title">가입 없이 바로 주문해요</h1>
        <p className="hero-desc">
          필요한 것만 골라 한 손으로 바로 주문해요.
        </p>
        <button type="button" className="hero-btn" onClick={handleClick}>
          오늘 필요한 것 찾기
        </button>

        {/* 바로 찾기: 처음에는 아무것도 선택되지 않은 버튼만 보인다 */}
        <div className="hero-quick" role="group" aria-label="바로 찾기">
          <span className="hero-quick-label">바로 찾기</span>
          {QUICK_CATEGORIES.map((name) => (
            <button
              key={name}
              type="button"
              className="hero-quick-btn"
              onClick={() => handleQuickFind(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
