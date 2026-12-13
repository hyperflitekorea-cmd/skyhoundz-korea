// User-requested preview data. Replace these samples with verified clubs before launch.
// Schema: { id, name, regionGroup, city, description, url, logo?, image?, isSample? }
// Choose one of the six directory regions and enter the city as it should appear on the card.
// Set logo to a local image path (e.g. assets/clubs/team-a.png) or an official HTTPS URL. Empty logos show a placeholder. Samples have no real team logos or channels.
window.CLUBS = [
  { id: 'sample-a', name: '팀 A', regionGroup: '서울', city: '서울특별시', url: '', logo: '', isSample: true },
  { id: 'sample-b', name: '팀 B', regionGroup: '경기', city: '고양시', url: '', logo: '', isSample: true },
  { id: 'sample-c', name: '팀 C', regionGroup: '경기', city: '인천광역시', url: '', logo: '', isSample: true },
  { id: 'sample-d', name: '팀 D', regionGroup: '경상', city: '부산광역시', url: '', logo: '', isSample: true },
  { id: 'sample-e', name: '팀 E', regionGroup: '경상', city: '대구광역시', url: '', logo: '', isSample: true },
  { id: 'sample-f', name: '팀 F', regionGroup: '충청', city: '대전광역시', url: '', logo: '', isSample: true }
];

// SHOP groups disc models by formulation. Goods and Custom are direct links.
// Formulations verified in https://hyperflite.com/ Discs menu on 2026-11-01.
// Korean SHOP selection updated 2026-11-21: no Macro; Nano Competition Standard only.
// The full manufacturer lineup remains in DISC_OVERVIEW_SPECS for the guide.
window.SHOP_MENU = [
  { id: 'alpha', label: 'Alpha', detail: '10″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'z-disc', label: 'Z-Disc', detail: '9.25″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz', 'X-Comp'] },
  { id: 'k-10', label: 'K-10', detail: '8.75″', formulations: ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'] },
  { id: 'maxq', label: 'MaxQ', detail: '8.5″', formulations: ['Competition Standard', 'Jawz'] },
  { id: 'z-pup', label: 'Z-Pup', detail: '7.25″', formulations: ['Competition Standard', 'HyperFlex', 'Jawz', 'SofFlite'] },
  { id: 'pup', label: 'Pup', detail: '7″', formulations: ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'] },
  { id: 'nano', label: 'Nano', detail: '4″', formulations: ['Competition Standard'] },
  { id: 'goods', label: '굿즈', formulations: [] },
  { id: 'custom', label: '커스텀', formulations: [] },
].map(({ formulations, ...series }) => ({
  ...series,
  name: formulations.length ? `${series.label} 원반` : series.label,
  items: formulations.map((label) => {
    const id = label.toLowerCase().replaceAll(' ', '-');
    return { id, label, name: `${series.label} ${label} 원반`, source: `https://hyperflite.com/${series.id}-${id}-disc/` };
  }),
}));

// User-confirmed names; photos, specifications and prices are not supplied yet.
window.GOODS_PRODUCTS = [
  { id: 'goods-tshirt-2026', name: 'Skyhoundz Korea 2027 티셔츠', material: '티셔츠', keywords: '굿즈 티셔츠 티 T-shirt tshirt 스카이하운즈 코리아' },
  { id: 'goods-keyring', name: 'Skyhoundz Korea 키링', material: '키링', keywords: '굿즈 키링 열쇠고리 keyring keychain 스카이하운즈 코리아' },
].map((product) => ({
  ...product,
  family: 'goods',
  isGoods: true,
  image: '',
}));
