(() => {
  'use strict';
  const specs = window.DISC_OVERVIEW_SPECS;
  // The manufacturer guide stays complete even when the Korean SHOP selection changes.
  const series = [...new Set(specs.map(row => row.family))].map(id => {
    const rows = specs.filter(row => row.family === id);
    return { id, label: rows[0].series, detail: rows[0].diameter.split(' / ')[0], items: rows.map(row => ({ label: row.material })) };
  });
  const formulations = ['Competition Standard', 'FrostBite', 'HyperFlex', 'Jawz', 'SofFlite', 'X-Comp'];
  const materialId = name => name.toLowerCase().replaceAll(' ', '-');
  const href = (family, material) => `#shop/family/${family}${material ? `/${materialId(material)}` : ''}`;
  const shopLink = (family, material, content, label = '') => {
    const available = window.SHOP_MENU.some(series => series.id === family && (!material || series.items.some(item => item.id === materialId(material))));
    return available ? `<a href="${href(family, material)}"${label ? ` aria-label="${label}"` : ''}>${content}</a>` : `<span>${content}</span>`;
  };
  const images = window.DISC_OVERVIEW_IMAGES;
  const photo = (family, material) => images.lineup[`${family}/${materialId(material)}`];
  const familiesBySize = [...series].sort((a,b) => parseFloat(a.detail) - parseFloat(b.detail));
  document.querySelector('#guide-lineup-body').innerHTML = familiesBySize.map(family => {
    const cells = formulations.map(material => {
      if (!family.items.some(item => item.label === material)) return '<td><span aria-label="해당 소재 없음">—</span></td>';
      const name = `${family.label} ${material} 원반`;
      const image = `<img src="${photo(family.id, material)}" alt="Hyperflite ${name}" width="150" height="150" loading="lazy">`;
      return `<td>${shopLink(family.id, material, image, `${name} SHOP에서 보기`)}</td>`;
    });
    return `<tr><th scope="row">${shopLink(family.id, null, `${family.label} 원반`)}<small>${family.detail}</small></th>${cells.join('')}</tr>`;
  }).join('');
  // The light follows only the filled segment of each native progress bar.
  for (const track of document.querySelectorAll('.guide-durability-track')) {
    track.parentElement.style.setProperty('--filled-width', (100 * track.position) + '%');
  }
  const chartButton = document.querySelector('#guide-chart-zoom');
  const chartViewport = document.querySelector('#guide-chart-viewport');
  chartButton.addEventListener('click', () => {
    const zoomed = chartButton.getAttribute('aria-pressed') !== 'true';
    chartButton.setAttribute('aria-pressed', String(zoomed));
    chartButton.textContent = zoomed ? '전체 크기로 보기' : '이미지 확대';
    chartViewport.classList.toggle('is-zoomed', zoomed);
    chartViewport.scrollTo({ top:0, left:0 });
  });
  const filter = document.querySelector('#guide-spec-series');
  const search = document.querySelector('#guide-spec-search');
  const table = document.querySelector('#guide-spec-table-wrap');
  const empty = document.querySelector('#guide-spec-empty');
  const normalize = value => value.toLocaleLowerCase().replace(/[\s-]/g,'');
  filter.innerHTML += series.map(family => `<option value="${family.id}">${family.label} 원반</option>`).join('');
  function renderSpecs() {
    const query = normalize(search.value.trim());
    const filtered = specs.filter(row => (filter.value === 'all' || row.family === filter.value) && normalize(`${row.series} ${row.material} 원반 ${row.materialKo} ${row.colors}`).includes(query));
    document.querySelector('#guide-spec-body').innerHTML = filtered.map(row => {
      const name = `${row.series} ${row.material} 원반`;
      return `<tr><th scope="row">${shopLink(row.family, row.material, name)}</th><td>${row.material}</td><td>${row.diameter}</td><td>${row.weight}</td><td>${row.colors}</td></tr>`;
    }).join('');
    document.querySelector('#guide-spec-count').textContent = `${filtered.length} / ${specs.length}개 제품`;
    table.hidden = !filtered.length;
    empty.hidden = Boolean(filtered.length);
  }
  filter.addEventListener('change', renderSpecs);
  search.addEventListener('input', renderSpecs);
  document.querySelector('#guide-spec-form').addEventListener('submit', event => event.preventDefault());
  document.querySelector('[data-reset-specs]').addEventListener('click', () => {
    filter.value = 'all'; search.value = ''; renderSpecs(); search.focus();
  });
  renderSpecs();
})();
