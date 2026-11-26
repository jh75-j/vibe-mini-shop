import { Link } from 'react-router-dom'
import '../styles/Page.css'

// 없는 주소로 들어왔을 때 보여 주는 화면
function NotFound() {
  return (
    <main className="page">
      <h1 className="page-title">페이지를 찾을 수 없습니다.</h1>
      <Link to="/" className="page-button">
        메인으로 가기
      </Link>
    </main>
  )
}

export default NotFound
