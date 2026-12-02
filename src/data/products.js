// 상품 목록 가상 데이터. 상품을 바꾸거나 늘리려면 이 목록만 고치면 된다.
// id: 상품 번호 / name: 이름 / price: 가격(원)
// category: 카테고리(생활 / 주방 / 문구 중 하나) / stock: 재고수량(0이면 품절) / description: 설명
// image: 이미지 주소. public/images/product-{id}.png 처럼 id 가 같은 파일을 가리킨다.
//        이미지가 없는 상품은 image 줄을 빼면 회색 상자로 보인다.

// 배포 주소(/vibe-mini-shop/)에서도 보이도록 앞에 BASE_URL 을 붙인다
const IMAGE_DIR = `${import.meta.env.BASE_URL}images/`

const products = [
  {
    id: 1,
    name: '수제 원목 도마',
    price: 28000,
    category: '주방',
    stock: 12,
    description: '단단한 아카시아 원목을 깎아 만든 도마예요. 사용할수록 결이 살아나요.',
    image: `${IMAGE_DIR}product-1.png`,
  },
  {
    id: 2,
    name: '천연 소이 캔들',
    price: 15000,
    category: '생활',
    stock: 30,
    description: '콩에서 얻은 소이 왁스로 만든 캔들이에요. 은은한 향이 오래 남아요.',
    image: `${IMAGE_DIR}product-2.png`,
  },
  {
    id: 3,
    name: '핸드메이드 머그컵',
    price: 18000,
    category: '주방',
    stock: 8,
    description: '하나하나 손으로 빚어 구운 도자기 머그컵이에요. 용량은 300ml예요.',
    image: `${IMAGE_DIR}product-3.png`,
  },
  {
    id: 4,
    name: '린넨 에코백',
    price: 22000,
    category: '생활',
    stock: 0,
    description: '가볍고 튼튼한 린넨 천 가방이에요. 매일 들기 좋게 크기가 넉넉해요.',
    image: `${IMAGE_DIR}product-4.png`,
  },
  {
    id: 5,
    name: '수제 딸기잼',
    price: 9500,
    category: '주방',
    stock: 25,
    description: '제철 딸기를 설탕 적게 넣고 졸인 수제 잼이에요. 200g이에요.',
    image: `${IMAGE_DIR}product-5.png`,
  },
  {
    id: 6,
    name: '손뜨개 코스터 세트',
    price: 12000,
    category: '생활',
    stock: 15,
    description: '부드러운 면사로 한 땀 한 땀 뜬 코스터예요. 4개 세트예요.',
    image: `${IMAGE_DIR}product-6.png`,
  },
  {
    id: 7,
    name: '유기농 허브차 세트',
    price: 16500,
    category: '주방',
    stock: 20,
    description: '캐모마일, 민트, 레몬밤을 담은 티백 세트예요. 15개입이에요.',
    image: `${IMAGE_DIR}product-7.png`,
  },
  {
    id: 8,
    name: '손바느질 필통 파우치',
    price: 13000,
    category: '문구',
    stock: 18,
    description: '펜과 작은 소지품을 담기 좋은 면 파우치예요. 지퍼 안감이 있어요.',
    image: `${IMAGE_DIR}product-8.png`,
  },
  {
    id: 9,
    name: '수제 엽서 세트',
    price: 6500,
    category: '문구',
    stock: 40,
    description: '직접 그린 일러스트를 인쇄한 엽서예요. 8장 세트예요.',
    image: `${IMAGE_DIR}product-9.png`,
  },
]

export default products
