import { useEffect } from 'react'
import '../styles/ProductModal.css'

// 상품 상세 정보를 보여 주는 modal
// product: 보여 줄 상품 / onClose: 닫을 때 부르는 함수
function ProductModal({ product, onClose }) {
  // Esc 키로 닫기 + modal 이 열려 있는 동안 뒤쪽 화면 스크롤 막기
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const soldOut = product.stock === 0

  // 어두운 배경(바깥)을 눌렀을 때만 닫는다. modal 안쪽을 눌러서는 닫히지 않는다.
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="modal-x"
          aria-label="닫기"
          onClick={onClose}
        >
          ✕
        </button>

        {/* 실제 사진 대신 회색 빈 상자 */}
        <div className="modal-image" aria-hidden="true"></div>

        <div className="modal-body">
          <p className="modal-category">{product.category}</p>
          <h3 id="modal-title" className="modal-name">
            {product.name}
          </h3>
          <p className="modal-price">
            {product.price.toLocaleString('ko-KR')}원
          </p>
          <p className="modal-stock">
            {soldOut ? (
              <span className="modal-soldout">품절</span>
            ) : (
              <>재고 {product.stock}개</>
            )}
          </p>
          <p className="modal-description">{product.description}</p>

          <button type="button" className="modal-close" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
