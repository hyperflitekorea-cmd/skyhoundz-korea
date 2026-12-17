// Activity cities are selectable even before a club registers. Districts are not listed.
window.CLUB_CITIES = {
  서울: ['서울특별시'],
  경기: [
    '고양시', '과천시', '광명시', '광주시', '구리시', '군포시', '김포시', '남양주시',
    '동두천시', '부천시', '성남시', '수원시', '시흥시', '안산시', '안성시', '안양시',
    '양주시', '여주시', '오산시', '용인시', '의왕시', '의정부시', '이천시', '인천광역시',
    '파주시', '평택시', '포천시', '하남시', '화성시',
  ],
  강원: ['강릉시', '동해시', '삼척시', '속초시', '원주시', '춘천시', '태백시'],
  충청: [
    '계룡시', '공주시', '논산시', '당진시', '대전광역시', '보령시', '서산시',
    '세종특별자치시', '아산시', '제천시', '천안시', '청주시', '충주시',
  ],
  전라: [
    '광양시', '광주특별시', '군산시', '김제시', '나주시', '남원시',
    '목포시', '순천시', '여수시', '익산시', '전주시', '정읍시',
  ],
  경상: [
    '거제시', '경산시', '경주시', '구미시', '김천시', '김해시', '대구광역시',
    '문경시', '밀양시', '부산광역시', '사천시', '상주시', '안동시', '양산시',
    '영주시', '영천시', '울산광역시', '진주시', '창원시', '통영시', '포항시',
  ],
  제주: ['서귀포시', '제주시'],
};

// User-requested preview data. Replace these samples with verified clubs before launch.
// Schema: { id, name, regionGroup, city, description, url, logo?, image?, isSample? }
// Match regionGroup and city to CLUB_CITIES above.
// Set logo to a local image path (e.g. assets/clubs/team-a.png) or an official HTTPS URL. Empty logos show a placeholder. Samples have no real team logos or channels.
window.CLUBS = [
  { id: 'sample-a', name: '팀 A', regionGroup: '서울', city: '서울특별시', url: '', logo: '', isSample: true },
  { id: 'sample-b', name: '팀 B', regionGroup: '경기', city: '고양시', url: '', logo: '', isSample: true },
  { id: 'sample-c', name: '팀 C', regionGroup: '경기', city: '인천광역시', url: '', logo: '', isSample: true },
  { id: 'sample-d', name: '팀 D', regionGroup: '경상', city: '부산광역시', url: '', logo: '', isSample: true },
  { id: 'sample-e', name: '팀 E', regionGroup: '경상', city: '대구광역시', url: '', logo: '', isSample: true },
  { id: 'sample-f', name: '팀 F', regionGroup: '충청', city: '대전광역시', url: '', logo: '', isSample: true }
];

// SHOP groups disc models by formulation. Categories without formulations are direct links.
// Formulations verified in https://hyperflite.com/ Discs menu on 2026-11-01.
// Korean SHOP excludes Macro and Z-Pup; Nano Competition Standard only.
// The full manufacturer lineup remains in DISC_OVERVIEW_SPECS for the guide.
window.SHOP_MENU = [
  { id: 'specials', label: '이벤트', formulations: [] },
  { id: 'alpha', label: 'Alpha', detail: '10″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'z-disc', label: 'Z-Disc', detail: '9.25″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz', 'X-Comp'] },
  { id: 'k-10', label: 'K-10', detail: '8.75″', formulations: ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'] },
  { id: 'maxq', label: 'MaxQ', detail: '8.5″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'pup', label: 'Pup', detail: '7″', formulations: ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'] },
  { id: 'nano', label: 'Nano', detail: '4″', formulations: ['Competition Standard'] },
  { id: 'goods', label: '굿즈', formulations: [] },
  { id: 'custom', label: '커스텀', formulations: [] },
].map(({ formulations, ...series }) => ({
  ...series,
  name: formulations.length ? `${series.label} 원반` : series.label,
  items: formulations.flatMap((label) => {
    const id = label.toLowerCase().replaceAll(' ', '-');
    const item = { id, label, name: `${series.label} ${label} 원반` };
    if (series.id !== 'k-10' || id !== 'competition-standard') return item;

    // Glow has its own SHOP listing but shares the Competition Standard specification.
    const color = 'Glow(야광)';
    return [
      { ...item, excludeColor: color },
      { id: 'cs-glow', materialId: id, label, name: `${series.label} ${label} Glow 원반`, color, lastStock: true },
    ];
  }),
}));

// Seasonal illustrations stand in for photos. Specifications and prices are pending.
window.EVENT_PRODUCTS = [
  { id: 'event-winter-package', name: '겨울 특별 할인 패키지', image: 'assets/shop/winter-gift.svg', material: '패키지', keywords: '이벤트 겨울 패키지 세트 winter package' },
  {
    id: 'event-cs-2027',
    nameLines: ['2027 붉은 양띠 해 한정판', '하이퍼플라이트', 'Competition Standard 원반'],
    image: 'assets/shop/red-sheep.svg',
    editionLabel: 'LIMITED EDITION',
    material: 'Competition Standard 원반',
    keywords: '이벤트 2027 붉은양띠 Hyperflite CS Competition Standard',
  },
].map((product) => ({
  ...product,
  name: product.nameLines?.join(' ') ?? product.name,
  family: 'specials',
  catalogOnly: true,
}));

window.GOODS_PRODUCTS = [
  { id: 'goods-tshirt-2026', name: 'Skyhoundz Korea 2027 티셔츠', material: '티셔츠', keywords: '굿즈 티셔츠 티 T-shirt tshirt 스카이하운즈 코리아' },
  { id: 'goods-hoodie-2027', name: 'Skyhoundz Korea 2027 후드티', material: '후드티', keywords: '굿즈 후드 후디 후드 티셔츠 hoodie 스카이하운즈 코리아' },
  { id: 'goods-keyring', name: 'Skyhoundz Korea 키링', material: '키링', keywords: '굿즈 키링 열쇠고리 keyring keychain 스카이하운즈 코리아' },
].map((product) => ({
  ...product,
  family: 'goods',
  catalogOnly: true,
}));
