// Public directory entries only. Contact details for applications stay private.
window.CLUBS = [
  {
    id: 'neulpum',
    name: '늘품',
    city: '김해시',
    logo: 'assets/clubs/neulpum.png',
    description: '김해에서 반려견 유치원·호텔·교육을 운영하는 늘품 반려견 교육센터 입니다. 독스포츠, 문제행동, 일상생활교육 등 다양한 교육을 진행 중입니다.',
    activities: ['독스포츠', '문제행동 교육', '일상생활 교육'],
    url: 'https://www.instagram.com/neulpum_official',
  },
  {
    id: 'dogts-school',
    name: '독츠스쿨 (DOGTS SCHOOL)',
    city: '파주시',
    logo: 'assets/clubs/dogts-school.png',
    description: [
      '경기도 파주에 위치한 400평대 운동장을 갖춘 디스크독·독스포츠 전문 교육기관 ‘독츠스쿨(DOGTS SCHOOL)’입니다.',
      '아시아 최초 2관왕(스포츠·오픈 부문)이자 세계 4번째, 세계기록 3위, 2026 스카이하운즈 월드챔피언쉽 우승자인 김희원 대표가 직접 지도합니다.',
      '반려견이 안전하고 즐겁게 원반을 배울 수 있는 기초 클래스부터 실전 피드백, 대회 준비반까지 수준별 맞춤 트레이닝을 운영합니다.',
      '처음 원반을 접하는 반려견과 보호자분들도 부담 없이 시작하실 수 있도록 기본기(그립·던지기·착지 안전·놀이 동기부여)부터 탄탄하게 함께합니다.',
      '독스포츠가 처음이거나 우리 아이의 넘치는 에너지를 건강하고 멋지게 풀어주고 싶다면 언제든 편하게 문의해 주세요! (애견유치원·호텔 24시간 상주 케어 병행)',
    ].join('\n'),
    activities: ['디스크독', '독스포츠', '기초 클래스', '대회 준비반'],
    channels: [
      { label: '센터', url: 'https://www.instagram.com/dogts_school' },
      { label: '센터', url: 'https://www.instagram.com/kimdogts' },
    ],
  },
  {
    id: 'discdog-life',
    name: '디스크독 라이프',
    city: '평택시',
    logo: 'assets/clubs/discdog-life.jpg',
    activities: ['디스크독'],
    url: 'https://www.instagram.com/discdog_life',
  },
  {
    id: 'hansol',
    name: '한솔 (Hansol Canine Center)',
    city: '고양시',
    logo: 'assets/clubs/hansol.png',
    description: [
      '경기도 고양시에 위치한 반려견 전문 훈련소 한솔케이나인센터입니다.',
      '한상준 소장은 2013년 미국 스카이하운즈 월드챔피언십에서 반려견 방울이와 한국 팀 최초로 스포츠 부문 우승을 차지했습니다. 이후 2016년 스포츠 부문 준우승, 2019년 페어 거리·정확도 부문 우승을 기록했습니다.',
      '반려견과 즐겁게 원반 놀이를 시작하고 싶은 분부터 디스크독 대회에 도전하고 싶은 분까지 편하게 문의해 주세요.',
    ].join('\n'),
    activities: ['디스크독', '반려견 훈련'],
    url: 'https://www.instagram.com/hansol_canine_center/',
  },
];

