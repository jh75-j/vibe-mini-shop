// onSelect: 카드를 눌렀을 때 부르는 함수 (상세 modal 을 열기 위해 쓴다)
// liked: 찜한 상품인지 / onToggleLike: 하트를 눌렀을 때 부르는 함수
function ProductCard({ product, onSelect, liked, onToggleLike }) {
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
      {/* 찜(하트) 버튼: 눌러도 카드(상세 modal)가 열리지 않게 이벤트를 여기서 멈춘다 */}
      <button
        type="button"
        className={liked ? 'product-card-like is-liked' : 'product-card-like'}
        aria-label={liked ? '찜 해제' : '찜하기'}
        aria-pressed={liked}
        onClick={(event) => {
          event.stopPropagation()
          onToggleLike(product.id)
        }}
        onKeyDown={(event) => event.stopPropagation()}
      >
        {liked ? '♥' : '♡'}
      </button>

      {/* 사진 (이미지 주소가 없는 상품은 회색 빈 상자) */}
      <div className="product-card-image" aria-hidden="true">
        {product.image && (
          <img
            className="product-card-img"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        )}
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
