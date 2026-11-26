import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/Header.css'

// 메뉴: 이동할 주소(to)와, 그 메뉴를 '현재 화면'으로 볼 주소들(paths)
const menus = [
  { label: '상품 목록', to: '/', paths: ['/'] },
  { label: '주문하기', to: '/order', paths: ['/order'] },
  { label: '관리자', to: '/admin-login', paths: ['/admin-login', '/admin'] },
]

// 유틸리티 메뉴도 아직 화면이 없어서 이동하지 않는 버튼으로 둔다.
const utilityMenus = ['로그인', '회원가입', '장바구니']

// likedCount: 찜한 상품 개수 (윗줄 오른쪽에 ♥ 와 함께 보여 준다)
function Header({ likedCount = 0 }) {
  // 좁은 화면에서 메뉴가 펼쳐져 있는지 여부 (넓은 화면에서는 쓰이지 않는다)
  const [isOpen, setIsOpen] = useState(false)
  // 지금 보고 있는 화면의 주소 (메뉴를 주 색으로 표시하는 데 쓴다)
  const { pathname } = useLocation()

  // drawer 가 열려 있는 동안 body 에 표시를 붙여, 뒤쪽 페이지가 스크롤되지 않게 한다.
  // (실제로 스크롤을 막는 규칙은 Header.css 의 좁은 화면 부분에 있다)
  useEffect(() => {
    document.body.classList.toggle('is-drawer-open', isOpen)
    // Header 가 화면에서 사라질 때 표시가 남지 않도록 지운다
    return () => document.body.classList.remove('is-drawer-open')
  }, [isOpen])

  return (
    <header className="header">
      {/* 윗줄: 로고(왼쪽)와 유틸리티 메뉴(오른쪽) */}
      <div className="header-top">
        <Link to="/" className="header-logo">
          미니 쇼핑몰
        </Link>
        <div className="header-right">
          <span className="header-like" aria-label={`찜한 상품 ${likedCount}개`}>
            <span aria-hidden="true">♥ {likedCount}</span>
          </span>
          <ul className="header-utility">
            {utilityMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header-utility-item">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="header-toggle"
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isOpen}
            aria-controls="header-nav"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="header-toggle-bar"></span>
            <span className="header-toggle-bar"></span>
            <span className="header-toggle-bar"></span>
          </button>
        </div>
      </div>

      {/* 어두운 배경(overlay): 좁은 화면에서 drawer 가 열릴 때만 보이고, 누르면 닫힌다 */}
      <div
        className={isOpen ? 'header-overlay is-open' : 'header-overlay'}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* 아랫줄: GNB(가운데 정렬). 좁은 화면에서는 drawer 가 된다 */}
      <nav
        id="header-nav"
        className={isOpen ? 'header-nav is-open' : 'header-nav'}
      >
        {/* drawer 가 햄버거 버튼을 덮으므로, drawer 안에 닫기 버튼을 둔다 */}
        <button
          type="button"
          className="header-close"
          aria-label="메뉴 닫기"
          onClick={() => setIsOpen(false)}
        >
          ×
        </button>
        {menus.map((menu) => (
          <Link
            key={menu.label}
            to={menu.to}
            className={
              menu.paths.includes(pathname)
                ? 'header-menu is-active'
                : 'header-menu'
            }
            onClick={() => setIsOpen(false)}
          >
            {menu.label}
          </Link>
        ))}

        {/* 유틸리티 메뉴: 좁은 화면에서는 윗줄에서 빠지고 drawer 아래쪽에 모인다 */}
        <ul className="header-drawer-utility">
          {utilityMenus.map((menu) => (
            <li key={menu}>
              <button
                type="button"
                className="header-drawer-utility-item"
                onClick={() => setIsOpen(false)}
              >
                {menu}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
