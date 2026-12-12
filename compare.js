(() => {
  'use strict';
  const content = document.querySelector('#compare-content');
  if (!content) return;
  const count = document.querySelector('#compare-count');
  const differenceToggle = document.querySelector('#compare-differences');
  const reset = document.querySelector('[data-clear-comparison]');
  const products = window.PRODUCTS;
  const families = window.SHOP_MENU.filter((series) => ['k-10', 'maxq', 'pup'].includes(series.id));
  const options = families.map((series) => {
    const models = products.filter((product) => product.family === series.id);
    return `<optgroup label="${series.label}">${models.map((product) => `<option value="${product.id}">${product.name}</option>`).join('')}</optgroup>`;
  }).join('');
  const initialIds = ['cs', 'maxq-competition-standard', 'pup'];
  const headerRow = content.querySelector('thead tr');
  headerRow.insertAdjacentHTML('beforeend', initialIds.map((_, index) => `
    <th scope="col">
      <label class="sr-only" for="compare-slot-${index + 1}">비교할 원반 ${index + 1} 선택</label>
      <select class="compare-slot-select" id="compare-slot-${index + 1}" data-compare-slot="${index}">
        <option value="">원반 선택</option>${options}
      </select>
      <div class="compare-product"></div>
    </th>`).join(''));

  const selectors = Array.from(content.querySelectorAll('.compare-slot-select'));
  const tableBody = content.querySelector('tbody');
  const descriptions = content.querySelector('.compare-descriptions');
  const rows = [['시리즈', 'seriesName'], ['지름', 'size'], ['무게', 'weight'], ['소재', 'material']];

  function updateComparison() {
    const slots = selectors.map((select) => products.find((product) => product.id === select.value));
    const selected = slots.filter(Boolean);
    differenceToggle.disabled = selected.length < 2;
    if (differenceToggle.disabled) differenceToggle.checked = false;
    count.textContent = `${selected.length} / ${slots.length}개 선택`;

    selectors.forEach((select, index) => {
      const product = slots[index];
      const header = select.closest('th');
      header.abbr = product?.name || `원반 ${index + 1} 미선택`;
      header.querySelector('.compare-product').innerHTML = product
        ? `<img src="${product.image}" alt="" width="120" height="120"><strong>${product.name}</strong>`
        : '';
    });

    const specRows = rows.flatMap(([label, key]) => {
      const different = new Set(selected.map((product) => product[key])).size > 1;
      if (!different && differenceToggle.checked) return [];
      return [`<tr class="${different ? 'compare-row-different' : ''}">
        <th scope="row">${label}${different ? '<span class="compare-row-note">차이 있음</span>' : ''}</th>
        ${slots.map((product) => `<td>${product?.[key] ?? '—'}</td>`).join('')}</tr>`];
    });
    tableBody.hidden = !selected.length;
    tableBody.innerHTML = (specRows.join('') || '<tr><td colspan="4">선택한 원반의 비교 규격이 모두 같아요.</td></tr>') + `
      <tr class="compare-action-row"><th scope="row">자세히</th>${slots.map((product) => product
        ? `<td><button class="button button-secondary" type="button" data-product="${product.id}" aria-label="${product.name} 상세 보기">상세 보기</button></td>`
        : '<td>—</td>').join('')}</tr>`;
    descriptions.hidden = !selected.length;
    descriptions.querySelector('div').innerHTML = [...new Set(selected)].map((product) =>
      `<article><h3>${product.name}</h3><p>${product.description}</p></article>`).join('');
  }

  selectors.forEach((select, index) => {
    select.value = initialIds[index];
    select.addEventListener('change', updateComparison);
  });
  reset.addEventListener('click', () => {
    selectors.forEach((select) => { select.value = ''; });
    updateComparison();
  });
  differenceToggle.addEventListener('change', updateComparison);
  const scrollArea = content.querySelector('.compare-scroll');
  const hint = content.querySelector('.compare-scroll-hint');
  new ResizeObserver(() => {
    hint.hidden = scrollArea.scrollWidth <= scrollArea.clientWidth + 1;
  }).observe(scrollArea);
  updateComparison();
})();
