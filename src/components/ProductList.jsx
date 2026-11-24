import { useCallback, useState } from 'react'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductList.css'

// id="product-list" : Hero banner 의 '상품 보러 가기' 버튼이 이동하는 위치
function ProductList() {
  // 지금 상세 modal 로 보고 있는 상품 (없으면 null = modal 닫힘)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const closeModal = useCallback(() => setSelectedProduct(null), [])

  return (
    <section id="product-list" className="product-list">
      <div className="product-list-inner">
        <h2 className="product-list-title">상품 목록</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </section>
  )
}

export default ProductList
