import { useCallback, useState } from 'react'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/BudgetPicks.css'

// 이 가격(원) 이하인 상품만 보여 준다
const MAX_PRICE = 10000

// likedIds: 찜한 상품 id 목록 / onToggleLike: 하트를 눌렀을 때 부르는 함수 (상품 목록과 같은 것)
// 상품 목록(products.js)을 고치지 않고, 있는 상품 중에서 가격이 낮고 품절이 아닌 것만 골라 보여 준다
function BudgetPicks({ likedIds, onToggleLike }) {
  // 지금 상세 modal 로 보고 있는 상품 (없으면 null = modal 닫힘)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const closeModal = useCallback(() => setSelectedProduct(null), [])

  const picks = products.filter(
    (product) => product.price <= MAX_PRICE && product.stock > 0,
  )

  // 조건에 맞는 상품이 하나도 없으면 section 자체를 숨긴다
  if (picks.length === 0) return null

  return (
    <section className="budget-picks">
      <div className="budget-picks-inner">
        <h2 className="budget-picks-title">1만 원 이하 자취 필수템</h2>

        {/* 가로 한 줄. 좁은 화면에서는 옆으로 밀어서 본다 */}
        <div className="budget-picks-list">
          {picks.map((product) => (
            <div key={product.id} className="budget-picks-item">
              <ProductCard
                product={product}
                onSelect={setSelectedProduct}
                liked={likedIds.includes(product.id)}
                onToggleLike={onToggleLike}
              />
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </section>
  )
}

export default BudgetPicks