// Keep the Korean storefront's registered series and formulation IDs.
window.SHOP_MENU = [
  { id: 'specials', label: '이벤트', formulations: [] },
  { id: 'alpha', label: 'Alpha', detail: '10″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'z-disc', label: 'Z-Disc', detail: '9.25″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz', 'X-Comp'] },
  { id: 'k-10', label: 'K-10', detail: '8.75″', formulations: ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'] },
  { id: 'maxq', label: 'MaxQ', detail: '8.5″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'z-pup', label: 'Z-Pup', detail: '7.25″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz', 'SofFlite'] },
  { id: 'pup', label: 'Pup', detail: '7″', formulations: ['SofFlite', 'Jawz', 'Competition Standard', 'HyperFlex', 'FrostBite', 'X-Comp'] },
  { id: 'macro', label: 'Macro', detail: '5″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz'] },
  { id: 'nano', label: 'Nano', detail: '4″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz'] },
  { id: 'goods', label: '굿즈', formulations: [] },
  { id: 'custom', label: '커스텀', formulations: [] },
].map(({ formulations, ...series }) => ({
  ...series,
  name: !formulations.length ? series.label : `${series.label} 원반`,
  items: formulations.flatMap((label) => {
    const id = label.toLowerCase().replaceAll(' ', '-');
    const item = { id, label, name: `${series.label} ${label} 원반`, source: `https://hyperflite.com/${series.id}-${id}-disc/` };
    if (series.id === 'pup' && ['frostbite', 'x-comp'].includes(id)) return { ...item, hiddenInShop: true };
    if (series.id === 'k-10' && id === 'jawz') {
      // The Glow disc uses its own product and variant, with the same Jawz specifications.
      return [
        { ...item, excludeColor: 'Glow(야광)' },
        { ...item, id: 'jawz-glow', materialId: id, name: 'K-10 Jawz Glow 원반', color: 'Glow(야광)' },
      ];
    }
    if (series.id !== 'k-10' || id !== 'competition-standard') return item;
    // Cafe24 has no registered K-10 Competition Standard Glow option. Midnight Sun is separate.
    const color = 'Glow(야광)';
    return [
      { ...item, excludeColor: color },
      { id: 'cs-glow', materialId: id, label, menuLabel: `${label} Glow`, name: `${series.label} ${label} Glow 원반`, color, lastStock: true, catalogOnly: true },
    ];
  }),
}));

// Display-only previews have no Cafe24 product number, price, or stock actions.
window.SHOP_PREVIEWS = [
  { id: 'event-winter-package', name: '겨울 특별 할인 패키지', material: '패키지', family: 'specials', keywords: '이벤트 겨울 패키지 세트 winter package' },
  {
    id: 'event-cs-2027',
    nameLines: ['2027 붉은 양띠 해 한정판', '하이퍼플라이트', 'Competition Standard 원반'],
    editionLabel: 'LIMITED EDITION',
    material: 'Competition Standard 원반',
    family: 'specials',
    keywords: '이벤트 2027 붉은양띠 Hyperflite CS Competition Standard',
  },
  { id: 'goods-hoodie-2027', name: 'Skyhoundz Korea 2027 후드티', material: '후드티', family: 'goods', keywords: '굿즈 후드 후디 후드 티셔츠 hoodie 스카이하운즈 코리아' },
].map(product => ({
  ...product,
  name: product.nameLines?.join(' ') ?? product.name,
  isGoods: product.family === 'goods',
  isEvent: product.family === 'specials',
  catalogOnly: true,
}));

// Registered goods retain the original numbers and restock eligibility.
window.GOODS_PRODUCTS = [
  { id: 'goods-tshirt-2026', name: 'Skyhoundz Korea 2027 티셔츠', material: '티셔츠', keywords: '굿즈 티셔츠 티 T-shirt tshirt 스카이하운즈 코리아' },
  { id: 'goods-keyring', name: 'Skyhoundz Korea 키링', material: '키링', keywords: '굿즈 키링 열쇠고리 keyring keychain 스카이하운즈 코리아' },
].map((product) => ({
  ...product,
  family: 'goods',
  isGoods: true,
  image: '',
}));

// Preserve every already-registered product; catalog removal is an operational decision.
const registeredMenu = [{"id":"alpha","label":"Alpha","detail":"10″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/alpha-competition-standard-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/alpha-jawz-disc/"}]},{"id":"z-disc","label":"Z-Disc","detail":"9.25″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/z-disc-competition-standard-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/z-disc-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/z-disc-jawz-disc/"},{"id":"x-comp","label":"X-Comp","source":"https://hyperflite.com/z-disc-x-comp-disc/"}]},{"id":"k-10","label":"K-10","detail":"8.75″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/k-10-competition-standard-disc/"},{"id":"frostbite","label":"FrostBite","source":"https://hyperflite.com/k-10-frostbite-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/k-10-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/k-10-jawz-disc/"},{"id":"sofflite","label":"SofFlite","source":"https://hyperflite.com/k-10-sofflite-disc/"},{"id":"x-comp","label":"X-Comp","source":"https://hyperflite.com/k-10-x-comp-disc/"}]},{"id":"maxq","label":"MaxQ","detail":"8.5″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/maxq-competition-standard-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/maxq-jawz-disc/"}]},{"id":"z-pup","label":"Z-Pup","detail":"7.25″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/z-pup-competition-standard-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/z-pup-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/z-pup-jawz-disc/"},{"id":"sofflite","label":"SofFlite","source":"https://hyperflite.com/z-pup-sofflite-disc/"}]},{"id":"pup","label":"Pup","detail":"7″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/pup-competition-standard-disc/"},{"id":"frostbite","label":"FrostBite","source":"https://hyperflite.com/pup-frostbite-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/pup-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/pup-jawz-disc/"},{"id":"sofflite","label":"SofFlite","source":"https://hyperflite.com/pup-sofflite-disc/"},{"id":"x-comp","label":"X-Comp","source":"https://hyperflite.com/pup-x-comp-disc/"}]},{"id":"macro","label":"Macro","detail":"5″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/macro-competition-standard-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/macro-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/macro-jawz-disc/"}]},{"id":"nano","label":"Nano","detail":"4″","items":[{"id":"competition-standard","label":"Competition Standard","source":"https://hyperflite.com/nano-competition-standard-disc/"},{"id":"hyperflex","label":"HyperFlex","source":"https://hyperflite.com/nano-hyperflex-disc/"},{"id":"jawz","label":"Jawz","source":"https://hyperflite.com/nano-jawz-disc/"}]},{"id":"goods","label":"굿즈","items":[]}];
for (const registered of registeredMenu) {
  let series = window.SHOP_MENU.find(item => item.id === registered.id);
  if (!series) { series = { ...registered, name: registered.label + ' 원반', items: [] }; window.SHOP_MENU.splice(window.SHOP_MENU.findIndex(entry => entry.id === 'goods'), 0, series); }
  for (const item of registered.items) {
    if (!series.items.some(entry => entry.id === item.id)) series.items.push({ ...item, name: registered.label + ' ' + item.label + ' 원반' });
  }
}

