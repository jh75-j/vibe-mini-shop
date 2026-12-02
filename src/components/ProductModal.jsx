import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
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

  const navigate = useNavigate()
  const soldOut = product.stock === 0

  // 고른 수량 (처음은 1). modal 을 닫으면 컴포넌트가 사라지므로 다시 열면 1부터 시작한다
  const [quantity, setQuantity] = useState(1)

  // 어두운 배경(바깥)을 눌렀을 때만 닫는다. modal 안쪽을 눌러서는 닫히지 않는다.
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  // '주문하기': modal 을 닫고, 고른 상품과 수량을 들고 주문하기 화면으로 간다
  function handleOrder() {
    onClose()
    navigate('/order', {
      state: { productId: String(product.id), quantity: String(quantity) },
    })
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

        {/* 사진 (이미지 주소가 없는 상품은 회색 빈 상자) */}
        <div className="modal-image">
          {product.image && (
            <img
              className="modal-img"
              src={product.image}
              alt={product.name}
            />
          )}
        </div>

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

          {/* 수량 선택: 1 ~ 재고 수량 사이에서만 바꿀 수 있다 */}
          <div className="modal-qty">
            <button
              type="button"
              className="modal-qty-button"
              aria-label="수량 줄이기"
              disabled={soldOut || quantity <= 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              -
            </button>
            <span className="modal-qty-number" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="modal-qty-button"
              aria-label="수량 늘리기"
              disabled={soldOut || quantity >= product.stock}
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          {soldOut ? (
            <p className="modal-qty-soldout">품절된 상품이에요.</p>
          ) : (
            <p className="modal-total">
              합계 {(product.price * quantity).toLocaleString('ko-KR')}원
            </p>
          )}

          <button
            type="button"
            className="modal-order"
            disabled={soldOut}
            onClick={handleOrder}
          >
            주문하기
          </button>

          <button type="button" className="modal-close" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
