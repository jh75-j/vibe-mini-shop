// onSelect: 카드를 눌렀을 때 부르는 함수 (상세 modal 을 열기 위해 쓴다)
function ProductCard({ product, onSelect }) {
  // 키보드(Enter, 스페이스)로도 열 수 있게 한다
  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(product)
    }
  }

  return (
    <article
      className="product-card"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(product)}
      onKeyDown={handleKeyDown}
    >
      {/* 실제 사진 대신 회색 빈 상자 */}
      <div className="product-card-image" aria-hidden="true">
        {product.stock === 0 && (
          <span className="product-card-soldout">품절</span>
        )}
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">
          {product.price.toLocaleString('ko-KR')}원
        </p>
      </div>
    </article>
  )
}

export default ProductCard
