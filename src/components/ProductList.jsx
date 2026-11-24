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

  // 선택한 카테고리 ('전체' 이면 모든 상품을 보여 준다)
  const [category, setCategory] = useState('전체')
  const filteredProducts =
    category === '전체'
      ? products
      : products.filter((product) => product.category === category)

  return (
    <section id="product-list" className="product-list">
      <div className="product-list-inner">
        <h2 className="product-list-title">상품 목록</h2>

        <div className="product-filter">
          <label htmlFor="category-select" className="product-filter-label">
            카테고리
          </label>
          <select
            id="category-select"
            className="product-filter-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="전체">전체</option>
            <option value="생활">생활</option>
            <option value="주방">주방</option>
            <option value="문구">문구</option>
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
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