// Keep hidden products in comparisons and previously saved carts, outside SHOP navigation.
window.SHOP_CATALOG = window.SHOP_MENU;
// Keep registered Z-Pup IDs for existing records while the family is off the storefront.
window.SHOP_MENU = window.SHOP_CATALOG.filter(series => series.id !== 'z-pup').map(series => ({
  ...series, items: series.items.filter(item => !item.hiddenInShop),
}));

// Cafe24 options saved and reopened on 2026-12-13. Display reference only;
// current stock, prices and checkout selection remain owned by Cafe24.
window.CAFE24_REGISTERED_COLORS = {
  "cs": [
    {
      "label": "검정",
      "variantCode": "P000000R000B"
    },
    {
      "label": "주황",
      "variantCode": "P000000R000C"
    },
    {
      "label": "분홍",
      "variantCode": "P000000R000D"
    },
    {
      "label": "흰색",
      "variantCode": "P000000R000E"
    },
    {
      "label": "노랑",
      "variantCode": "P000000R000F"
    }
  ],
  "k-10-midnight-sun": [
    {
      "label": "야광",
      "variantCode": "P00000BS000A"
    }
  ],
  "k-10-frostbite": [
    {
      "label": "주황",
      "variantCode": "P000000S000B"
    }
  ],
  "hyperflex": [
    {
      "label": "보라",
      "variantCode": "P000000T000B"
    }
  ],
  "jawz": [
    {
      "label": "파랑",
      "variantCode": "P000000U000B"
    },
    {
      "label": "검정",
      "variantCode": "P000000U000C"
    },
    {
      "label": "노랑",
      "variantCode": "P000000U000E"
    },
    {
      "label": "분홍",
      "variantCode": "P000000U000F"
    }
  ],
  "k-10-jawz-glow": [
    {
      "label": "야광",
      "variantCode": "P00000BU000A"
    }
  ],
  "k-10-sofflite": [
    {
      "label": "노랑",
      "variantCode": "P000000V000B"
    }
  ],
  "pup-jawz": [
    {
      "label": "파랑",
      "variantCode": "P00000BG000B"
    },
    {
      "label": "검정",
      "variantCode": "P00000BG000C"
    },
    {
      "label": "노랑",
      "variantCode": "P00000BG000D"
    },
    {
      "label": "분홍",
      "variantCode": "P00000BG000E"
    }
  ],
  "pup-sofflite": [
    {
      "label": "노랑",
      "variantCode": "P00000BH000B"
    }
  ]
};

// Disc sales paused at user request. Approved prices remain in backups and Cafe24.
window.CAFE24_DISC_SALES_PAUSED = true;
window.CAFE24_RETAIL_PRICES = {};

// Temporary E2E listing. Remove this entry after checkout verification.
window.SHOP_TEST_PRODUCTS = [{
  id: 'checkout-test',
  name: '[테스트 전용] 결제·재고 검증 상품',
  family: 'test',
  isGoods: true,
  isTest: true,
  material: 'TEST ONLY · 실제 배송 없음',
  description: '관계자 전용 결제·재고·쿠폰 검증 상품입니다. 실제 배송은 없습니다.',
  keywords: '테스트 결제 재고 쿠폰 test checkout',
  price: 500,
  cafe24No: 45,
  salesPaused: false,
  image: '',
}];

window.CAFE24_PRODUCT_NO_REGISTERED = {"alpha-competition-standard": 11, "alpha-jawz": 12, "z-disc-competition-standard": 13, "z-disc-hyperflex": 14, "z-disc-jawz": 15, "z-disc-x-comp": 16, "cs": 17, "k-10-frostbite": 18, "hyperflex": 19, "jawz": 20, "k-10-jawz-glow": 46, "k-10-sofflite": 21, "k-10-x-comp": 22, "maxq-competition-standard": 23, "maxq-jawz": 24, "z-pup-competition-standard": 25, "z-pup-hyperflex": 26, "z-pup-jawz": 27, "z-pup-sofflite": 28, "pup": 29, "pup-frostbite": 30, "pup-hyperflex": 31, "pup-jawz": 32, "pup-sofflite": 33, "pup-x-comp": 34, "macro-competition-standard": 35, "macro-hyperflex": 36, "macro-jawz": 37, "nano-competition-standard": 38, "nano-hyperflex": 39, "nano-jawz": 40, "goods-tshirt-2026": 41, "goods-keyring": 42, "k-10-midnight-sun": 44};
window.CAFE24_PRODUCT_NO = window.CAFE24_PRODUCT_NO || {};
