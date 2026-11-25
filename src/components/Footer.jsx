import '../styles/Footer.css'

// 연락처는 가상 값이다.
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* ① 상호와 저작권 */}
        <div className="footer-col">
          <p className="footer-name">미니 쇼핑몰</p>
          <p className="footer-copy">© 2026 미니 쇼핑몰. All rights reserved.</p>
        </div>

        {/* ② 고객센터 */}
        <div className="footer-col">
          <p className="footer-heading">고객센터</p>
          <p className="footer-info">010-0000-0000</p>
          <p className="footer-info">평일 10시~18시</p>
        </div>

        {/* ③ 이용 안내 (글자만, 링크 없음) */}
        <div className="footer-col">
          <p className="footer-heading">이용 안내</p>
          <p className="footer-info">배송 안내</p>
          <p className="footer-info">교환환불 안내</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
