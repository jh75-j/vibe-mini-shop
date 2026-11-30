import '../styles/UsageGuide.css'

const steps = [
  { id: 1, title: '상품 고르기', text: '탭, 낮은 가격순, 검색으로 필요한 것만 빨리 골라요.' },
  { id: 2, title: '주문하기', text: '가입 없이 이름, 연락처, 배송지만 입력하고 바로 주문해요.' },
  { id: 3, title: '배송받기', text: '주문 확인 후 2~3일 안에 보내요.' },
]

function UsageGuide() {
  return (
    <section className="usage-guide">
      <div className="usage-guide-inner">
        <h2 className="usage-guide-title">이용 안내</h2>
        <ol className="usage-steps">
          {steps.map((step) => (
            <li key={step.id} className="usage-step">
              <span className="usage-step-number">{step.id}</span>
              <h3 className="usage-step-title">{step.title}</h3>
              <p className="usage-step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default UsageGuide
