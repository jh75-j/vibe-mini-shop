import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import products from '../data/products.js'
import '../styles/Order.css'

// 숫자를 '9,500원' 모양으로 바꾼다
function formatWon(value) {
  return `${value.toLocaleString('ko-KR')}원`
}

// 주문하기 화면: 입력 칸 5개(주문자명, 연락처, 상품, 수량, 배송지)와 주문 요약.
// 주문 버튼을 누르면 입력을 확인한다. 모두 맞으면 입력 칸 대신 주문 내용 요약을 보여 주고,
// 완료 toast를 3초 보여 준다. 주문 저장은 아직 없다.
function Order() {
  // 상품 modal 의 '주문하기'로 오면 고른 상품과 수량이 state 로 넘어온다. header 메뉴로 오면 없다
  const location = useLocation()
  const navigate = useNavigate()
  const picked = location.state

  // 입력 칸 5개. 처음은 모두 빈 칸 (modal 에서 왔다면 상품과 수량만 미리 채움)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [productId, setProductId] = useState(picked?.productId ?? '')
  const [quantity, setQuantity] = useState(picked?.quantity ?? '')
  const [address, setAddress] = useState('')

  // 칸별 안내 문구. 처음은 비어 있다 (예: { name: '주문자명을 입력해 주세요' })
  const [errors, setErrors] = useState({})

  // 첫 번째 빈칸으로 커서를 옮길 때 쓴다
  const inputRefs = useRef({})

  // 완료 toast가 보이는 중인지, 그리고 3초 뒤 숨기는 타이머
  const [toastOpen, setToastOpen] = useState(false)
  const toastTimer = useRef(null)

  // 화면을 떠날 때 타이머를 정리한다
  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  // 접수된 주문 내용. 있으면 입력 칸 대신 요약을 보여 준다 (처음은 없음)
  const [receipt, setReceipt] = useState(null)

  // 주문이 접수돼서 우리가 주소 기록을 바꾼 경우인지 (그때는 요약을 지우지 않는다)
  const justOrdered = useRef(false)

  // header 메뉴 등으로 주문하기를 다시 누르면 입력 칸으로 돌아온다
  useEffect(() => {
    if (justOrdered.current) {
      justOrdered.current = false
      return
    }
    setReceipt(null)
  }, [location.key])

  // 휴대폰에서 요약을 펼쳤는지 (넓은 화면에서는 항상 펼쳐 보인다)
  const [summaryOpen, setSummaryOpen] = useState(false)

  // 칸을 고치면 그 칸의 안내 문구만 지운다
  function clearError(field) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const product = products.find((item) => item.id === Number(productId))
  const quantityNumber = Number(quantity) || 0
  const total = product ? product.price * quantityNumber : 0

  // 요약의 - / + 버튼: 1 ~ 재고 사이에서만 바뀐다
  const canMinus = Boolean(product) && quantityNumber > 1
  const canPlus = Boolean(product) && quantityNumber < product.stock

  // 주문 버튼(submit): 칸을 화면 순서대로 확인하고, 첫 번째 문제 칸으로 커서를 옮긴다
  function handleSubmit(event) {
    event.preventDefault()

    const found = {}

    if (!name.trim()) {
      found.name = '주문자명을 입력해 주세요'
    }

    if (!phone.trim()) {
      found.phone = '연락처를 입력해 주세요'
    } else if (!/^010-\d{4}-\d{4}$/.test(phone.trim())) {
      found.phone = '연락처는 010-0000-0000 형식으로 입력해 주세요'
    }

    if (!product) {
      found.product = '상품을 골라 주세요'
    }

    // 수량은 - / + 로만 바뀌어서 1 ~ 재고 사이다. 상품을 안 골랐으면 상품 안내가 대신한다
    if (
      product &&
      (!Number.isInteger(Number(quantity)) ||
        Number(quantity) < 1 ||
        Number(quantity) > product.stock)
    ) {
      found.quantity = `수량은 1개 이상 ${product.stock}개 이하로 골라 주세요`
    }

    if (!address.trim()) {
      found.address = '배송지를 입력해 주세요'
    }

    setErrors(found)

    const firstField = ['name', 'phone', 'product', 'quantity', 'address'].find(
      (field) => found[field],
    )
    if (firstField) {
      inputRefs.current[firstField].focus()
      return
    }

    // 입력이 모두 맞다: 주문 내용을 적어 두고 입력 칸을 비운 뒤, 요약을 보여 주고 toast를 3초 보여 준다
    setReceipt({
      productName: product.name,
      quantity: quantityNumber,
      total,
      name: name.trim(),
      // 개인정보 보호: 연락처 가운데 4자리는 가린다 (010-1234-5678 -> 010-****-5678)
      phone: phone.trim().replace(/^(\d{3})-\d{4}-(\d{4})$/, '$1-****-$2'),
      address: address.trim(),
    })
    setName('')
    setPhone('')
    setProductId('')
    setQuantity('')
    setAddress('')
    window.scrollTo({ top: 0 })

    // modal 에서 넘어온 상품과 수량이 주소 기록에 남아 있으면 새로고침 때 다시 채워진다. 기록에서 지운다
    justOrdered.current = true
    navigate(location.pathname, { replace: true, state: null })

    setToastOpen(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastOpen(false), 3000)
  }

  // 완료 toast: 화면 아래에 3초 (입력 화면과 요약 화면 모두에서 보인다)
  const toast = (
    <div role="status" aria-live="polite">
      {toastOpen && <p className="order-toast">주문이 접수됐어요</p>}
    </div>
  )

  // 주문이 접수되면 입력 칸 대신 주문 내용 요약
  if (receipt) {
    const rows = [
      ['주문자명', receipt.name],
      ['연락처', receipt.phone],
      ['상품', receipt.productName],
      ['수량', `${receipt.quantity}개`],
      ['합계', formatWon(receipt.total)],
      ['배송지', receipt.address],
    ]

    return (
      <main className="order order-done">
        <div className="order-inner">
          <h1 className="order-title">주문이 접수됐어요</h1>

          <div className="order-done-body">
            <dl className="order-receipt">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className={
                    label === '합계'
                      ? 'order-receipt-row is-total'
                      : 'order-receipt-row'
                  }
                >
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {/* 휴대폰에서도 아래 고정 막대 없이 요약 바로 아래에 둔다 */}
            <div className="order-receipt-actions">
              <Link to="/" className="order-receipt-link">
                계속 둘러보기
              </Link>
              <button
                type="button"
                className="order-receipt-button"
                onClick={() => {
                  setReceipt(null)
                  window.scrollTo({ top: 0 })
                }}
              >
                새로 주문하기
              </button>
            </div>
          </div>
        </div>

        {toast}
      </main>
    )
  }

  return (
    <main className="order">
      <div className="order-inner">
        <h1 className="order-title">주문하기</h1>

        <div className="order-layout">
          {/* 주문 요약: 넓은 화면은 오른쪽에 따라오고, 휴대폰은 맨 위 접이식 한 줄 */}
          <aside className="order-summary">
            <button
              type="button"
              className="order-summary-toggle"
              aria-expanded={summaryOpen}
              onClick={() => setSummaryOpen(!summaryOpen)}
            >
              <span>
                {product ? `${product.name} x${quantityNumber}` : '상품을 골라 주세요'}
              </span>
              <span>
                {formatWon(total)} {summaryOpen ? '▴' : '▾'}
              </span>
            </button>

            <div
              className={
                summaryOpen
                  ? 'order-summary-body is-open'
                  : 'order-summary-body'
              }
            >
              <p className="order-summary-name">
                {product ? product.name : '상품을 골라 주세요'}
              </p>
              <p className="order-summary-unit">
                {product ? formatWon(product.price) : ''}
              </p>

              <div className="order-qty">
                <button
                  type="button"
                  className="order-qty-button"
                  aria-label="수량 줄이기"
                  disabled={!canMinus}
                  onClick={() => {
                    setQuantity(String(quantityNumber - 1))
                    clearError('quantity')
                  }}
                >
                  -
                </button>
                <span className="order-qty-number" aria-live="polite">
                  {quantityNumber}
                </span>
                <button
                  type="button"
                  className="order-qty-button"
                  aria-label="수량 늘리기"
                  disabled={!canPlus}
                  onClick={() => {
                    setQuantity(String(quantityNumber + 1))
                    clearError('quantity')
                  }}
                >
                  +
                </button>
              </div>

              <p className="order-summary-total">합계 {formatWon(total)}</p>
            </div>

            {/* 주문 버튼: 넓은 화면은 요약 card 안, 휴대폰은 화면 아래 고정 막대 (왼쪽 합계, 오른쪽 버튼) */}
            <div className="order-bar">
              <p className="order-bar-total">합계 {formatWon(total)}</p>
              <button type="submit" form="order-form" className="order-submit">
                <span className="order-submit-pc">바로 주문</span>
                <span className="order-submit-mobile">주문하기</span>
              </button>
            </div>
          </aside>

          {/* noValidate: 브라우저 대신 handleSubmit 이 직접 입력을 확인한다 */}
          <form
            id="order-form"
            className="order-form"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="order-field">
              <label htmlFor="order-name" className="order-label">
                주문자명
              </label>
              <input
                id="order-name"
                ref={(node) => (inputRefs.current.name = node)}
                className={errors.name ? 'order-input is-error' : 'order-input'}
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'order-name-error' : undefined}
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  clearError('name')
                }}
              />
              {errors.name && (
                <p id="order-name-error" className="order-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="order-field">
              <label htmlFor="order-phone" className="order-label">
                연락처
              </label>
              <input
                id="order-phone"
                ref={(node) => (inputRefs.current.phone = node)}
                className={errors.phone ? 'order-input is-error' : 'order-input'}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="010-0000-0000"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'order-phone-error' : undefined}
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value)
                  clearError('phone')
                }}
              />
              {errors.phone && (
                <p id="order-phone-error" className="order-error">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="order-field">
              <label htmlFor="order-product" className="order-label">
                상품
              </label>
              <select
                id="order-product"
                ref={(node) => (inputRefs.current.product = node)}
                className={errors.product ? 'order-input is-error' : 'order-input'}
                aria-invalid={Boolean(errors.product)}
                aria-describedby={errors.product ? 'order-product-error' : undefined}
                value={productId}
                onChange={(event) => {
                  // 상품을 바꾸면 수량은 1로 돌아간다 (상품을 안 고른 상태면 빈 칸)
                  setProductId(event.target.value)
                  setQuantity(event.target.value ? '1' : '')
                  clearError('product')
                  clearError('quantity')
                }}
              >
                <option value="">상품을 골라 주세요</option>
                {products.map((item) => (
                  <option key={item.id} value={item.id} disabled={item.stock === 0}>
                    {item.name} ({formatWon(item.price)})
                    {item.stock === 0 ? ' 품절' : ''}
                  </option>
                ))}
              </select>
              {errors.product && (
                <p id="order-product-error" className="order-error">
                  {errors.product}
                </p>
              )}
            </div>

            <div className="order-field">
              <span id="order-quantity-label" className="order-label">
                수량
              </span>
              {/* 상품 modal 의 수량 선택과 같은 모양: [-] 숫자 [+] 아래에 합계 */}
              <div
                className="order-qty"
                role="group"
                aria-labelledby="order-quantity-label"
              >
                <button
                  type="button"
                  className="order-qty-button"
                  aria-label="수량 줄이기"
                  disabled={!canMinus}
                  onClick={() => {
                    setQuantity(String(quantityNumber - 1))
                    clearError('quantity')
                  }}
                >
                  -
                </button>
                <span
                  ref={(node) => (inputRefs.current.quantity = node)}
                  tabIndex={-1}
                  className={
                    errors.quantity
                      ? 'order-qty-number is-error'
                      : 'order-qty-number'
                  }
                  aria-live="polite"
                  aria-describedby={errors.quantity ? 'order-quantity-error' : undefined}
                >
                  {quantityNumber}
                </span>
                <button
                  type="button"
                  className="order-qty-button"
                  aria-label="수량 늘리기"
                  disabled={!canPlus}
                  onClick={() => {
                    setQuantity(String(quantityNumber + 1))
                    clearError('quantity')
                  }}
                >
                  +
                </button>
              </div>
              <p className="order-qty-total">합계 {formatWon(total)}</p>
              {errors.quantity && (
                <p id="order-quantity-error" className="order-error">
                  {errors.quantity}
                </p>
              )}
            </div>

            <div className="order-field">
              <label htmlFor="order-address" className="order-label">
                배송지
              </label>
              <input
                id="order-address"
                ref={(node) => (inputRefs.current.address = node)}
                className={errors.address ? 'order-input is-error' : 'order-input'}
                type="text"
                autoComplete="street-address"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'order-address-error' : undefined}
                value={address}
                onChange={(event) => {
                  setAddress(event.target.value)
                  clearError('address')
                }}
              />
              {errors.address && (
                <p id="order-address-error" className="order-error">
                  {errors.address}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {toast}
    </main>
  )
}

export default Order
