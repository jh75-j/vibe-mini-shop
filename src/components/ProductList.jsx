import { useCallback, useState } from 'react'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductList.css'

// 탭으로 보여 줄 카테고리 목록
const CATEGORIES = ['전체', '생활', '주방', '문구']

// likedIds: 찜한 상품 id 목록 / onToggleLike: 하트를 눌렀을 때 부르는 함수
// (찜 상태는 Header 의 개수 표시와 함께 쓰므로 부모(Home)가 갖고 있다)
// id="product-list" : Hero banner 의 '상품 보러 가기' 버튼이 이동하는 위치
// category / onCategoryChange: 선택한 카테고리 tab (Hero 의 '바로 찾기' 버튼과 함께 쓰므로 부모(Home)가 갖고 있다)
function ProductList({ likedIds, onToggleLike, category, onCategoryChange }) {
  // 지금 상세 modal 로 보고 있는 상품 (없으면 null = modal 닫힘)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const closeModal = useCallback(() => setSelectedProduct(null), [])

  // 선택한 카테고리 ('전체' 이면 모든 상품을 보여 준다)
  const filteredProducts =
    category === '전체'
      ? products
      : products.filter((product) => product.category === category)

  // 검색어: 글자를 입력할 때마다 바뀌고, 상품명에 들어 있는 상품만 남긴다 (대소문자 무시)
  const [keyword, setKeyword] = useState('')
  const trimmedKeyword = keyword.trim().toLowerCase()
  const searchedProducts = trimmedKeyword
    ? filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(trimmedKeyword),
      )
    : filteredProducts

  // 선택한 정렬 방법 ('default' 는 products.js 에 적힌 순서 그대로)
  const [sort, setSort] = useState('default')
  // sort() 는 원본을 바꾸므로 복사본([...])을 정렬한다
  const sortedProducts = [...searchedProducts]
  if (sort === 'price-asc') {
    sortedProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    sortedProducts.sort((a, b) => b.price - a.price)
  }

  return (
    <section id="product-list" className="product-list">
      <div className="product-list-inner">
        <h2 className="product-list-title">상품 목록</h2>

        <div className="product-toolbar">
          <div className="product-tabs" role="tablist" aria-label="카테고리">
            {CATEGORIES.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={category === name}
                className={
                  category === name ? 'product-tab product-tab-active' : 'product-tab'
                }
                onClick={() => onCategoryChange(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <select
            className="product-sort"
            aria-label="정렬"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">기본순</option>
            <option value="price-asc">낮은 가격순</option>
            <option value="price-desc">높은 가격순</option>
          </select>
        </div>

        <div className="product-search">
          <input
            type="text"
            className="product-search-input"
            aria-label="상품 검색"
            placeholder="상품 이름을 입력해요"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          {keyword && (
            <button
              type="button"
              className="product-search-clear"
              aria-label="검색어 지우기"
              onClick={() => setKeyword('')}
            >
              ×
            </button>
          )}
        </div>

        <p className="product-count">
          전체 {products.length}개 중 {sortedProducts.length}개 보여요
        </p>

        {sortedProducts.length === 0 ? (
          <p className="product-empty">
            {trimmedKeyword ? '찾는 상품이 없어요' : '준비 중인 상품이에요.'}
          </p>
        ) : (
          <div className="product-grid">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                liked={likedIds.includes(product.id)}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </section>
  )
}

export default ProductList
