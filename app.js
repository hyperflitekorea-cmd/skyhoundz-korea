(() => {
  'use strict';

  // All Alpha discs and these individual discs use local-only stock request previews.
  const stockRequestProductIds = new Set(['alpha-competition-standard', 'alpha-jawz', 'z-disc-x-comp', 'k-10-frostbite', 'k-10-x-comp']);
  // Manufacturer formulation descriptions. Model and material remain distinct.
  // Verified against Hyperflite's official overview on 2026-11-19.
  const formulationDescriptions = {
    'competition-standard': '부드럽게 무는 반려견을 위한 탄탄한 기본 경기용 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    frostbite: '추운 날씨의 플레이를 위해 개발한 부드러운 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    hyperflex: '잘 휘어지는 유연한 소재로, 관통 저항성과 부드러운 촉감을 함께 고려한 원반입니다. 물에는 뜨지 않습니다.',
    jawz: '강하게 무는 반려견을 고려한 관통 저항 소재입니다. 중간 정도의 단단함을 지니며, 물에는 뜨지 않습니다.',
    sofflite: '부드럽게 무는 반려견에게 적합한 말랑한 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    'x-comp': '장거리 던지기를 위한 단단한 관통 저항 소재입니다. 물에는 뜨지 않습니다.',
  };
  // Preserve original product IDs used by saved carts and home links.
  const legacyProducts = [
    {
      id: 'cs',
      image: 'assets/product-cs.png',
      category: 'standard',
      family: 'k-10',
      formulation: 'competition-standard',
      keywords: '기본 기본형 표준 스탠다드 탄탄함 단단함 입문 연습 cs k-10',
    },
    {
      id: 'hyperflex',
      image: 'assets/product-hyperflex.png',
      category: 'flexible',
      family: 'k-10',
      formulation: 'hyperflex',
      keywords: '유연함 유연한 원반 유연한 소재 부드러움 부드러운 원반 잘 휘는 원반 하이퍼 플렉스',
    },
    {
      id: 'jawz',
      image: 'assets/product-jawz.png',
      category: 'tough',
      family: 'k-10',
      formulation: 'jawz',
      keywords: '내구성 튼튼함 튼튼한 원반 관통 저항 조스 죠스 죠즈',
    },
    {
      id: 'pup',
      image: 'assets/product-pup.png',
      category: 'small',
      family: 'pup',
      formulation: 'competition-standard',
      keywords: '작은 원반 작은 사이즈 작은 크기 작음 가벼움 가벼운 원반 소형 소형견 펍',
    },
  ];

  // Keep SHOP color selections separate from the complete manufacturer guide.
  const discs = window.SHOP_MENU.flatMap((series) => series.items.map((item) => {
    const existing = legacyProducts.find((product) => product.family === series.id && product.formulation === item.id);
    const spec = window.DISC_OVERVIEW_SPECS.find((row) => row.family === series.id && row.material === item.label);
    const materialId = item.materialId || item.id;
    const key = `${series.id}-${item.id}`;
    const colors = item.color ? { [item.color]: spec.colors[item.color] } : { ...spec.colors };
    if (item.excludeColor) delete colors[item.excludeColor];
    const badge = item.lastStock ? 'Last Stock' : key === 'k-10-frostbite' ? '겨울 추천' : '';
    const size = spec.diameter.split(' / ')[1];
    return {
      ...existing,
      id: existing?.id || key,
      name: item.name,
      ko: spec.materialKo,
      material: item.label,
      seriesName: series.name,
      size,
      weight: spec.weight,
      colors,
      badge,
      lastStock: item.lastStock,
      limitedColors: spec.limitedColors,
      description: [
        formulationDescriptions[materialId],
        ['z-disc', 'z-pup'].includes(series.id) && '윗면에는 동심원 모양의 그립이 있고 아랫면에는 손가락이 닿는 부분에 미끄럼을 줄이는 질감이 있습니다.',
        '던지고 받는 놀이와 훈련용으로 사용하고, 씹는 장난감으로 주지 마세요.',
        ['jawz', 'hyperflex', 'x-comp'].includes(materialId) && '관통 저항성이 있는 소재도 손상될 수 있으니 사용 전 원반 상태를 확인하세요.',
      ].filter(Boolean).join(' '),
      image: window.SHOP_IMAGES[key] || existing?.image,
      family: series.id,
      formulation: item.id,
      requestOnly: stockRequestProductIds.has(key),
      keywords: [existing?.keywords, series.label, spec.materialKo, badge, item.color,
        item.lastStock && 'K-10 Glow K-10 CS Glow K10 CS Glow 글로우 야광 재입고 예정 없음', key === 'k-10-frostbite' && 'K-10 Frost Bite'].filter(Boolean).join(' '),
    };
  }));
  const products = [...window.EVENT_PRODUCTS, ...discs, ...window.GOODS_PRODUCTS];
  window.PRODUCTS = products;

  const arrow = '<svg aria-hidden="true"><use href="#arrow-up"/></svg>';

  function initialize() {
    const routes = {
      home: 'Hyperflite Korea',
      brand: '브랜드 소개 · Hyperflite Korea',
      shop: '디스크 쇼핑 · Hyperflite Korea',
      guide: '원반 가이드 · Hyperflite Korea',
      compare: '제품 비교 · 원반 가이드 · Hyperflite Korea',
      competition: 'Skyhoundz 대회 · Hyperflite Korea',
      training: '훈련 가이드 · Hyperflite Korea',
      clubs: '국내 클럽 · Hyperflite Korea',
      community: '갤러리 · Hyperflite Korea',
      notices: '공지사항/이벤트 · Hyperflite Korea',
    };
    const aliases = { discs: 'shop', story: 'brand', learn: 'training' };
    const designContent = document.querySelector('.brand-design-inner');
    const designHeading = document.getElementById('brand-design-title');
    const cartStorageKey = 'skyhoundz-korea-cart-v1';
    const requestStorageKey = 'skyhoundz-korea-stock-request-preview-v1';
    const productGrid = document.querySelector('#product-grid');
    const productCount = document.querySelector('#product-count');
    const shopMenu = window.SHOP_MENU;
    const productDialog = document.querySelector('#product-dialog');
    const productDialogContent = document.querySelector('#product-dialog-content');
    const searchDialog = document.querySelector('#search-dialog');
    const searchInput = document.querySelector('#search-input');
    const searchResults = document.querySelector('#search-results');
    const menuToggle = document.querySelector('#menu-toggle');
    const mobileNav = document.querySelector('#mobile-nav');
    const mobileMenuDialog = document.querySelector('#mobile-menu-dialog');
    const compactNavigation = window.matchMedia('(max-width: 1100px)');
    let menuScrollPosition = 0;
    const cartDialog = document.querySelector('#cart-dialog');
    const inquiryDialog = document.querySelector('#inquiry-dialog');
    const photoDialog = document.querySelector('#competition-photo-dialog');
    const communityGrid = document.querySelector('.community-photo-grid');
    const cartContent = document.querySelector('#cart-content');
    const clubRegion = document.querySelector('#club-region');
    const clubLocality = document.querySelector('#club-locality');
    const clubSearch = document.querySelector('#club-search');
    const clubList = document.querySelector('#club-list');
    const clubCount = document.querySelector('#club-count');
    const clubRegions = Object.keys(window.CLUB_CITIES);
    const regionLabel = (region) => region === '경기' ? '경기·인천' : region;
    const noticeViews = Array.from(document.querySelectorAll('[data-notice-view]'));
    // Older club entries stored the full activity area in a single region string.
    const metroCityNames = new Map([
      ['서울', '서울특별시'], ['인천', '인천광역시'], ['부산', '부산광역시'], ['대구', '대구광역시'],
      ['대전', '대전광역시'], ['광주', '광주특별시'], ['울산', '울산광역시'], ['세종', '세종특별자치시'],
      ['광주광역시', '광주특별시'], ['전남광주통합특별시', '광주특별시'],
    ]);
    const clubs = (Array.isArray(window.CLUBS) ? window.CLUBS : [])
      .filter((club) => club && typeof club.id === 'string' && typeof club.name === 'string' && club.name.trim())
      .map((club) => {
        const region = typeof club.region === 'string' ? club.region.trim() : '';
        const places = region.split(/\s+/);
        const listedCity = typeof club.city === 'string' ? club.city.trim() : '';
        const rawCity = listedCity || places.find((place) => place.endsWith('시')) || places[0];
        const city = metroCityNames.get(rawCity) || rawCity;
        const regionGroup = club.regionGroup || clubRegions.find((name) => window.CLUB_CITIES[name].includes(city));
        return { ...club, city, regionGroup };
      });
    let cart = readCart();
    let stockRequests = readStockRequests();

    function getProduct(id) {
      return products.find((product) => product.id === id);
    }

    function productTitle(product) {
      return product.nameLines
        ? `<span class="product-title-lines">${product.nameLines.join('<br>')}</span>`
        : product.name;
    }

    function editionBand(product) {
      return product.editionLabel
        ? `<span class="product-edition-band" lang="en">${product.editionLabel}</span>`
        : '';
    }

    function productBadge(product) {
      if (!product.badge) return '';
      return product.lastStock
        ? `<span class="product-badge product-badge--last" lang="en">${product.badge}</span>`
        : `<span class="product-badge product-badge--winter">${product.badge}</span>`;
    }

    function productVisual(product, size = 600) {
      return product.image
        ? `<img src="${product.image}" alt="${product.catalogOnly ? product.name : `Hyperflite ${product.name}`}" loading="lazy" width="${size}" height="${size}">`
        : `<span class="product-photo-placeholder" aria-hidden="true">${product.material}</span>`;
    }

    function readStockRequests() {
      try {
        const saved = JSON.parse(localStorage.getItem(requestStorageKey) || '[]');
        return new Set(Array.isArray(saved) ? saved.filter((id) => stockRequestProductIds.has(id)) : []);
      } catch {
        return new Set();
      }
    }

    function requestButtonContent(selected) {
      return `<span>${selected ? '선택 취소' : '입고해주세요'}</span><svg aria-hidden="true"><use href="#${selected ? 'check' : 'plus'}"/></svg>`;
    }

    function renderStockRequest(product) {
      const selected = stockRequests.has(product.id);
      return `<div class="stock-request">
        <button class="button button-secondary stock-request-button" type="button" data-stock-request="${product.id}" data-selected="${selected}" aria-label="${product.name} ${selected ? '입고 요청 선택 취소' : '입고해주세요'}">${requestButtonContent(selected)}</button>
      </div>`;
    }

    function updateStockRequestControls() {
      document.querySelectorAll('[data-stock-request]').forEach((button) => {
        const product = getProduct(button.dataset.stockRequest);
        if (!product?.requestOnly) return;
        const selected = stockRequests.has(product.id);
        button.dataset.selected = String(selected);
        button.setAttribute('aria-label', `${product.name} ${selected ? '입고 요청 선택 취소' : '입고해주세요'}`);
        button.innerHTML = requestButtonContent(selected);
      });
    }

    function toggleStockRequest(id) {
      if (!getProduct(id)?.requestOnly) return;
      if (stockRequests.has(id)) stockRequests.delete(id);
      else stockRequests.add(id);
      try {
        localStorage.setItem(requestStorageKey, JSON.stringify([...stockRequests]));
      } catch {
        // The current selection remains available when storage is blocked.
      }
      // Keep the existing button node so keyboard focus survives the toggle.
      updateStockRequestControls();
    }

    function normalizeQuantity(value, fallback = 1) {
      const number = typeof value === 'string' && !value.trim() ? NaN : Number(value);
      return Number.isFinite(number) ? Math.max(1, Math.min(99, Math.trunc(number))) : fallback;
    }

    function sanitizeCart(value) {
      const items = Array.isArray(value) ? value : value?.version === 1 && Array.isArray(value.items) ? value.items : [];
      const valid = new Map();
      items.forEach((item) => {
        const product = item && getProduct(item.id);
        if (!product || product.requestOnly || product.catalogOnly || !Number.isInteger(item.quantity) || item.quantity < 1) return;
        valid.set(item.id, Math.min(99, (valid.get(item.id) || 0) + item.quantity));
      });
      return Array.from(valid, ([id, quantity]) => ({ id, quantity }));
    }

    function readCart() {
      try {
        const saved = localStorage.getItem(cartStorageKey);
        const items = sanitizeCart(JSON.parse(saved || '[]'));
        const current = JSON.stringify({ version: 1, items });
        if (saved && saved !== current) {
          try { localStorage.setItem(cartStorageKey, current); } catch { /* Keep the normalized cart in memory. */ }
        }
        return items;
      } catch {
        return [];
      }
    }

    function saveCart() {
      try {
        localStorage.setItem(cartStorageKey, JSON.stringify({ version: 1, items: cart }));
      } catch {
        // Keep the current cart usable when storage is blocked.
      }
      updateCartCount();
    }

    function updateCartCount() {
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((element) => { element.textContent = String(count); });
      document.querySelectorAll('[data-open-cart]').forEach((button) => {
        button.setAttribute('aria-label', `장바구니 보기, 상품 ${count}개`);
      });
    }

    function updateDialogState() {
      document.body.classList.toggle('dialog-open', Boolean(document.querySelector('dialog[open]')));
    }

    function closeDialog(dialog) {
      if (!dialog || !dialog.open) return;
      if (dialog === mobileMenuDialog) {
        setMobileMenu(false);
        return;
      }
      dialog.close();
      updateDialogState();
    }

    function openDialog(dialog) {
      if (!dialog || dialog.open) return;
      document.querySelectorAll('dialog[open]').forEach((other) => closeDialog(other));
      closeMegaMenus();
      setMobileMenu(false);
      dialog.showModal();
      updateDialogState();
    }

    function shopHref(series, item) {
      const base = series.items.length ? `#shop/family/${series.id}` : `#shop/${series.id}`;
      return item ? `${base}/${item.id}` : base;
    }

    function shopLink(series, item) {
      return `<a href="${shopHref(series, item)}"><span>${item.name}</span></a>`;
    }

    function renderShopNavigation() {
      document.querySelector('#shop-desktop-categories').innerHTML = shopMenu.map((series) => !series.items.length ? `<a class="shop-category-link" href="${shopHref(series)}">${series.name}</a>` : `
        <section class="shop-menu-group"><h2><a href="${shopHref(series)}"><span>${series.name}</span><small>${series.detail}</small></a></h2><div>${series.items.map((item) => shopLink(series, item)).join('')}</div></section>
      `).join('');
      document.querySelector('#mobile-shop').innerHTML = '<a href="#shop">전체 상품 보기</a>' + shopMenu.map((series) => !series.items.length ? `<a class="shop-direct-link" href="${shopHref(series)}">${series.name}</a>` : `
        <details class="shop-mobile-group" name="mobile-shop-groups"><summary><span>${series.name}</span><small>${series.detail}</small><svg aria-hidden="true"><use href="#chevron"/></svg></summary><div><a href="${shopHref(series)}">${series.name} 전체 보기</a>${series.items.map((item) => shopLink(series, item)).join('')}</div></details>
      `).join('');
      document.querySelector('#shop-browse-groups').innerHTML = '<a href="#shop" data-shop-series="all">전체</a>' + shopMenu.map((series) => `<a href="${shopHref(series)}" data-shop-series="${series.id}">${series.name}</a>`).join('');
    }

    function renderProducts(category = '') {
      const series = shopMenu.find((item) => item.items.length
        ? category === `family-${item.id}` || category.startsWith(`family-${item.id}-`)
        : category === item.id);
      const selected = series?.items.find((item) => category === `family-${series.id}-${item.id}`);
      const filteredProducts = products.filter((product) => !series || (product.family === series.id && (!selected || product.formulation === selected.id)));
      const activeHash = series ? shopHref(series, selected) : '#shop';
      document.querySelector('#shop-category-title').textContent = selected?.name || series?.name || '전체 상품';
      const subnav = document.querySelector('#shop-browse-items');
      subnav.hidden = !series?.items.length;
      subnav.innerHTML = series?.items.length ? `<a href="${shopHref(series)}">전체 보기</a>` + series.items.map((item) => shopLink(series, item)).join('') : '';
      document.querySelectorAll('[data-shop-series]').forEach((link) => {
        if (link.dataset.shopSeries === (series?.id || 'all')) link.setAttribute('aria-current', selected ? 'true' : 'page');
        else link.removeAttribute('aria-current');
      });
      document.querySelectorAll('#shop-desktop-categories a, #mobile-shop a, #shop-browse-items a').forEach((link) => {
        if (link.getAttribute('href') === activeHash) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });

      const isCustom = series?.id === 'custom';
      document.getElementById('shop-catalog').hidden = isCustom;
      document.querySelector('.custom-discs').hidden = !isCustom;
      if (isCustom) {
        productGrid?.replaceChildren();
        if (productCount) productCount.textContent = '';
        return;
      }
      if (productGrid) {
        productGrid.innerHTML = filteredProducts.length
          ? filteredProducts.map((product) => `
              <article class="product-card${product.catalogOnly ? ' product-card--catalog' : ''}" data-family="${product.family}">
                <button class="product-image-button" type="button" data-product="${product.id}" aria-label="${product.name}${product.badge ? ' · ' + product.badge : ''} 상세 보기">
                  ${productVisual(product)}
                  ${productBadge(product)}
                  ${product.family === 'specials' ? '<span class="product-event-tag" lang="en">EVENT</span>' : ''}
                  ${editionBand(product)}
                  <span class="product-open-icon">${arrow}</span>
                </button>
                <div class="product-meta">
                  <p class="product-series">${product.lastStock ? '재입고 예정 없음' : product.material}</p>
                  <h3><button type="button" data-product="${product.id}">${productTitle(product)}</button></h3>
                  ${product.catalogOnly ? '' : `<p class="product-spec">${product.size}<span aria-hidden="true"> / </span>${product.weight}</p>`}
                  ${product.requestOnly ? renderStockRequest(product) : `<button class="button button-secondary product-buy" type="button" data-product="${product.id}">상품 상세 ${arrow}</button>`}
                </div>
              </article>
            `).join('')
          : `<div class="shop-empty"><h3>등록된 상품이 없습니다.</h3><a class="text-link" href="#shop">전체 상품 보기 ${arrow}</a></div>`;
      }

      if (productCount) productCount.textContent = `${filteredProducts.length}개의 상품`;
    }

    function openProduct(id) {
      const product = getProduct(id);
      if (!product || !productDialog || !productDialogContent) return;

      closeDialog(searchDialog);
      productDialogContent.innerHTML = `
        <div class="product-dialog-image">
          ${productVisual(product)}
          ${productBadge(product)}
          ${editionBand(product)}
        </div>
        <div class="product-dialog-info">
          <h2 id="product-title">${productTitle(product)}</h2>
          <p class="product-material">${product.family === 'goods' ? 'SKYHOUNDZ KOREA' : 'HYPERFLITE'} / ${product.material}</p>
          ${product.description ? `<p class="product-dialog-description">${product.description}</p>` : ''}
          ${product.catalogOnly ? '' : `<dl class="product-dialog-specs">
            <div><dt>지름</dt><dd>${product.size}</dd></div>
            <div><dt>무게</dt><dd>${product.weight}</dd></div>
          </dl>

          <div class="product-colors">
            <div class="product-color-row" role="group" aria-label="색상">
              <strong>색상</strong>${window.renderDiscSwatches(product.colors)}
            </div>
            ${product.limitedColors ? `<div class="product-color-row" role="group" aria-label="한정 색상">
              <strong>한정 색상</strong>${window.renderDiscSwatches(product.limitedColors)}
            </div>` : ''}
            <p>${product.lastStock ? 'Glow(야광)는 현재 재고가 소진되면 판매를 종료합니다. 재입고 예정은 없습니다.' : '국내 판매 색상은 입고 시 안내합니다.'}</p>
          </div>

          ${product.requestOnly ? renderStockRequest(product) : `<form class="product-options" id="product-options-form" data-product-id="${product.id}">
            <label for="product-quantity">수량</label>
            <div class="quantity-control">
              <button type="button" data-quantity-step="-1" aria-label="수량 줄이기">−</button>
              <input id="product-quantity" name="quantity" type="number" inputmode="numeric" min="1" max="99" step="1" value="1" required>
              <button type="button" data-quantity-step="1" aria-label="수량 늘리기">+</button>
            </div>

            <div class="product-purchase-actions"><button class="button button-primary" type="submit">장바구니 담기 ${arrow}</button></div>
            <p class="product-feedback" id="product-feedback" role="status" aria-live="polite"></p>
            <button class="text-link" type="button" data-open-cart hidden id="product-view-cart">장바구니 보기 ${arrow}</button>
          </form>`}
          `}
        </div>
      `;
      productDialog.setAttribute('aria-labelledby', 'product-title');
      openDialog(productDialog);
    }

    function addProductToCart(form) {
      const product = getProduct(form.dataset.productId);
      const input = form.querySelector('[name="quantity"]');
      if (!product || product.requestOnly || product.catalogOnly || !input || !form.reportValidity()) return;
      const quantity = normalizeQuantity(input.value);
      input.value = String(quantity);
      const existing = cart.find((item) => item.id === product.id);
      const previousQuantity = existing?.quantity || 0;
      const nextQuantity = Math.min(99, previousQuantity + quantity);
      if (existing) existing.quantity = nextQuantity;
      else cart.push({ id: product.id, quantity: nextQuantity });
      saveCart();
      renderCart();
      const feedback = document.querySelector('#product-feedback');
      const added = nextQuantity - previousQuantity;
      if (feedback) feedback.textContent = added > 0
        ? `${product.name} ${added}개를 장바구니에 담았어요.${nextQuantity === 99 ? ' 한 상품은 최대 99개까지 담을 수 있어요.' : ''}`
        : '이 상품은 이미 99개 담겨 있어요. 한 상품은 최대 99개까지 담을 수 있어요.';
      const viewCart = document.querySelector('#product-view-cart');
      if (viewCart) viewCart.hidden = false;
    }

    function renderCart(focusId, announcement = '') {
      if (!cartContent) return;
      if (!cart.length) {
        cartContent.innerHTML = `
          <div class="cart-empty"><h3>아직 담은 원반이 없어요</h3><p>원반을 살펴보고 관심 있는 제품을 담아 보세요.</p><a class="button button-primary" href="#shop">디스크 살펴보기 ${arrow}</a></div>
          <p class="cart-status" id="cart-status" role="status" aria-live="polite"></p>
        `;
      } else {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartContent.innerHTML = `
          <div class="cart-items">
            ${cart.map((item) => {
              const product = getProduct(item.id);
              return `<article class="cart-item">
                <button class="cart-item-image" type="button" data-product="${product.id}" aria-label="${product.name} 상품 상세"><img src="${product.image}" alt="" width="130" height="130"></button>
                <div class="cart-item-info"><h3>${product.name}</h3><p>${product.size} / ${product.weight}</p><p class="cart-color-note">${product.lastStock ? 'Glow(야광) · 재입고 예정 없음' : '판매 색상 추후 안내'}</p></div>
                <div class="cart-item-controls">
                  <label class="sr-only" for="cart-quantity-${product.id}">${product.name} 수량</label>
                  <div class="quantity-control">
                    <button type="button" data-cart-step="${product.id}" data-step="-1" aria-label="${product.name} 수량 줄이기" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                    <input id="cart-quantity-${product.id}" data-cart-quantity="${product.id}" type="number" inputmode="numeric" min="1" max="99" step="1" value="${item.quantity}" required>
                    <button type="button" data-cart-step="${product.id}" data-step="1" aria-label="${product.name} 수량 늘리기" ${item.quantity >= 99 ? 'disabled' : ''}>+</button>
                  </div>
                  <button class="text-link cart-remove" type="button" data-remove-cart="${product.id}" aria-label="${product.name} 장바구니에서 삭제">삭제</button>
                </div>
              </article>`;
            }).join('')}
          </div>
          <div class="cart-summary"><p><strong>총 ${count}개</strong></p><div class="cart-actions"><button class="button button-primary" type="button" disabled>구매 불가</button><button class="text-link" type="button" data-clear-cart>장바구니 비우기</button></div></div>
          <p class="cart-status" id="cart-status" role="status" aria-live="polite"></p>
        `;
      }
      if (focusId) document.getElementById(`cart-quantity-${focusId}`)?.focus({ preventScroll: true });
      if (announcement) requestAnimationFrame(() => {
        const status = document.querySelector('#cart-status');
        if (status) status.textContent = announcement;
      });
    }

    function changeCartQuantity(id, value) {
      const item = cart.find((entry) => entry.id === id);
      if (!item) return;
      const quantity = normalizeQuantity(value, item.quantity);
      const corrected = String(quantity) !== String(value).trim();
      item.quantity = quantity;
      saveCart();
      renderCart(id, corrected ? '수량은 1개부터 99개까지의 정수로 입력해 주세요.' : `${getProduct(id).name} 수량을 ${quantity}개로 변경했어요.`);
    }

    function safeUrl(value, allowLocal = false) {
      if (typeof value !== 'string' || !value.trim()) return null;
      try {
        const url = new URL(value, document.baseURI);
        if (url.protocol === 'https:' || url.protocol === 'http:' || (allowLocal && url.protocol === 'file:')) return url.href;
      } catch { /* Invalid optional links are omitted. */ }
      return null;
    }

    function initializeClubRegions() {
      if (!clubRegion) return;
      clubRegion.replaceChildren(new Option('전체 지역', 'all'), ...clubRegions.map((region) => new Option(regionLabel(region), region)));
      updateClubLocalities();
    }

    function updateClubLocalities() {
      if (!clubLocality) return;
      const region = clubRegion.value;
      clubLocality.replaceChildren(new Option('전체 도시', 'all'));
      for (const name of region === 'all' ? clubRegions : [region]) {
        const group = region === 'all' ? document.createElement('optgroup') : clubLocality;
        if (group !== clubLocality) {
          group.label = regionLabel(name);
          clubLocality.append(group);
        }
        group.append(...window.CLUB_CITIES[name].map((city) => new Option(city, city)));
      }
      clubLocality.value = 'all';
    }

    function renderClubs() {
      if (!clubList) return;
      const region = clubRegion?.value || 'all';
      const query = (clubSearch?.value || '').trim().toLocaleLowerCase('ko-KR');
      const matches = clubs.filter((club) => {
        if (region !== 'all' && club.regionGroup !== region) return false;
        if (clubLocality && clubLocality.value !== 'all' && club.city !== clubLocality.value) return false;
        const formerName = club.city === '광주특별시' ? '광주광역시 전남광주통합특별시' : '';
        return [club.name, club.city, formerName, club.regionGroup, club.description].filter(Boolean).join(' ').toLocaleLowerCase('ko-KR').includes(query);
      });
      if (clubCount) clubCount.textContent = `${matches.length}개 클럽`;
      clubList.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement('div');
        empty.className = 'club-empty';
        const title = document.createElement('h3');
        title.textContent = clubs.length ? '검색 조건에 맞는 클럽이 없어요' : '등록된 클럽이 없습니다.';
        const description = document.createElement('p');
        empty.append(title);
        if (clubs.length) {
          description.textContent = '다른 지역이나 검색어로 다시 찾아보세요.';
          empty.append(description);
          const reset = document.createElement('button');
          reset.type = 'button';
          reset.className = 'text-link';
          reset.dataset.resetClubs = '';
          reset.textContent = '전체 클럽 보기';
          empty.append(reset);
        }
        clubList.append(empty);
        return;
      }
      matches.forEach((club) => {
        const card = document.createElement('article');
        card.className = 'club-card';
        const logoBox = document.createElement('div');
        logoBox.className = 'club-logo';
        const showLogoPlaceholder = () => {
          const placeholder = document.createElement('div');
          placeholder.className = 'club-logo-placeholder';
          const team = document.createElement('strong');
          team.textContent = club.name;
          placeholder.append(team);
          logoBox.replaceChildren(placeholder);
        };
        const logoUrl = safeUrl(club.logo, true);
        if (logoUrl) {
          const logo = document.createElement('img');
          logo.src = logoUrl;
          logo.alt = `${club.name} 로고`;
          logo.loading = 'lazy';
          logo.addEventListener('error', showLogoPlaceholder, { once: true });
          logoBox.append(logo);
        } else {
          showLogoPlaceholder();
        }
        card.append(logoBox);
        const imageUrl = safeUrl(club.image, true);
        if (imageUrl) {
          const image = document.createElement('img');
          image.className = 'club-image';
          image.src = imageUrl;
          image.alt = `${club.name} 활동 사진`;
          image.loading = 'lazy';
          card.append(image);
        }
        const body = document.createElement('div');
        body.className = 'club-card-body';
        const name = document.createElement('h3');
        name.textContent = club.name;
        if (club.isSample === true) {
          const badge = document.createElement('span');
          badge.className = 'club-sample-badge';
          badge.textContent = '예시';
          name.append(badge);
        }
        body.append(name);
        if (club.city) {
          const location = document.createElement('p');
          location.className = 'club-region';
          location.textContent = club.city;
          body.append(location);
        }
        if (typeof club.description === 'string' && club.description.trim()) {
          const description = document.createElement('p');
          description.textContent = club.description;
          body.append(description);
        }
        const clubUrl = safeUrl(club.url);
        if (clubUrl) {
          const link = document.createElement('a');
          link.href = clubUrl;
          link.className = 'text-link';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = '클럽 채널 방문';
          link.setAttribute('aria-label', `${club.name} 클럽 채널 방문 (새 창)`);
          link.insertAdjacentHTML('beforeend', arrow);
          body.append(link);
        }
        card.append(body);
        clubList.append(card);
      });
    }

    function renderSearch() {
      if (!searchInput || !searchResults) return;
      const query = searchInput.value.trim().toLocaleLowerCase('ko-KR');
      const matches = products.filter((product) =>
        [product.name, product.editionLabel, product.ko, product.material, product.description, product.size, product.weight, product.keywords]
          .join(' ')
          .toLocaleLowerCase('ko-KR')
          .includes(query)
      );

      searchResults.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement('div');
        empty.className = 'search-empty';
        const message = document.createElement('p');
        message.textContent = `“${searchInput.value.trim()}”에 맞는 상품을 찾지 못했어요.`;
        const reset = document.createElement('button');
        reset.className = 'text-link';
        reset.type = 'button';
        reset.dataset.resetSearch = '';
        reset.textContent = '전체 상품 보기';
        empty.append(message, reset);
        searchResults.append(empty);
        return;
      }

      searchResults.innerHTML = matches.map((product) => `
        <button class="search-result" type="button" data-product="${product.id}">
          ${productVisual(product, 80)}
          <span class="search-result-copy"><strong>${product.name}</strong><span>${product.catalogOnly ? product.material : `${product.material} · ${product.size} / ${product.weight}`}</span></span>
          <span class="search-result-arrow">${arrow}</span>
        </button>
      `).join('');
    }

    function resetSearch() {
      if (!searchInput) return;
      searchInput.value = '';
      renderSearch();
      searchInput.focus();
    }

    function resetMobileSubmenus() {
      mobileNav?.querySelectorAll('.shop-mobile-group[open]').forEach((group) => { group.open = false; });
      mobileNav?.querySelectorAll('[data-mobile-expand]').forEach((button) => {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', button.getAttribute('aria-label').replace('닫기', '열기'));
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
    }

    function setMobileMenu(isOpen) {
      if (!menuToggle || !mobileMenuDialog || (isOpen && !compactNavigation.matches)) return;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
      const label = menuToggle.querySelector('[data-menu-label]');
      if (label) label.textContent = isOpen ? '닫기' : '메뉴';
      menuToggle.querySelector('svg use')?.setAttribute('href', isOpen ? '#close' : '#menu');
      if (isOpen && !mobileMenuDialog.open) {
        closeMegaMenus();
        document.querySelectorAll('dialog[open]').forEach((dialog) => closeDialog(dialog));
        resetMobileSubmenus();
        menuScrollPosition = window.scrollY;
        document.body.style.setProperty('--menu-scroll-top', `-${menuScrollPosition}px`);
        document.body.classList.add('menu-open');
        mobileMenuDialog.showModal();
        mobileMenuDialog.querySelector('.mobile-menu-scroll').scrollTop = 0;
      } else if (!isOpen) {
        if (mobileMenuDialog.open) mobileMenuDialog.close();
        if (document.body.classList.contains('menu-open')) {
          document.body.classList.remove('menu-open');
          document.body.style.removeProperty('--menu-scroll-top');
          window.scrollTo({ top: menuScrollPosition, behavior: 'instant' });
        }
        resetMobileSubmenus();
      }
      updateDialogState();
    }

    function closeMegaMenus(restoreFocus = false) {
      let trigger = null;
      document.querySelectorAll('[data-mega]').forEach((button) => {
        if (button.getAttribute('aria-expanded') === 'true') trigger = button;
        button.setAttribute('aria-expanded', 'false');
      });
      document.querySelectorAll('[data-mega-panel]').forEach((panel) => { panel.hidden = true; });
      if (restoreFocus) trigger?.focus();
    }

    function toggleMegaMenu(button) {
      const wasOpen = button.getAttribute('aria-expanded') === 'true';
      closeMegaMenus();
      if (wasOpen) return;
      const panel = Array.from(document.querySelectorAll('[data-mega-panel]')).find((item) => item.dataset.megaPanel === button.dataset.mega);
      if (!panel) return;
      button.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      panel.querySelector('a[href], button:not([disabled])')?.focus({ preventScroll: true });
    }

    function parseRoute(hash = window.location.hash) {
      let path;
      try { path = decodeURIComponent(hash.replace(/^#/, '')); } catch { path = ''; }
      const [name, ...segments] = path.split('/');
      if (name === 'guide' && segments[0] === 'compare') return { route: 'compare', sub: '' };
      if (path === 'competition/guide') return { route: 'training', sub: 'free', fallbackHash: '#training/free' };
      const route = aliases[name] || name || 'home';
      if (route === 'competition' && segments[0] === 'records') {
        const category = segments[1];
        if (!category && segments.length === 1) return { route, sub: 'records' };
        if (segments.length === 2 && ['world', 'domestic'].includes(category)) return { route, sub: 'records', category };
        return { route, sub: 'records', fallbackHash: '#competition/records' };
      }
      const legacyNotice = route === 'clubs' && segments[0] === 'notices';
      if (route === 'notices' || legacyNotice) {
        const path = (legacyNotice ? segments.slice(1) : segments).join('/');
        const sub = noticeViews.some(view => view.dataset.noticeView === path) ? path : '';
        const canonical = sub ? '#notices/' + sub : '#notices';
        return { route: 'notices', sub, fallbackHash: hash === canonical ? null : canonical };
      }
      if (route === 'clubs' && segments.length) return { route, sub: '', fallbackHash: '#clubs' };
      if (route === 'community' && path !== 'community/gallery') {
        return { route, sub: 'gallery', fallbackHash: '#community/gallery' };
      }
      if (route === 'shop' && segments[0] === 'family') {
        const series = shopMenu.find((item) => item.items.length && item.id === segments[1]);
        if (!series) return { route, sub: '', fallbackHash: '#shop' };
        if (segments.length > 2 && (!series.items.some((item) => item.id === segments[2]) || segments.length > 3)) {
          return { route, sub: `family-${series.id}`, fallbackHash: shopHref(series) };
        }
      }
      return { route: Object.hasOwn(routes, route) ? route : 'home', sub: segments.join('-') };
    }

    function renderRoute(initial = false) {
      const { route, sub, category, fallbackHash } = parseRoute();
      if (fallbackHash) window.history.replaceState(window.history.state, '', fallbackHash);
      if (route === 'brand' || route === 'guide') {
        const destination = document.getElementById(`${route}-design`);
        if (designContent.parentElement !== destination) {
          designHeading.id = destination.getAttribute('aria-labelledby');
          destination.append(designContent);
        }
      }
      if (route === 'shop') renderProducts(sub);
      document.querySelectorAll('[data-page]').forEach((page) => { page.hidden = page.dataset.page !== route; });
      if (route === 'home') document.dispatchEvent(new Event('home:show'));
      let pageHeading;
      if (route === 'competition') {
        const competitionView = ['records', 'photos'].includes(sub) ? sub : 'overview';
        document.querySelectorAll('[data-competition-view]').forEach((view) => {
          view.hidden = view.dataset.competitionView !== competitionView;
        });
        pageHeading = document.querySelector('[data-competition-view]:not([hidden]) h1');
        if (competitionView === 'records') {
          const selectedCategory = category || 'world';
          document.querySelectorAll('[data-record-category]').forEach((panel) => {
            panel.hidden = panel.dataset.recordCategory !== selectedCategory;
          });
          document.querySelectorAll('.record-categories a').forEach((link) => {
            if (link.hash === '#competition/records/' + selectedCategory) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        }
      } else if (route === 'notices') {
        noticeViews.forEach((view) => {
          view.hidden = view.dataset.noticeView !== sub;
          if (!view.hidden) pageHeading = view.querySelector('h1');
        });
      } else if (route === 'clubs') {
        pageHeading = document.getElementById('clubs-title');
      } else if (route === 'community') {
        renderGallery();
        pageHeading = document.getElementById('gallery-title');
      } else if (route === 'shop' && sub === 'custom') {
        pageHeading = document.getElementById('custom-title');
      }
      document.title = pageHeading && sub ? `${pageHeading.textContent} · Hyperflite Korea` : routes[route];
      document.body.dataset.currentPage = route;
      document.querySelectorAll('a[data-route]').forEach((link) => {
        const destination = link.dataset.route.split('/')[0];
        const current = destination === route || (destination === 'guide' && route === 'compare');
        if (current) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      document.querySelectorAll('.section-directory a').forEach((link) => {
        if (route === 'competition' && ['records', 'photos'].includes(sub) && link.hash === '#competition/' + sub) link.setAttribute('aria-current', 'page');
        else if (link.hash === window.location.hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      closeMegaMenus();
      setMobileMenu(false);
      document.querySelectorAll('dialog[open]').forEach((dialog) => closeDialog(dialog));
      requestAnimationFrame(() => {
        const target = category ? document.querySelector('.record-categories') : sub ? document.getElementById(`${route}-${sub}`) : null;
        if (!initial) {
          const sectionHeading = ['competition', 'training', 'guide'].includes(route) && target?.querySelector('h2');
          if (sectionHeading) sectionHeading.tabIndex = -1;
          const categoryLink = category && target?.querySelector('[aria-current]');
          (categoryLink || sectionHeading || pageHeading || document.querySelector('#main'))?.focus({ preventScroll: true });
        }
        if (target && target.closest('[data-page]')?.dataset.page === route) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (!target.closest('[data-mega], [data-mega-panel]')) closeMegaMenus();

      const megaButton = target.closest('[data-mega]');
      if (megaButton) {
        toggleMegaMenu(megaButton);
        return;
      }

      const routeLink = target.closest('a[href^="#"]');
      if (routeLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
        const href = routeLink.getAttribute('href');
        const name = href.slice(1).split('/')[0];
        if (name === 'main') return;
        if (Object.hasOwn(routes, name) || Object.hasOwn(aliases, name) || !name) {
          event.preventDefault();
          if (window.location.hash === href || (!window.location.hash && href === '#home')) renderRoute();
          else window.location.hash = href;
          return;
        }
      }

      const requestButton = target.closest('[data-stock-request]');
      if (requestButton) {
        toggleStockRequest(requestButton.dataset.stockRequest);
        return;
      }

      const productButton = target.closest('[data-product]');
      if (productButton) {
        openProduct(productButton.dataset.product);
        return;
      }

      if (target.closest('[data-open-inquiry]')) {
        openDialog(inquiryDialog);
        return;
      }

      if (target.closest('[data-open-search]')) {
        setMobileMenu(false);
        renderSearch();
        openDialog(searchDialog);
        searchInput?.focus();
        return;
      }

      if (target.closest('[data-open-cart]')) {
        renderCart();
        openDialog(cartDialog);
        return;
      }

      const quantityStep = target.closest('[data-quantity-step]');
      if (quantityStep) {
        const input = document.querySelector('#product-quantity');
        if (input) input.value = String(normalizeQuantity(normalizeQuantity(input.value) + Number(quantityStep.dataset.quantityStep)));
        return;
      }

      const cartStep = target.closest('[data-cart-step]');
      if (cartStep) {
        const item = cart.find((entry) => entry.id === cartStep.dataset.cartStep);
        if (item) changeCartQuantity(item.id, item.quantity + Number(cartStep.dataset.step));
        return;
      }

      const removeCart = target.closest('[data-remove-cart]');
      if (removeCart) {
        const product = getProduct(removeCart.dataset.removeCart);
        cart = cart.filter((item) => item.id !== removeCart.dataset.removeCart);
        saveCart();
        renderCart(null, product ? `${product.name}을 장바구니에서 삭제했어요.` : '상품을 삭제했어요.');
        (cartContent?.querySelector('[data-remove-cart], a') || cartDialog?.querySelector('[data-close-dialog]'))?.focus();
        return;
      }

      if (target.closest('[data-clear-cart]')) {
        cart = [];
        saveCart();
        renderCart(null, '장바구니를 비웠어요.');
        cartContent?.querySelector('a')?.focus();
        return;
      }

      if (target.closest('[data-reset-clubs]')) {
        if (clubRegion) clubRegion.value = 'all';
        updateClubLocalities();
        if (clubSearch) clubSearch.value = '';
        renderClubs();
        clubSearch?.focus();
        return;
      }

      const closeButton = target.closest('[data-close-dialog]');
      if (closeButton) {
        closeDialog(closeButton.closest('dialog'));
        return;
      }

      if (target.closest('[data-reset-search], #search-reset')) resetSearch();
    });

    // Lead with community-only photos, then reuse the home slideshow in order.
    function renderGallery() {
      if (communityGrid.childElementCount) return;
      const photos = [
        ...document.getElementById('community-only-photos').content.querySelectorAll('img'),
        ...document.querySelectorAll('#home-field-gallery .review-photo')
      ];
      photos.forEach((photo) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-haspopup', 'dialog');
        button.style.setProperty('--ratio', photo.getAttribute('width') / photo.getAttribute('height'));
        const image = photo.cloneNode(false);
        image.removeAttribute('class');
        button.append(image);
        communityGrid.append(button);
      });
    }

    if (photoDialog) {
      const preview = photoDialog.querySelector('img');
      const counter = photoDialog.querySelector('output');
      let photoButtons = [];
      let photoIndex = 0;
      function showPhoto(index) {
        photoIndex = (index + photoButtons.length) % photoButtons.length;
        const image = photoButtons[photoIndex].querySelector('img');
        preview.src = image.src;
        preview.alt = image.alt;
        counter.value = `${photoIndex + 1} / ${photoButtons.length}`;
      }
      for (const grid of [document.querySelector('.competition-photo-grid'), communityGrid]) {
        grid.addEventListener('click', (event) => {
          const button = event.target.closest('button');
          if (!button) return;
          photoButtons = Array.from(grid.querySelectorAll('button'));
          photoDialog.setAttribute('aria-label', grid === communityGrid ? '갤러리 사진 크게 보기' : '대회 현장 사진 크게 보기');
          photoDialog.toggleAttribute('data-community', grid === communityGrid);
          showPhoto(photoButtons.indexOf(button));
          openDialog(photoDialog);
        });
      }
      photoDialog.querySelector('[data-photo-prev]').addEventListener('click', () => showPhoto(photoIndex - 1));
      photoDialog.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(photoIndex + 1));
      photoDialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
        if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
      });
    }

    [productDialog, searchDialog, cartDialog, inquiryDialog, photoDialog].forEach((dialog) => {
      if (!dialog) return;
      dialog.addEventListener('close', updateDialogState);
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom;
        if (outside) closeDialog(dialog);
      });
    });

    searchInput?.addEventListener('input', renderSearch);
    searchInput?.closest('form')?.addEventListener('submit', (event) => event.preventDefault());
    clubRegion?.addEventListener('change', () => {
      updateClubLocalities();
      renderClubs();
    });
    clubLocality?.addEventListener('change', renderClubs);
    clubSearch?.addEventListener('input', renderClubs);
    clubSearch?.closest('form')?.addEventListener('submit', (event) => event.preventDefault());

    document.addEventListener('submit', (event) => {
      if (event.target instanceof HTMLFormElement && event.target.id === 'product-options-form') {
        event.preventDefault();
        addProductToCart(event.target);
      }
    });

    document.addEventListener('change', (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) return;
      if (input.id === 'product-quantity') input.value = String(normalizeQuantity(input.value));
      if (input.hasAttribute('data-cart-quantity')) changeCartQuantity(input.dataset.cartQuantity, input.value);
    });

    menuToggle?.addEventListener('click', () => {
      setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenuDialog?.querySelectorAll('[data-close-mobile-menu]').forEach((button) => {
      button.addEventListener('click', () => setMobileMenu(false));
    });
    mobileMenuDialog?.addEventListener('cancel', (event) => {
      event.preventDefault();
      setMobileMenu(false);
    });
    mobileMenuDialog?.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const controls = Array.from(mobileMenuDialog.querySelectorAll('a[href], button:not([disabled])'))
        .filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus({ preventScroll: true });
      }
    });
    mobileMenuDialog?.addEventListener('close', () => {
      if (!mobileMenuDialog.open) setMobileMenu(false);
    });
    let menuBackdropPointerDown = false;
    function isOutsideMobileMenu(event) {
      const bounds = mobileMenuDialog.getBoundingClientRect();
      return event.target === mobileMenuDialog && (
        event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom
      );
    }
    mobileMenuDialog?.addEventListener('pointerdown', (event) => {
      menuBackdropPointerDown = isOutsideMobileMenu(event);
    });
    mobileMenuDialog?.addEventListener('click', (event) => {
      if (menuBackdropPointerDown && isOutsideMobileMenu(event)) setMobileMenu(false);
      menuBackdropPointerDown = false;
    });
    mobileNav?.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const expand = event.target.closest('[data-mobile-expand]');
      if (expand) {
        const wasOpen = expand.getAttribute('aria-expanded') === 'true';
        resetMobileSubmenus();
        if (!wasOpen) {
          expand.setAttribute('aria-expanded', 'true');
          expand.setAttribute('aria-label', expand.getAttribute('aria-label').replace('열기', '닫기'));
          document.getElementById(expand.getAttribute('aria-controls')).hidden = false;
        }
      } else if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        setMobileMenu(false);
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) closeMegaMenus(true);
    });

    document.addEventListener('focusin', (event) => {
      if (event.target instanceof Element && !event.target.closest('[data-mega], [data-mega-panel]')) closeMegaMenus();
    });

    compactNavigation.addEventListener('change', (event) => {
      const activeElement = document.activeElement;
      const focusWillBeHidden = activeElement instanceof Element && (
        mobileMenuDialog?.contains(activeElement) ||
        activeElement.closest('[data-mega-panel]') ||
        (event.matches ? activeElement.closest('.desktop-nav') : activeElement === menuToggle)
      );
      setMobileMenu(false);
      closeMegaMenus();
      if (focusWillBeHidden) {
        const focusTarget = event.matches
          ? menuToggle
          : document.querySelector('.desktop-nav a[aria-current="page"]') || document.querySelector('.site-header .brand');
        focusTarget?.focus({ preventScroll: true });
      }
    });

    window.addEventListener('hashchange', () => {
      if (window.location.hash !== '#main') renderRoute();
    });
    window.addEventListener('storage', (event) => {
      if (event.key === requestStorageKey || event.key === null) {
        stockRequests = readStockRequests();
        updateStockRequestControls();
      }
      if (event.key !== cartStorageKey) return;
      try { cart = sanitizeCart(JSON.parse(event.newValue || '[]')); } catch { cart = []; }
      updateCartCount();
      renderCart();
    });

    renderShopNavigation();
    setMobileMenu(false);
    renderProducts();
    renderSearch();
    renderCart();
    updateCartCount();
    initializeClubRegions();
    renderClubs();
    renderRoute(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
