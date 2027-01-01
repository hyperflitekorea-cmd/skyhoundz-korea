(() => {
'use strict';
const modules = {};
const previewBasket = document.documentElement.hasAttribute('data-preview-cart');
// skin2 is now the representative design. Old shared preview links should
// resolve to the normal storefront without losing product/query/hash state.
if (window.location.hostname === 'hyperflite.co.kr' &&
    /^\/skin-skin2(?:\/|$)/.test(window.location.pathname) &&
    !/^\/skin-skin2\/(?:exec|disp|admin|ind-script)(?:\/|$)/.test(window.location.pathname)) {
  const storefrontPath = window.location.pathname.replace(/^\/skin-skin2(?=\/|$)/, '') || '/';
  window.location.replace(storefrontPath + window.location.search + window.location.hash);
  return;
}

// Presentation helpers: no application state, storage or network access.
modules.escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

modules.button = function ({ label, href, variant = 'primary', classes = [], attributes = {}, iconHtml = '', disabled = false }) {
  const escape = modules.escapeText;
  if (!['primary', 'secondary', 'dark', 'white'].includes(variant)) throw new Error('Unknown button variant');
  if (href !== undefined && !/^(?:\/(?!\/)|#|https:\/\/)/.test(href)) throw new Error('Unsafe button URL');
  if (href !== undefined && disabled) throw new Error('Disabled links must be rendered as buttons');
  if (classes.some(name => !/^[a-zA-Z][\w-]*$/.test(name))) throw new Error('Invalid button class');
  const attrs = Object.entries(attributes).map(([name, value]) => {
    if (!/^(?:aria-[a-z-]+|data-[a-z-]+|id|title)$/.test(name)) throw new Error('Unsupported button attribute');
    return ` ${name}="${escape(value)}"`;
  }).join('');
  const className = ['button', `button-${variant}`, ...classes].join(' ');
  // iconHtml is a trusted SVG slot supplied by the application's icon library.
  const content = `${escape(label)}${iconHtml ? ' ' + iconHtml : ''}`;
  return href === undefined
    ? `<button class="${className}" type="button"${attrs}${disabled ? ' disabled' : ''}>${content}</button>`
    : `<a class="${className}" href="${escape(href)}"${attrs}>${content}</a>`;
};

modules.productCard = function ({ id, name, family = '', material, goods = false, catalogOnly = false, titleHtml, specHtml, priceLabel, visualHtml, iconHtml, actionHtml }) {
  const escape = modules.escapeText;
  // HTML slots come from trusted renderers; catalog/user strings are escaped here.
  return `
    <article class="product-card${goods ? ' product-card--goods' : ''}${catalogOnly || goods ? ' product-card--catalog' : ''}" data-family="${escape(family)}">
      <button class="product-image-button" type="button" data-product="${escape(id)}" aria-label="${escape(name)} 상세 보기">
        ${visualHtml}
        <span class="product-open-icon">${iconHtml}</span>
      </button>
      <div class="product-meta">
        <p class="product-series">${escape(material)}</p>
        <h3><button type="button" data-product="${escape(id)}">${titleHtml || escape(name)}</button></h3>
        ${specHtml ? `<p class="product-spec">${specHtml}</p>` : ''}
        ${priceLabel ? `<p class="product-price">${escape(priceLabel)}</p>` : ''}
        ${actionHtml}
      </div>
    </article>`;
};

modules.components = function () {
  return Object.freeze({
    button: modules.button,
    productCard: modules.productCard,
    escapeText: modules.escapeText,
  });
};

// Copy overrides for established product IDs; do not change IDs used by saved carts.
modules.catalogOverrides = [
  {
    "id": "cs",
    "name": "Competition Standard",
    "ko": "컴피티션 스탠더드",
    "material": "탄탄한 기본형 · K-10",
    "size": "22.23 cm",
    "weight": "110 g",
    "description": "탄탄한 소재의 기본형 원반입니다. 던지고 받는 놀이와 디스크 훈련에 사용할 수 있어요. 반려견과 함께하는 놀이·훈련용 원반이며, 씹는 장난감은 아닙니다.",
    "image": "assets/product-cs.png",
    "category": "standard",
    "family": "k-10",
    "formulation": "competition-standard",
    "keywords": "기본 기본형 표준 스탠다드 탄탄함 단단함 입문 연습 cs k-10",
    "source": "https://hyperflite.com/discs-overview/"
  },
  {
    "id": "hyperflex",
    "name": "HyperFlex",
    "ko": "하이퍼플렉스",
    "material": "유연한 소재 · K-10",
    "size": "22.23 cm",
    "weight": "150 g",
    "description": "잘 휘어지는 유연한 소재의 원반입니다. 탄탄한 원반과 다른 촉감을 원하는 반려견에게 고려할 수 있어요. 반려견과 함께하는 놀이·훈련용 원반이며, 씹는 장난감은 아닙니다.",
    "image": "assets/product-hyperflex.png",
    "category": "flexible",
    "family": "k-10",
    "formulation": "hyperflex",
    "keywords": "유연함 유연한 원반 유연한 소재 부드러움 부드러운 원반 잘 휘는 원반 하이퍼 플렉스",
    "source": "https://hyperflite.com/discs-overview/"
  },
  {
    "id": "jawz",
    "name": "Jawz",
    "ko": "조즈",
    "material": "관통 저항 소재 · K-10",
    "size": "22.23 cm",
    "weight": "150 g",
    "description": "치아에 의한 관통에 저항하도록 설계된 소재와 중간 정도의 유연성을 갖춘 원반입니다. 손상되지 않는 제품은 아니므로 사용 중 상태를 확인해 주세요. 놀이·훈련용 원반이며, 씹는 장난감은 아닙니다.",
    "image": "assets/product-jawz.webp",
    "category": "tough",
    "family": "k-10",
    "formulation": "jawz",
    "keywords": "내구성 튼튼함 튼튼한 원반 관통 저항 조스 죠스 죠즈",
    "source": "https://hyperflite.com/discs-overview/"
  },
  {
    "id": "pup",
    "name": "Pup Competition Standard",
    "ko": "펍 컴피티션 스탠더드",
    "material": "작고 가벼운 기본형 · Pup",
    "size": "17.8 cm",
    "weight": "70 g",
    "description": "지름 17.8 cm, 무게 70 g의 작은 기본형 원반입니다. 반려견의 체격과 입 크기에 맞춰 선택해 주세요. 반려견과 함께하는 놀이·훈련용 원반이며, 씹는 장난감은 아닙니다.",
    "image": "assets/product-pup.png",
    "category": "small",
    "family": "pup",
    "formulation": "competition-standard",
    "keywords": "작은 원반 작은 사이즈 작은 크기 작음 가벼움 가벼운 원반 소형 소형견 펍",
    "source": "https://hyperflite.com/discs-overview/"
  }
];

modules.config = function () {
  const routes = {
    home: 'Hyperflite Korea | 하이퍼플라이트 코리아 반려견 원반 프리스비 독디스크',
    brand: '브랜드 소개 · Hyperflite Korea',
    shop: '디스크 쇼핑 · Hyperflite Korea',
    guide: '원반 가이드 · Hyperflite Korea',
    compare: '제품 비교 · 원반 가이드 · Hyperflite Korea',
    competition: '대회 · Hyperflite Korea',
    training: '훈련 가이드 · Hyperflite Korea',
    community: '갤러리 · Hyperflite Korea',
    clubs: '국내 클럽 · Hyperflite Korea',
    notices: '공지사항/이벤트 · Hyperflite Korea',
  };
  const aliases = { discs: 'shop', story: 'brand', learn: 'training' };
  return { routes, aliases, stockRequestProductIds: Object.keys(window.CAFE24_PRODUCT_NO_REGISTERED || {}) };
};

modules.ui = function () {
const arrow = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

return { arrow };
};

// Cafe24 owns availability, the real basket and checkout. No preview cart writes.
modules.commerce = function () {
  function productUrl(number) {
    return `https://hyperflite.co.kr/product/detail.html?product_no=${number}`;
  }
  function supportsSelection(product) {
    return product?.id === 'cs' && product.cafe24No === 17 && window.CAFE24_PRODUCT_NO.cs === 17;
  }
  function purchaseUrl(product, variantCode, rawQuantity) {
    if (!supportsSelection(product)) throw new Error('아직 판매 준비 중인 상품입니다.');
    const variant = product.colors?.find(color => color.variantCode === variantCode);
    if (!variant) throw new Error('색상을 선택해 주세요.');
    const quantity = Number(rawQuantity);
    if (!String(rawQuantity).trim() || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new Error('수량은 1~99개 사이의 정수로 입력해 주세요.');
    return `${productUrl(17)}&sh_variant=${encodeURIComponent(variant.variantCode)}&sh_quantity=${quantity}`;
  }
  return { productNumber(id) { return window.CAFE24_PRODUCT_NO[id]; }, productUrl, supportsSelection, purchaseUrl };
};

// Both surfaces consume a confirmed, shipping-eligible KRW subtotal, never a catalog price.
modules.shippingPolicy = Object.freeze({ threshold: 50000, baseFee: 3000 });

modules.shippingProgress = function (snapshot) {
  const { threshold, baseFee } = modules.shippingPolicy;
  const { amount, coupon, basketAmount = amount } = snapshot || {};
  if (!Number.isSafeInteger(amount) || amount <= 0 ||
      !Number.isSafeInteger(basketAmount) || basketAmount < amount || typeof coupon !== 'boolean') return null;
  const remaining = Math.max(0, threshold - amount);
  const free = coupon || !remaining;
  return {
    amount, basketAmount, threshold, baseFee, free, coupon, remaining,
    percent: Math.min(100, amount * 100 / threshold),
    // Don't attribute free delivery to spending when the reason is unknown.
    savings: !coupon && !remaining && snapshot.confirmed !== false,
  };
};

modules.shippingUI = function () {
  const won = n => n.toLocaleString('ko-KR') + '원';
  let toast, inline, frame;
  let previous = 0;
  function panel(floating) {
    const node = document.createElement('aside');
    node.className = 'hf-delivery ' + (floating ? 'hf-delivery--toast' : 'hf-delivery--inline');
    node.setAttribute('aria-label', floating ? '장바구니 알림' : '선택 상품 배송 안내');
    node.innerHTML = `
      <div class="hf-delivery__head">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 16H2V5h12v11H8m6-8h4l4 5v3h-1m-5 0h-2M2 9h5m-5 3h3"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="18.5" cy="17" r="2.5"/>
        </svg>
        <span>${floating ? '장바구니에 담았어요!' : '선택 상품 배송 안내'}</span>
        ${floating ? '<a class="hf-delivery__link">장바구니 보기</a><button type="button" class="hf-delivery__close" aria-label="배송 알림 닫기"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4l12 12M16 4 4 16"/></svg></button>' : ''}
      </div>
      <div class="hf-delivery__message" role="status" aria-atomic="true"></div>
      <div class="hf-delivery__track" role="progressbar" aria-label="기본 배송비 무료 기준 달성률" aria-valuemin="0" aria-valuemax="100"><span></span></div>
      <div class="hf-delivery__numbers"><span></span><strong></strong></div>
      <p class="hf-delivery__note">제주·도서산간 추가 배송비 별도</p>`;
    if (floating) {
      node.querySelector('button').addEventListener('click', dismiss);
      node.addEventListener('transitionend', e => {
        if (e.target === node && !node.classList.contains('is-visible')) node.hidden = true;
      });
    }
    return node;
  }

  function paint(node, state) {
    const { amount, basketAmount, threshold, baseFee, remaining, percent, free, coupon, savings } = state;
    const message = node.querySelector('[role="status"]');
    const value = document.createElement('strong');
    node.classList.toggle('is-free', free);
    if (coupon) {
      value.textContent = '무료배송 쿠폰';
      message.replaceChildren(value, '을 적용했어요');
    } else if (savings) {
      value.textContent = won(baseFee);
      message.replaceChildren('기본 배송비 ', value, '을 아꼈어요!');
    } else if (free) {
      value.textContent = '기본 배송비 무료';
      message.replaceChildren(value, ' 혜택이 적용돼요');
    } else {
      value.textContent = won(remaining);
      message.replaceChildren(value, ' 더 담으면 기본 배송비 무료!');
    }
    const rail = node.querySelector('[role="progressbar"]');
    const numbers = node.querySelector('.hf-delivery__numbers');
    // A coupon waives the fee independently, without claiming the spend target was met.
    rail.hidden = free && remaining > 0;
    rail.setAttribute('aria-valuenow', String(percent));
    rail.setAttribute('aria-valuetext', won(amount) + ' / ' + won(threshold));
    rail.firstElementChild.style.width = percent + '%';
    const partial = basketAmount !== amount;
    node.querySelector('.hf-delivery__note').textContent =
      (partial ? '전체 ' + won(basketAmount) + ' · ' : '') + '제주·도서산간 추가 배송비 별도';
    numbers.firstElementChild.textContent = (partial ? '선택 ' : '') + won(amount) + (free ? ' · 기본 배송비 무료' : ' / ' + won(threshold));
    numbers.lastElementChild.textContent = rail.hidden ? '' : Math.floor(percent) + '%';
  }

  function position() {
    let bottom = 0;
    const left = Math.max(0, innerWidth - toast.offsetWidth - 48);
    const candidates = document.querySelectorAll(
      '[data-hf-bottom-fixed], .xans-product-action, .xans-order-totalorder, .ec-base-button.gFixed, ' +
      '#orderFixArea, #fixedActionButton, #channel-talk-channel-button, #ch-plugin, .floating-chat, iframe[title*="채팅"], [data-cafe24-native-basket], [data-hf-buy-action]'
    );
    for (const element of candidates) {
      const css = getComputedStyle(element);
      // Ordinary buttons move with the document. Reserve space only for fixed controls.
      if (css.position !== 'fixed' || css.visibility === 'hidden' || css.display === 'none') continue;
      const rect = element.getBoundingClientRect();
      if (!rect.height || rect.right < left || rect.top >= innerHeight || rect.top < innerHeight * .5) continue;
      bottom = Math.max(bottom, innerHeight - rect.top);
    }
    toast.style.setProperty('--hf-bottom', bottom + 'px');
  }

  function dismiss() {
    cancelAnimationFrame(frame);
    if (!toast) return;
    toast.classList.remove('is-visible');
    toast.inert = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) toast.hidden = true;
    window.removeEventListener('resize', position);
  }

  function canShow() {
    return !document.querySelector('dialog[open]') &&
      !document.querySelector('.home-notices:not([hidden])')?.getClientRects().length;
  }

  function show(snapshot, basketUrl) {
    const state = modules.shippingProgress(snapshot);
    if (!state || !canShow()) return;
    if (!toast) {
      toast = panel(true);
      document.body.append(toast);
    }

    cancelAnimationFrame(frame);
    toast.querySelector('a').href = basketUrl;
    toast.querySelector('[role="progressbar"] span').style.width = previous + '%';
    toast.hidden = false;
    toast.inert = false;
    window.addEventListener('resize', position);
    frame = requestAnimationFrame(() => {
      paint(toast, state);
      position();
      previous = state.percent;
      toast.classList.add('is-visible');
    });
  }

  function renderBasket(root, snapshot) {
    const state = modules.shippingProgress(snapshot);
    if (!state || !root) {
      inline?.remove();
      inline = null;
      return;
    }
    if (!inline) inline = panel(false);
    if (inline.parentNode !== root) root.prepend(inline);
    paint(inline, state);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && canShow()) dismiss();
  });
  window.addEventListener('pagehide', dismiss);
  function refreshToast(snapshot) {
    if (!toast?.classList.contains('is-visible')) return;
    const state = modules.shippingProgress(snapshot);
    if (!state) return dismiss();
    paint(toast, state);
    previous = state.percent;
  }
  return { show, dismiss, renderBasket, refreshToast, canShow };
};

// A native add click only starts observation. Cafe24 owns validation, the
// actual write and the success layer (Product_BasketAdd in add_basket.html).
modules.basketConfirmation = function ({ read, show, dismiss, canShow = () => true }) {
  let cancel;
  // A confirmed add invalidates the pinned amount, even if a later click
  // supersedes its read. Keep it visible only while awaiting a replacement.
  let awaitingTotal = false;

  function keepNative() {
    cancel?.();
    if (awaitingTotal) dismiss();
    awaitingTotal = false;
  }

  function visibleLayer() {
    const layer = document.querySelector('#confirmLayer .xans-product-basketadd');
    if (layer?.getClientRects().length && getComputedStyle(layer).visibility === 'visible') return layer;
  }

  function simpleConfirmation(layer) {
    const resume = layer.querySelector('[complete="complete"]')?.closest('a[href="#none"], button[type="button"]');
    const basket = layer.querySelector('a[href*="/order/basket.html"]');
    if (!resume || !basket || layer.querySelector('form, input, select, table')) return;
    // Never replace the checkout-enabled or otherwise customised version.
    for (const control of layer.querySelectorAll('a, button')) {
      if (control !== resume && control !== basket && !control.closest('.close, .btnClose')) return;
    }
    let url;
    try { url = new URL(basket.href, window.location.href); } catch { return; }
    if (url.origin !== window.location.origin || !/^\/(?:skin-[\w-]+\/)?order\/basket\.html$/.test(url.pathname)) return;
    for (const [key, value] of url.searchParams) {
      if (key !== 'delvtype' || value !== 'A') return;
    }
    return { resume, path: url.pathname + url.search };
  }

  function watch(event) {
    if (!event.target.closest?.('[data-cafe24-native-basket]')) return;
    // Keep the last confirmed total in place until a fresh read can replace it.
    cancel?.();
    const previous = visibleLayer()?.querySelector('[complete="complete"]');
    const observer = new MutationObserver(confirm);
    let timeout = setTimeout(keepNative, 10000);
    let restore;
    function stop() {
      clearTimeout(timeout);
      observer.disconnect();
      restore?.();
      cancel = null;
    }
    cancel = stop;

    async function confirm() {
      if (cancel !== stop) return;
      const layer = visibleLayer();
      if (!layer || (previous && layer.contains(previous))) return;
      awaitingTotal = true;
      const match = simpleConfirmation(layer);
      if (!match || !canShow()) return keepNative();
      observer.disconnect();
      clearTimeout(timeout);
      // Avoid flashing the native popup. Restore immediately on failure or
      // slow reads, without removing the platform's handlers or changing focus.
      const container = layer.closest('#confirmLayer');
      const visibility = container.style.visibility;
      container.style.visibility = 'hidden';
      restore = () => { container.style.visibility = visibility; };
      timeout = setTimeout(keepNative, 2000);
      let snapshot;
      try { snapshot = await read(match.path); } catch { /* retain the native confirmation */ }
      if (cancel !== stop) return;
      stop();
      if (!Number.isSafeInteger(snapshot?.amount) || snapshot.amount <= 0 || typeof snapshot.coupon !== 'boolean') return keepNative();
      const current = visibleLayer() === layer && simpleConfirmation(layer);
      if (!canShow() || !current || current.resume !== match.resume || current.path !== match.path) return keepNative();
      match.resume.addEventListener('click', e => e.preventDefault(), { once: true });
      match.resume.click();
      if (visibleLayer() || !canShow()) return keepNative();
      awaitingTotal = false;
      show(snapshot, match.path);
    }

    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'],
    });
  }

  document.addEventListener('click', watch, true);
  document.addEventListener('hf:basket-invalidated', () => { cancel?.(); awaitingTotal = false; dismiss(); });
  window.addEventListener('hashchange', keepNative);
  window.addEventListener('pagehide', keepNative);
};

// Read only. The store owns add/quantity requests, eligibility, discounts and checkout.
modules.cafeBasket = function () {
  function krw(value) {
    const text = value?.trim().replace(/^₩\s*|\s*원$/g, '');
    if (!text || !/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.00)?$/.test(text)) return null;
    const number = Number(text.replace(/,/g, ''));
    return Number.isSafeInteger(number) ? number : null;
  }

  function snapshot(root, live = true) {
    if (!root) return null;
    // Optional skin hooks on a server-refreshed summary, not prices from the catalog.
    const marked = root.querySelector('[data-hf-basket-amount]');
    if (marked) {
      const basketAmount = krw(marked.dataset.hfBasketAmount);
      const amount = krw(marked.dataset.hfSelectedAmount);
      const coupon = marked.dataset.hfShippingCoupon;
      if (!amount || !basketAmount || amount > basketAmount || !['yes', 'no'].includes(coupon)) return null;
      return { amount, basketAmount, coupon: coupon === 'yes' };
    }

    // Standard Korean Order_TotalSummary. Accept one unambiguous domestic group only.
    // A static all-items summary cannot describe a partial selection.
    const groups = root.querySelectorAll('.xans-order-totalsummary:not(.displaynone)');
    const otherGroups = '.xans-order-suppnormal, .xans-order-normindividual, .xans-order-instnormal, .xans-order-instindividual, .xans-order-oversea';
    if (groups.length !== 1 || root.querySelector(otherGroups)) return null;
    // Bare HTML checkboxes aren't initialised until Cafe24 runs. In an unmarked
    // response use the full server total; in a live cart never assume a partial sum.
    if (live && root.querySelector('tbody input[type="checkbox"]:not(:checked), .ec-base-prdInfo input[type="checkbox"]:not(:checked)')) return null;
    const summary = groups[0];
    const readValue = selector => krw(summary.querySelector(selector)?.textContent);
    const amount = readValue('td.price .box > strong:first-of-type');
    const fee = readValue('td.option .box > strong:nth-of-type(2)');
    const total = readValue('td.total .box > strong:nth-of-type(2)');
    if (!amount || fee === null || total !== amount + fee) return null;
    const { threshold, baseFee } = modules.shippingPolicy;
    if (fee !== (amount >= threshold ? 0 : baseFee)) return null;
    // The standard summary doesn't identify a coupon. Avoid claiming cash savings.
    return { amount, coupon: false, confirmed: false };
  }

  async function read(path) {
    const response = await fetch(path, { credentials: 'same-origin', mode: 'same-origin',
      cache: 'no-store', redirect: 'error', headers: { Accept: 'text/html' } });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return null;
    const page = document.createElement('template');
    page.innerHTML = await response.text();
    return snapshot(page.content.querySelector('.xans-order-basketpackage'), false);
  }

  function observe(render) {
    const host = document.querySelector('#main') || document.body;
    let lastRoot, lastKey;
    function refresh() {
      const root = host.querySelector('.xans-order-basketpackage');
      const state = snapshot(root);
      const key = JSON.stringify(state);
      if (root === lastRoot && key === lastKey && (!state || root.querySelector('.hf-delivery--inline'))) return;
      lastRoot = root;
      lastKey = key;
      render(root, state);
    }
    const observer = new MutationObserver(refresh);
    observer.observe(host, { childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ['checked', 'class', 'data-hf-selected-amount', 'data-hf-shipping-coupon', 'data-hf-basket-amount'] });
    host.addEventListener('change', refresh);
    window.addEventListener('pageshow', refresh);
    refresh();
  }
  return { read, snapshot, observe };
};

function initializeShipping() {
  if (previewBasket) return;
  const cart = modules.cafeBasket();
  const ui = modules.shippingUI();
  if (/^\/(?:skin-[\w-]+\/)?order\/basket\.html$/.test(window.location.pathname)) {
    cart.observe(ui.renderBasket);
  } else {
    modules.basketConfirmation({ read: cart.read, show: ui.show, dismiss: ui.dismiss, canShow: ui.canShow });
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeShipping, { once: true });
else initializeShipping();

modules.catalog = function (app) {
  const stockRequestProductIds = new Set(app.config.stockRequestProductIds);
  const formulationDescriptions = {
    'competition-standard': '부드럽게 무는 반려견을 위한 탄탄한 기본 경기용 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    frostbite: '추운 날씨의 플레이를 위해 개발한 부드러운 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    hyperflex: '잘 휘어지는 유연한 소재로, 관통 저항성과 부드러운 촉감을 함께 고려한 원반입니다. 물에는 뜨지 않습니다.',
    jawz: '강하게 무는 반려견을 고려한 관통 저항 소재입니다. 중간 정도의 단단함을 지니며, 물에는 뜨지 않습니다.',
    sofflite: '부드럽게 무는 반려견에게 적합한 말랑한 소재입니다. 물에 뜨며, 치아에 의한 관통 저항성은 없습니다.',
    'x-comp': '장거리 던지기를 위한 단단한 관통 저항 소재입니다. 물에는 뜨지 않습니다.',
  };

  const existingProducts = modules.catalogOverrides;

  // Different products can share one material guide.
  const entries = window.SHOP_CATALOG.flatMap((series) => series.items.map((item) => {
    const existing = existingProducts.find((product) => product.family === series.id && product.formulation === item.id);
    const spec = window.DISC_OVERVIEW_SPECS.find((row) => row.family === series.id && row.material === item.label);
    const key = `${series.id}-${item.id}`;
    const id = existing?.id || key;
    const palette = spec.colors && typeof spec.colors === 'object' ? spec.colors : {};
    const discColors = item.color ? { [item.color]: palette[item.color] } : { ...palette };
    if (item.excludeColor) delete discColors[item.excludeColor];
    if (id === 'pup-jawz') delete discColors['Glow(야광)'];
    const colorImages = window.SHOP_COLOR_IMAGES[key] || {};
    const badge = item.lastStock ? 'Last Stock' : key === 'k-10-frostbite' ? '겨울 추천' : '';
    const materialId = item.materialId || item.id;
    const size = spec.diameter.split(' / ')[1];
    const disc = {
      ...existing,
      id,
      name: item.name,
      ko: spec.materialKo,
      material: item.label,
      seriesName: series.name,
      size,
      weight: spec.weight,
      // Manufacturer references are not selectable Cafe24 variants.
      discColors,
      colorImages,
      hiddenInShop: item.hiddenInShop,
      badge,
      lastStock: item.lastStock,
      limitedColors: item.color ? undefined : spec.limitedColors,
      description: [
        formulationDescriptions[materialId] || existing?.description || `${series.label} 시리즈의 ${item.label} 원반입니다. 지름은 약 ${size}, 무게는 약 ${spec.weight}입니다. 사진은 대표 색상이며 국내 판매 색상과 입고 일정은 추후 안내합니다.`,
        ['z-disc', 'z-pup'].includes(series.id) && '윗면에는 동심원 모양의 그립이 있고 아랫면에는 손가락이 닿는 부분에 미끄럼을 줄이는 질감이 있습니다.',
        '던지고 받는 놀이와 훈련용으로 사용하고, 씹는 장난감으로 주지 마세요.',
        ['jawz', 'hyperflex', 'x-comp'].includes(materialId) && '관통 저항성이 있는 소재도 손상될 수 있으니 사용 전 원반 상태를 확인하세요.',
      ].filter(Boolean).join(' '),
      image: window.SHOP_IMAGES[key],
      family: series.id,
      formulation: item.id,
      keywords: [existing?.keywords, series.label, spec.materialKo, badge, item.color,
        item.lastStock && 'K-10 Glow K-10 CS Glow K10 CS Glow 글로우 야광 재입고 예정 없음', key === 'k-10-frostbite' && 'K-10 Frost Bite'].filter(Boolean).join(' '),
      source: item.source,
    };
    if (item.catalogOnly) return { ...disc, catalogOnly: true };
    const colors = (window.CAFE24_REGISTERED_COLORS[id] || [])
      .map(option => ({ ...option, label: window.discColorName(option.label) }));
    if (materialId === 'jawz') {
      const order = Object.keys(discColors).map(window.discColorName);
      colors.sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
    }
    return {
      ...disc,
      salesPaused: window.CAFE24_DISC_SALES_PAUSED === true,
      price: window.CAFE24_RETAIL_PRICES?.[id] ?? null,
      colors,
      requestOnly: false,
      cafe24No: window.CAFE24_DISC_SALES_PAUSED ? undefined : app.commerce.productNumber(id),
    };
  })).concat(window.GOODS_PRODUCTS || [], previewBasket ? [] : window.SHOP_TEST_PRODUCTS || []).map(product => product.catalogOnly ? product : ({ ...product, requestEligible: stockRequestProductIds.has(product.id), requestOnly: false, stockStatus: 'unknown' }));
  const products = entries.filter(product => !product.catalogOnly);
  const comparisonProducts = existingProducts.map((original) => products.find((product) => product.id === original.id));
  window.PRODUCTS = products;

  // Keep previews out of real purchases, restock requests and comparisons.
  // Keep the original product objects so availability changes still reach the cards.
  const previews = (window.SHOP_PREVIEWS || []).filter(item => !getProduct(item.id));
  const visibleFamilies = new Set(window.SHOP_MENU.map(series => series.id));
  const listings = [...previews.filter(item => item.isEvent),
    ...entries.filter(item => !item.hiddenInShop && (!item.formulation || visibleFamilies.has(item.family)))];
  const lastGood = listings.findIndex(item => item.id === 'goods-keyring');
  listings.splice(lastGood < 0 ? listings.length : lastGood, 0, ...previews.filter(item => item.isGoods));

  function getProduct(id) {
    return products.find((product) => product.id === id);
  }
  function getListing(id) {
    return listings.find((product) => product.id === id) || getProduct(id);
  }
  function productVisual(product, size = 600, color) {
    if (product.isTest) return '<span class="product-photo-placeholder">TEST ONLY<br>실제 배송 없음</span>';
    const escape = app.components.escapeText;
    const alt = product.isGoods || product.catalogOnly ? product.name : `Hyperflite ${product.name}`;
    const image = product.colorImages?.[color] || product.image;
    return image
      ? `<img src="${escape(image)}" alt="${escape(alt)}" loading="lazy" width="${size}" height="${size}">`
      : `<span class="product-photo-placeholder" aria-hidden="true">${escape(product.material)}</span>`;
  }

  return { getProduct, getListing, productVisual, products, listings, comparisonProducts, stockRequestProductIds };
};

// Read only the Cafe24-rendered page. Never copy its HTML/scripts into our DOM.
// Login, current eligibility, options, duplicates and saving remain with Cafe24.
modules.restock = function (app) {
  function detailUrl(number) {
    return `https://hyperflite.co.kr/product/detail.html?product_no=${Number(number)}`;
  }
  function statusFromDocument(doc, number) {
    if (doc.querySelector('meta[property="product:productId"]')?.getAttribute('content') !== String(number)) return 'unknown';
    const visibility = doc.querySelector('[data-native-restock-visibility]');
    const action = doc.querySelector('[data-native-restock-action]');
    if (!visibility || !action || /\{\$/.test(visibility.className)) return 'unknown';
    if (visibility.closest('.displaynone, [hidden]')) return 'unavailable';
    return action.getAttribute('onclick')?.includes('sms_restock') ? 'out_of_stock' : 'unknown';
  }
  async function availability(number) {
    if (!Number.isSafeInteger(number) || number < 1) return 'unknown';
    // Server-rendered inventory is only available on the store's own origin.
    if (window.location.origin !== 'https://hyperflite.co.kr') return 'unknown';
    try {
      const response = await fetch(detailUrl(number), { credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok || new URL(response.url, window.location.href).origin !== window.location.origin) return 'unknown';
      return statusFromDocument(new DOMParser().parseFromString(await response.text(), 'text/html'), number);
    } catch { return 'unknown'; }
  }
  return { availability, detailUrl, statusFromDocument };
};

modules.requests = function (app) {
  const { products } = app.catalog;
  let refreshing;
  function renderStockRequest(product) {
    if (!product.requestEligible || product.stockStatus !== 'out_of_stock') return '';
    const number = window.CAFE24_PRODUCT_NO_REGISTERED[product.id];
    return `<div class="stock-request">
      ${app.components.button({
        variant: 'secondary', classes: ['stock-request-button'], label: '입고해주세요',
        href: app.restock.detailUrl(number) + '#native-restock',
        attributes: { 'data-stock-request': product.id, 'aria-label': product.name + ' 입고해주세요' },
      })}
      <p class="stock-request-note">상품 페이지에서 회원 로그인 후 재입고 알림을 신청해 주세요.</p>
    </div>`;
  }
  function refreshAvailability() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const queue = products.filter(product => product.requestEligible);
      // Bound page requests; each authoritative page is fetched once per refresh.
      await Promise.all(Array.from({ length: Math.min(4, queue.length) }, async () => {
        for (let product; (product = queue.shift());) {
          product.stockStatus = await app.restock.availability(window.CAFE24_PRODUCT_NO_REGISTERED[product.id]);
          product.requestOnly = product.stockStatus === 'out_of_stock';
        }
      }));
      app.shop.refreshAvailability();
    })().finally(() => { refreshing = null; });
    return refreshing;
  }
  function initialize() { return refreshAvailability(); }
  return { initialize, refreshAvailability, renderStockRequest };
};

// Personal Pages preview only. Never submit a test cart to the store.
const previewPrices = {
  cs: 12000, jawz: 43000, hyperflex: 43000, 'k-10-sofflite': 18000,
  'k-10-frostbite': 18000, 'k-10-jawz-glow': 45000,
};
const chargedJawzPhoto = 'assets/shop/colors/k-10-jawz-glow-charged.png';
const winterOptions = [
  { variantCode: 'basic', label: '기본 구성 · 원반 4장', price: 72800 },
  { variantCode: 'with-jawz', label: 'Jawz 추가 · 원반 5장', price: 109800 },
];
const won = amount => amount.toLocaleString('ko-KR') + '원';

function previewOptions(product) {
  if (!previewBasket || !product || product.requestOnly) return null;
  if (product.id === 'event-winter-package') return winterOptions;
  if (!product.formulation || product.catalogOnly || product.isGoods || product.isTest) return null;
  return product.colors?.length ? product.colors : [{ variantCode: 'default', label: '' }];
}

function previewPriceLabel(product) {
  const winter = product.id === 'event-winter-package';
  const price = winter ? winterOptions[0].price : previewPrices[product.id];
  return price ? '테스트가 ' + won(price) + (winter ? '부터' : '') : '테스트 단가 입력';
}

modules.cart = function (app) {
  const { getListing } = app.catalog;
  const escape = app.components.escapeText;
  const key = 'skyhoundz-korea-preview-cart-v2';
  const content = document.querySelector('#cart-content');
  const shipping = previewBasket ? modules.shippingUI() : null;
  let storageAvailable = true;
  let items = [];
  let coupon = false;

  function normalizeQuantity(value, fallback = 1) {
    if (!String(value).trim() || !Number.isFinite(Number(value))) return fallback;
    return Math.max(1, Math.min(99, Math.trunc(Number(value))));
  }

  // Only retain options still in the catalogue. Known prices always win over stored data.
  function lineFor({ id, variant, price, quantity, selected }) {
    // Older demo carts used the Glow option of regular Jawz.
    if ((id === 'jawz' || id === 'k-10-jawz-glow') && variant === 'P000000U000D') {
      id = 'k-10-jawz-glow';
      variant = window.CAFE24_REGISTERED_COLORS[id][0].variantCode;
    }
    const product = getListing(id);
    const option = previewOptions(product)?.find(choice => choice.variantCode === variant);
    if (!option || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    const unit = option.price ?? previewPrices[product.id] ?? price;
    if (!Number.isSafeInteger(unit) || unit < 1 || unit > 99999999) return;
    return { id, variant, price: unit, quantity, selected: selected !== false };
  }
  const lineId = item => [item.id, item.variant, item.price].join('-');

  function restore() {
    if (!previewBasket) return;
    let data;
    try { data = JSON.parse(localStorage.getItem(key) || 'null'); }
    catch { storageAvailable = false; }
    const valid = new Map();
    for (const row of Array.isArray(data?.items) ? data.items : []) {
      const item = row && lineFor(row);
      if (item) valid.set(lineId(item), item);
    }
    items = [...valid.values()];
    coupon = items.length > 0 && data?.coupon === true;
  }
  restore();

  function snapshot() {
    let amount = 0, basketAmount = 0;
    for (const item of items) {
      const subtotal = item.price * item.quantity;
      basketAmount += subtotal;
      if (item.selected) amount += subtotal;
    }
    return { amount, basketAmount, coupon };
  }

  function save() {
    if (!items.length) coupon = false;
    try {
      localStorage.setItem(key, JSON.stringify({ items, coupon }));
      storageAvailable = true;
    } catch { storageAvailable = false; }
    renderCart();
  }
  function sync(event) {
    if (!previewBasket || (event.key !== key && event.key !== null)) return;
    restore();
    renderCart();
  }
  function addProductToCart(form, dialog) {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const item = lineFor({
      id: form.dataset.productId, variant: data.get('color') || 'default',
      quantity: Number(data.get('quantity')), price: Number(data.get('preview-price')),
    });
    const existing = item && items.find(row => lineId(row) === lineId(item));
    if (!item || item.quantity + (existing?.quantity || 0) > 99) {
      form.querySelector('#product-feedback').textContent = item
        ? '같은 옵션은 장바구니에 최대 99개까지 담을 수 있어요.' : '옵션과 금액을 다시 확인해 주세요.';
      return;
    }
    if (existing) {
      existing.quantity += item.quantity;
      existing.selected = true;
    } else items.push(item);
    save();
    app.shell.closeDialog(dialog);
    shipping.show(snapshot(), '#cart-dialog');
  }
  function renderLine(item) {
    const product = getListing(item.id);
    const option = previewOptions(product).find(choice => choice.variantCode === item.variant);
    const id = lineId(item);
    const name = escape(product.name);
    const label = escape([product.name, option.label].filter(Boolean).join(' '));
    return `<article class="cart-item">
      <input type="checkbox" id="cart-choice-${id}" aria-label="${label} 선택" data-cart-select="${id}" ${item.selected ? 'checked' : ''}>
      <button class="cart-item-image" type="button" data-product="${item.id}" aria-label="${name} 상세 보기">
        ${product.id === 'event-winter-package' ? '겨울 패키지' : app.catalog.productVisual(product, 96, option.label)}
      </button>
      <div class="cart-item-info">
        <h3>${name}</h3>
        <p>${option.label ? escape(option.label) + ' · ' : ''}${won(item.price)}</p>
      </div>
      <strong class="cart-subtotal">${won(item.price * item.quantity)}</strong>
      <div class="cart-item-controls">
        <div class="quantity-control">
          <button type="button" data-cart-step="${id}" data-step="-1" aria-label="${label} 수량 줄이기" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
          <input aria-label="${label} 수량" id="cart-quantity-${id}" data-cart-quantity="${id}" type="number" inputmode="numeric" min="1" max="99" step="1" value="${item.quantity}" required>
          <button type="button" data-cart-step="${id}" data-step="1" aria-label="${label} 수량 늘리기" ${item.quantity >= 99 ? 'disabled' : ''}>+</button>
        </div>
        <button class="text-link cart-remove" type="button" data-remove-cart="${id}" aria-label="${label} 삭제">삭제</button>
      </div>
    </article>`;
  }
  function renderCart() {
    if (!content || !previewBasket) return;
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = count ? String(count) : ''; });
    document.querySelectorAll('[data-open-cart]').forEach(el => {
      el.setAttribute('aria-label', `장바구니 보기, 상품 ${count}개`);
    });
    const state = snapshot();
    const active = document.activeElement;
    const previous = content.contains(active) ? active.id : '';
    content.innerHTML = !items.length
      ? `<div class="cart-empty"><h3>장바구니가 비어 있어요.</h3>
         <a class="button button-primary" href="#shop" data-close-dialog>원반 보러 가기 ${app.ui.arrow}</a></div>`
      : `<div class="cart-toolbar">
           <label><input type="checkbox" id="cart-all" data-select-all ${items.every(item => item.selected) ? 'checked' : ''}> 전체 선택 (${items.length})</label>
           <button class="text-link" type="button" data-clear-cart>장바구니 비우기</button>
         </div>
         <div class="cart-items">${items.map(renderLine).join('')}</div>
         <div class="cart-summary">
           <label><input type="checkbox" id="cart-coupon" data-preview-coupon ${coupon ? 'checked' : ''}> 무료배송 쿠폰 적용</label>
           <p><strong>선택 상품 합계</strong><strong>${won(state.amount)}</strong></p>
           ${storageAvailable ? '' : '<p>이 창을 닫으면 장바구니가 초기화돼요.</p>'}
           <div class="cart-actions"><button class="button button-primary" type="button" data-close-dialog>쇼핑 계속하기</button></div>
         </div>`;
    shipping.renderBasket(content, state);
    shipping.refreshToast(state);
    if (previous) document.getElementById(previous)?.focus({ preventScroll: true });
  }
  function changeCartQuantity(id, value) {
    const item = items.find(row => lineId(row) === id);
    if (!item) return;
    item.quantity = normalizeQuantity(value, item.quantity);
    save();
  }
  function step(id, delta) {
    const item = items.find(row => lineId(row) === id);
    if (item) changeCartQuantity(id, item.quantity + Number(delta));
  }
  function remove(id) { items = items.filter(item => lineId(item) !== id); save(); }
  function clear() { items = []; save(); }

  content?.addEventListener('change', event => {
    const input = event.target;
    if (input.type !== 'checkbox') return;
    if (input.hasAttribute('data-preview-coupon')) coupon = input.checked;
    else for (const item of items) {
      if (input.hasAttribute('data-select-all') || lineId(item) === input.dataset.cartSelect) item.selected = input.checked;
    }
    save();
  });

  return { normalizeQuantity, addProductToCart, renderCart, changeCartQuantity, step, remove, clear, sync };
};

// Keep sales decisions and navigation outside the HTML renderer.
modules.shopPurchase = function ({ catalog, commerce, requests }, navigate) {
  function card(product) {
    return {
      product,
      visualHtml: catalog.productVisual(product),
      stockHtml: product.requestOnly ? requests.renderStockRequest(product) : '',
    };
  }

  function details(product) {
    return {
      ...card(product),
      selectable: commerce.supportsSelection(product),
      detailUrl: product.cafe24No ? commerce.productUrl(product.cafe24No) : '',
    };
  }

  function redirectTestProduct(product) {
    if (!product.isTest) return false;
    navigate(commerce.productUrl(product.cafe24No));
    return true;
  }

  function submit(form, dialog) {
    const product = catalog.getProduct(form.dataset.productId);
    const feedback = dialog?.querySelector('#product-feedback');
    try {
      if (!form.reportValidity()) return;
      const color = dialog.querySelector('#product-color')?.value;
      const quantity = form.querySelector('[name="quantity"]').value;
      navigate(commerce.purchaseUrl(product, color, quantity));
    } catch (error) {
      if (feedback) feedback.textContent = error.message;
    }
  }
  return { card, details, redirectTestProduct, submit };
};

// Only internal renderers supply HTML. Text and attributes are escaped here.
modules.shopView = function (components, arrow) {
  const escape = components.escapeText;
  function priceLabel(product) {
    return Number.isFinite(product.price) && product.price > 0 ? product.price.toLocaleString('ko-KR') + '원' : '판매가 공개 예정';
  }

  function productTitle(product) {
    return product.nameLines
      ? `<span class="product-title-lines">${product.nameLines.map(escape).join('<br>')}</span>`
      : escape(product.name);
  }
  function editionBand(product) {
    return product.editionLabel
      ? `<span class="product-edition-band" lang="en">${escape(product.editionLabel)}</span>`
      : '';
  }
  function productBadge(product) {
    if (!product.badge) return '';
    return product.lastStock
      ? `<span class="product-badge product-badge--last" lang="en">${escape(product.badge)}</span>`
      : `<span class="product-badge product-badge--winter">${escape(product.badge)}</span>`;
  }

  // Keep the normal Glow image when the charged photograph hasn't loaded.
  if (typeof Image !== 'undefined' && document.querySelector('.home-disc[data-product="k-10-cs-glow"]')
    && window.matchMedia('(hover: hover) and (pointer: fine) and (forced-colors: none)').matches) {
    const glowPhoto = new Image();
    glowPhoto.onload = () => document.documentElement.classList.add('has-glow-photo');
    glowPhoto.src = 'assets/winter/k-10-cs-glow-charged.webp';
  }

  const goodsShapes = {
    'goods-tshirt-2026': `M97 28C104 43 136 43 143 28L177 40Q182 42 185 46L210 92
      L174 109L166 93Q165 136 168 180Q120 185 72 180Q75 136 74 93L66 109L30 92L55 46
      Q58 42 63 40Z`,
    'goods-hoodie-2027': `M120 16C109 16 99 18 95 24L86 41Q84 45 89 52L61 61
      Q52 64 49 79L32 142Q29 153 36 159L33 169L54 175L58 165Q63 163 65 154L73 116
      L71 152Q70 166 76 170V181Q120 184 164 181V170Q170 166 169 152L167 116
      L175 154Q177 163 182 165L186 175L207 169L204 159Q211 153 208 142L191 79
      Q188 64 179 61L151 52Q156 45 154 41L145 24C141 18 131 16 120 16Z`,
    // 원반을 문 강아지의 외곽만 사용해 다른 굿즈와 같은 방식으로 채운다.
    'goods-keyring': `M179.8 38.8 181.2 39 182.9 40.7 184.7 43.4 186.4 47.9 187.2 51.3 187.9 52.5 189.1 51.3 189.7 49.6 192.2 46.3 194.7 40.7 196.4 39.2
      197.6 39.6 196.2 45.4 196.4 52.9 197.2 53.8 197.8 53.8 197.8 55.4 199.7 55.8 199.7 56.2 200.7 56.5 201.1 56.4 201.4 57.1 203.6 58.5
      204.3 60.2 204 60.8 205.3 63.3 216.9 70.8 217.1 72.8 216.3 73.1 216.3 74.1 213.2 76.2 217.3 80.1 219.8 83.6 221.5 86.8 223.1 91.7
      223.4 94.6 223.3 99 222.3 102.3 220.5 105.2 218 107.5 215.7 108.7 212.4 109.4 208.6 109.4 203.8 108.5 198.5 106.3 193.5 103.1 189.7 99.2
      187.2 95.7 185 91.1 184.1 87 183.9 81.6 183.1 82.2 182.5 84.3 181.9 84.5 182.1 84.9 181.6 85.1 181.4 86.1 178.7 88.4 177.1 91.5
      176.5 94 176.9 102.5 175.6 106.1 175.8 107.7 177.9 108.7 181.6 109.4 184.3 109.8 191 109.4 193.7 110.6 196 113.1 196.8 114.6 197.8 119.3
      199.9 123.7 199.9 127 198.9 128.5 196.2 129.1 193.7 128.1 192.8 126.2 192 126 191.6 125.3 191.6 123.5 192.2 122.7 191.6 120.4 190.6 120.4
      188.3 118.9 185.8 119.3 183.9 118.3 183.3 118.7 183.1 118.3 181.8 118.1 178.3 118.3 175.8 119.1 172.7 126.8 170.6 130.1 169.4 131 168.6 132.8
      165.7 134.9 163.2 135.5 162.3 133.9 160.5 132.6 160.3 130.5 161.1 128.3 162.5 127.2 164 124.5 165.9 123.3 166.1 122.4 166.9 122 167.1 121.2
      163.8 119.9 162.3 118.3 161.5 116.2 160.5 115.8 156.1 116.2 155.7 115.6 154 116 153.6 115.6 151.3 115.8 150.9 115.4 147.4 116 141.6 118.3
      140.8 117.9 140.1 118.5 138.5 118.3 138.5 118.7 136.6 118.3 136 118.9 135.4 118.7 134.1 119.3 133.5 119.3 133.5 118.9 131 118.9 130.2 119.3
      129.5 118.5 128.5 119.1 128.5 118.7 127.7 118.7 127.7 118.1 127.1 118.7 126.8 117.3 126.4 118.1 125.6 117.7 125 118.1 125 117.5 122.3 117.5
      121.7 116.6 120.6 117.1 119.8 117 119.8 116.4 119 116.8 118.6 116.2 118.5 116.6 117.5 115.2 116.5 114.8 115.9 115.4 115.2 114.3 114.6 114.6
      114 114.1 114 114.6 113.6 114.6 112.7 113.3 110.3 113.3 109.4 112.3 108.8 112.3 108.4 113.1 107.5 112.1 107.1 112.7 105.9 112.1 105.9 112.9
      105.3 112.3 104.2 114.1 103.6 114.1 103.6 113.7 102.8 114.1 102 115.6 101.7 115.4 101.5 116.2 100.9 116.2 99.7 117.9 98.4 118.7 97 129.7
      91.8 140.9 90.3 142.2 83.7 150.3 76.6 154.8 74.4 156.9 72.1 160.4 71.4 163.1 71.6 164.4 72.7 166.2 76 167.7 77 169.3 76.4 170.6
      74.6 171.2 70.6 171.2 68.9 170.4 66.3 167.1 65 162.5 63.4 159.6 63.4 157.5 64.2 155.9 73.7 147.3 75.8 144.2 77.3 139.5 77.7 139.5
      77.5 138.2 77.9 137.2 77.5 136.8 77.9 136.1 77.3 134.7 77.3 133 76.8 132.6 76.4 130.5 76 130.5 76 128.7 74.4 124.9 71.7 127
      70.6 129.3 65.8 134.5 61.7 136.1 56.9 139.5 52.8 141.3 50.3 143.2 45.3 145.3 43 146.9 33.9 155.6 30.8 160.6 27 164.8 24.1 166.4
      22.5 166 20.2 168.5 18.9 169.3 17.3 169.3 16.2 168.3 15.6 167.1 15.6 165.8 16.4 164.8 16.7 163.3 18.5 161.2 19.8 160 22 159.4
      22.3 158.6 23.3 158.3 24.3 156.9 26 155.9 28.3 153.6 30.4 150.9 33.1 145.3 34.7 143.4 38.4 142.2 43.8 138.2 46.1 135.9 47 134.7
      48.2 132.4 48 132 48.8 131.4 48.4 131.2 49.9 129.9 49.7 129.5 50.5 128.3 50.5 127.6 50.1 127.6 50.5 127.2 49.9 127.2 49.7 126.6
      50.7 126 50.7 125.1 51.3 124.3 51.1 123.9 50.1 123.9 50.5 123.5 50.1 123.1 55 121.2 55 120.4 54 119.9 54 119.3 52.4 117.5
      52.6 116.4 53 116.4 52.6 114.4 53 115 53.2 114.6 52.1 113.1 53.8 113.3 53.6 112.3 52.8 112.1 52.1 112.9 51.7 112.9 51.9 112.5
      51.1 112.7 48.2 114.6 47 114.6 46.1 115.4 44.3 115.4 43.6 114.6 42.4 115 42.6 114.3 42.4 114.6 41.6 114.4 41.4 115 40.9 114.6
      40.3 115.4 40.7 114.3 40.1 114.3 40.1 113.5 38.4 114.1 38.6 113.1 38.2 113.1 37.4 113.7 37.4 112.1 36.8 112.3 36.4 111 35.5 111.4
      35.5 110.2 34.7 110.8 34.7 110 34.1 110.6 32.8 107.3 33.1 106 32.4 106 32.8 104.6 32.4 103.8 34.5 100.4 36.2 99.8 36.4 99.4
      36 99.2 36.8 98.8 38.4 98.8 38.9 98.2 40.3 98.4 40.3 98 41.3 98.6 42 98.2 43.4 99.6 44.1 99.8 57.5 98.8 61.1 97.5
      69.6 95.5 77.7 92.6 79.9 91.3 83.3 89.9 83.9 89.2 86.4 87.8 88.5 85.5 90.9 84.3 95.3 83.6 112.7 83 115.4 82.8 118.6 81.8
      125.4 81.6 128.9 80.7 129.5 79.9 131.8 78.9 133.1 77.4 133.7 77.6 133.9 77 134.9 76.8 135.2 76 136 75.8 136.4 74.5 137.8 74.9
      137.4 74.1 139.5 74.9 143.3 74.9 143.7 74.3 145.1 74.1 145.9 73.1 146.4 73.1 148.9 70.1 150.1 69.9 149.9 69.5 153.4 69.1 153.8 68.7
      155.1 68.9 159.2 67.4 159.2 67 160.5 67 162.1 66.4 162.1 66 162.8 66 163.2 65.2 163.8 65.2 163.6 64.5 164.4 64.7 164.2 64.1
      165.4 64.1 165 63.5 166.1 63.5 165.7 62.9 166.7 63.1 167.7 61.2 170 61 170 60.4 170.9 60 170.9 59.4 172.1 59.1 172.5 57.7
      173.1 57.9 175.2 55.8 175.8 55.8 176.2 54.4 176.5 54.6 176.9 53.8 176.9 48.8 177.7 43.2 178.1 43 178.5 40.7Z`,
  };

  function goodsPreview(id) {
    return `<span class="goods-preview" aria-hidden="true">
      <span class="goods-art">
        <svg viewBox="0 0 240 240" focusable="false">
          <defs>
            <linearGradient id="shade-${id}" x2="0" y2="1">
              <stop offset="20%" stop-color="var(--brand-green)"/>
              <stop offset="95%" stop-color="var(--surface-black)"/>
            </linearGradient>
          </defs>
          <path fill="url(#shade-${id})" d="${goodsShapes[id]}"/>
        </svg>
        <span class="goods-question">?</span>
      </span>
      <svg class="goods-soon" viewBox="0 0 240 46" lang="en" focusable="false">
        <text x="120" y="37" text-anchor="middle" textLength="218" lengthAdjust="spacingAndGlyphs">COMING SOON</text>
      </svg>
    </span>`;
  }

  function cardPresentation(product, visualHtml) {
    let status = product.badge;
    let thumbnail = visualHtml;
    if (product.isGoods && !product.image && goodsShapes[product.id]) {
      thumbnail = goodsPreview(product.id);
    } else if (product.id === 'event-cs-2027' && product.catalogOnly && !product.image) {
      status = '입고 대기중';
      thumbnail = `<span class="shop-edition-preview"><strong>2027</strong>${escape(status)}</span>`;
    } else if (product.id === 'event-winter-package' && product.catalogOnly && !product.image) {
      status = 'FrostBite, SofFlite, HyperFlex와 Competition Standard 한 장 증정, Jawz는 추가 구매 옵션';
      thumbnail = `<span class="winter-art" aria-hidden="true">
        <span class="winter-name" lang="en">WINTER<br>PACKAGE</span>
        <span class="winter-disc winter-sofflite"></span>
        <span class="winter-disc winter-hyperflex"></span>
        <span class="winter-disc winter-frostbite"></span>
        <span class="winter-gift"><span>1장 증정</span></span>
        <span class="winter-option" lang="en"><span class="winter-jawz"></span>+option</span>
      </span>`;
    } else if (product.id === 'k-10-cs-glow') {
      thumbnail = `<img src="assets/winter/k-10-cs-glow.png" alt="${escape(product.name)}" width="1600" height="1600" loading="lazy">`;
    }
    return {
      name: status ? product.name + ' · ' + status : product.name,
      visualHtml: thumbnail
        + productBadge(product)
        + (product.isEvent ? '<span class="product-event-tag" lang="en">EVENT</span>' : '')
        + editionBand(product),
    };
  }

  function grid(items, series) {
    return items.length
        ? items.map(({ product, visualHtml, stockHtml }) => components.productCard({
            id: product.id,
            ...cardPresentation(product, visualHtml),
            family: product.family,
            catalogOnly: product.catalogOnly,
            titleHtml: productTitle(product),
            material: product.lastStock ? '재입고 예정 없음' : product.material,
            goods: product.isGoods,
            iconHtml: arrow,
            specHtml: product.isTest ? 'Red · Blue / 테스트 전용' : !product.formulation ? '' : `${escape(product.size)}<span aria-hidden="true"> / </span>${escape(product.weight)}`,
            priceLabel: previewOptions(product) ? previewPriceLabel(product) : product.catalogOnly ? '' : priceLabel(product) + (product.requestOnly ? ' · 품절' : ''),
            actionHtml: product.requestOnly ? stockHtml : components.button({
              variant: 'secondary', classes: ['product-buy'],
              label: previewOptions(product) ? '담기 옵션' : product.isTest ? '테스트 구매하기' : product.catalogOnly ? '상품 상세' : product.isGoods || product.salesPaused ? '상품 정보' : '구매 옵션',
              attributes: { 'data-product': product.id }, iconHtml: arrow,
            }),
          })).join('')
        : `<div class="shop-empty"><h3>상품 정보를 준비하고 있어요.</h3><p>${series?.id === 'goods' ? '굿즈 상품은 준비되는 대로 소개할게요.' : '국내 판매 상품과 입고 일정이 정해지면 이곳에 안내할게요.'}</p><a class="text-link" href="#shop">전체 상품 보기 ${arrow}</a></div>`;
  }

  function renderPalette(product) {
    if (!product.discColors || typeof product.discColors !== 'object' || !window.renderDiscSwatches) return '';
    // Match the regular CS photo strip without reordering the purchase options or guide.
    const palette = product.id === 'cs'
      ? Object.fromEntries(['분홍', '주황', '노랑', '흰색', '검정']
        .filter(name => product.discColors[name])
        .map(name => [name, product.discColors[name]]))
      : product.discColors;
    return `<div class="product-colors">
      <div class="product-color-row" role="group" aria-label="색상">
        <strong>색상</strong>${window.renderDiscSwatches(palette)}
      </div>
      ${product.limitedColors ? `<div class="product-color-row" role="group" aria-label="한정 색상">
        <strong>한정 색상</strong>${window.renderDiscSwatches(product.limitedColors)}
      </div>` : ''}
      <p>${product.lastStock ? 'Glow는 현재 재고가 소진되면 판매를 종료합니다. 재입고 예정은 없습니다.' : '국내 판매 색상은 위 색상과 다를 수 있습니다.'}</p>
    </div>`;
  }
  function renderColors(product, selectable) {
    // Never send a reference swatch or a manufacturer-only color to checkout.
    if (!product.colors?.length) return '';
    return `<div class="product-color-options"><label for="product-color">${product.cafe24No ? '구매 색상' : '국내 등록 색상'}</label>
      <select id="product-color" name="color" aria-describedby="product-color-help" ${selectable ? 'form="product-options-form" required' : ''}>
        ${product.colors.length > 1 ? '<option value="">색상을 선택해 주세요</option>' : ''}
        ${product.colors.map(color => `<option value="${escape(color.variantCode)}">${escape(color.label)}</option>`).join('')}
      </select>
      <p id="product-color-help">${product.cafe24No ? '사진은 대표 색상입니다. 실제 구매 가능 여부는 구매 페이지에서 확인해 주세요.' : '등록된 색상 안내입니다. 사진은 대표 색상이며, 실제 구매 가능 색상과 재고는 판매 시작 시 안내합니다.'}</p></div>`;
  }

  function previewForm(product, options) {
    const winter = product.id === 'event-winter-package';
    const price = previewPrices[product.id];
    const label = winter ? '패키지 구성' : '색상';
    return `<form class="product-options preview-options" id="product-options-form" data-product-id="${escape(product.id)}">
      ${options[0].label ? `<div class="product-color-options">
        <label for="product-color">${label}</label>
        <select id="product-color" name="color" required>
          ${!winter && options.length > 1 ? '<option value="">색상을 선택해 주세요</option>' : ''}
          ${options.map(opt => `<option value="${escape(opt.variantCode)}">${escape(opt.label)}${opt.price ? ' · ' + won(opt.price) : ''}</option>`).join('')}
        </select></div>` : ''}
      ${!winter && !price ? `<label for="preview-price">테스트 단가 (원)</label>
        <input id="preview-price" name="preview-price" type="number" inputmode="numeric" min="1" max="99999999" step="1" placeholder="테스트할 금액을 입력해 주세요" required>` : ''}
      <div class="preview-quantity">
        <label for="product-quantity">수량</label>
        <div class="quantity-control">
          <button type="button" data-quantity-step="-1" aria-label="수량 줄이기">−</button>
          <input id="product-quantity" name="quantity" type="number" inputmode="numeric" min="1" max="99" step="1" value="1" required>
          <button type="button" data-quantity-step="1" aria-label="수량 늘리기">+</button>
        </div>
      </div>
      <p class="product-cart-note">테스트용 장바구니입니다. 실제 주문이나 결제는 진행되지 않습니다.${options[0].label && !winter ? ' 사진은 대표 색상입니다.' : ''}</p>
      <div class="product-purchase-actions">
        <button class="button button-primary" type="submit"><span data-preview-total></span>장바구니 담기</button>
      </div>
      <p class="product-feedback" id="product-feedback" role="status"></p>
    </form>`;
  }
  function options({ product, stockHtml, selectable, detailUrl }) {
    const choices = previewOptions(product);
    if (choices) return previewForm(product, choices);
    if (product.catalogOnly) return '';
    if (product.salesPaused) {
      return '<p class="product-price">판매가 공개 예정</p><p class="product-dialog-note">판매 준비 중입니다. 판매 시작 시 구매할 수 있습니다.</p>';
    }
    if (product.requestOnly) return stockHtml;
    if (product.isGoods) return '<p class="product-dialog-note">판매 준비 중</p>';
    return `<form class="product-options" id="product-options-form" data-product-id="${escape(product.id)}">
          <label for="product-quantity">수량</label>
          <div class="quantity-control">
            <button type="button" data-quantity-step="-1" aria-label="수량 줄이기">−</button>
            <input id="product-quantity" name="quantity" type="number" inputmode="numeric" min="1" max="99" step="1" value="1" required>
            <button type="button" data-quantity-step="1" aria-label="수량 늘리기">+</button>
          </div>
          <p class="product-price">${priceLabel(product)}</p>
          <div class="product-purchase-actions">${selectable ? '<button class="button button-primary" type="submit">선택한 옵션으로 구매 페이지 이동</button>' : product.cafe24No ? `<a class="button button-primary" href="${escape(detailUrl)}">구매하러 가기 ${arrow}</a>` : '<button class="button button-primary" type="button" disabled>판매 준비 중</button>'}</div>
          <p class="product-feedback" id="product-feedback" role="status" aria-live="polite"></p>
          <button class="text-link" type="button" data-open-cart hidden id="product-view-cart">장바구니 보기 ${arrow}</button>
          <p class="product-cart-note">${selectable ? '구매 페이지에 선택 정보를 안내합니다. 해당 페이지에서 색상·수량을 직접 선택한 뒤 장바구니에 담아 주세요.' : product.cafe24No ? '구매 페이지에서 색상과 수량을 선택할 수 있어요.' : (product.price ? '입고 및 판매 준비가 완료되면 구매할 수 있습니다.' : '판매가와 입고 일정이 확정되면 구매할 수 있습니다.')}</p>
        </form>`;
  }

  // Keep the paths literal so the Pages build includes every panel.
  const csPanels = [
    ['assets/products/k10-cs-detail/01.png', 'K-10 CS 기본형은 색상을 합산해 한 번에 10장 구매할 때마다 같은 모델 1장 증정. 100장 이상 구매 시 문의해 주세요.'],
    ['assets/products/k10-cs-detail/02.png', 'Hyperflite K-10 Competition Standard Disc'],
    ['assets/products/k10-cs-detail/03.png', '스카이하운즈 세계선수권 시리즈 공식 원반'],
    ['assets/products/k10-cs-detail/04.png', '세계 챔피언 피터 블룸과 제프 페리가 반려견의 디스크독 경기에 맞춰 K-10을 설계한 배경'],
    ['assets/products/k10-cs-detail/05.png', '2000년 하이퍼플라이트 설립. 비행 거리와 그립을 고려한 원반 설계'],
    ['assets/products/k10-cs-detail/06.png', '분홍색 K-10을 물고 달리는 반려견'],
    ['assets/products/k10-cs-detail/07.png', '치아 마모를 고려한 양면 그립과 빛 반사를 줄이는 X-Flash 표면 처리'],
    ['assets/products/k10-cs-detail/08.png', '2001년 라이트 플라스틱 부문 비거리 세계기록 95.6m'],
    ['assets/products/k10-cs-detail/09.png', '미국 조지아주에서 식품용 플라스틱으로 제조한 K-10 CS'],
    ['assets/products/k10-cs-detail/10.png', '반려견이 선호하는 단단함과 유연성에 따른 원반 선택 가이드'],
    ['assets/products/k10-cs-detail/11.png', '기본형 색상은 White, Black, Yellow, Orange, Pink입니다.'],
    ['assets/products/k10-cs-detail/12.png', '크기 비교표. 지름 22.23cm인 K-10은 체고 약 43~53cm인 반려견에게 권장합니다.'],
    ['assets/products/k10-cs-detail/13.png', '모델별 무게, 감촉, 관통 저항성과 부력 비교. CS는 약 110g이며 단단하고 물에 뜹니다.'],
    ['assets/products/k10-cs-detail/14.png', 'CS, SofFlite, FrostBite, Jawz, HyperFlex, X-Comp의 특징과 용도'],
    ['assets/products/k10-cs-detail/15.png', 'K-10 CS 기본형 제품 정보. 선택한 색상의 원반 1장, 지름 약 22.23cm, 무게 약 110g, 미국 Hyperflite 제조.'],
  ];
  // Blank lines after panels 01–15 in the Cafe24 editor, each 24px high.
  const csBlankLines = [4, 1, 2, 5, 2, 1, 1, 4, 3, 1, 0, 0, 1, 1, 1];

  const frostBitePanels = [
    ['assets/products/k10-frostbite-detail/01.png', 'Hyperflite K-10 FrostBite 형광 주황색 원반', 0],
    ['assets/products/k10-frostbite-detail/02.png', '겨울에는 왜 다른 원반을 쓸까요? 영하에서도 유연한 프로스트바이트는 겨울철 야외 훈련에 적합합니다.', 0],
    ['assets/products/k10-frostbite-detail/03.png', '눈밭에서 찾기 쉬운 형광 주황색과 햇빛을 분산시키는 X-Flash 표면 처리', 0],
    ['assets/products/k10-frostbite-detail/04.png', 'K-10 FrostBite 제품 정보. 약 105g, 지름 약 22.23cm, 양면 그립, 물에 뜨는 소재, 미국 제조. 사용 전후 손상 여부를 확인하고 손상된 원반은 교체해 주세요.', 24],
    ['assets/products/k10-frostbite-detail/05.png', '미국 본사 검수와 원반 관리 안내. 기본 배송비 3,000원, 50,000원 이상 무료 배송. 교환·반품 및 대량 구매 문의 hyperflitekorea@gmail.com', 24],
    ['assets/products/k10-frostbite-detail/06.png', '스카이하운즈 세계선수권 시리즈 공식 원반 K-10 Competition Standard', 24],
    ['assets/products/k10-frostbite-detail/07.png', '디스크독 세계 챔피언 피터 블룸과 제프 페리가 K-10 원반을 설계한 이유', 24],
    ['assets/products/k10-frostbite-detail/08.png', '2000년 하이퍼플라이트 설립과 K-10 Competition Standard 개발 과정', 24],
    ['assets/products/k10-frostbite-detail/09.png', '반려견을 위해 설계한 K-10 CS 원반', 24],
    ['assets/products/k10-frostbite-detail/10.png', '양면 그립의 미세 돌기와 반사광을 줄이는 X-Flash 기술', 24],
    ['assets/products/k10-frostbite-detail/11.png', '2001년 K-10 CS로 세운 라이트 플라스틱 부문 비거리 세계기록 95.6m', 24],
    ['assets/products/k10-frostbite-detail/12.png', '미국 조지아주에서 식품용 플라스틱으로 만드는 K-10 CS와 양면 그립', 24],
    ['assets/products/k10-frostbite-detail/13.png', '반려견의 선호와 원반을 무는 습관에 따른 소재 선택 가이드', 24],
    ['assets/products/k10-frostbite-detail/15.png', '반려견 체고와 원반 지름 비교표. 체고 약 43~53cm인 반려견에게 권장하는 K-10 지름은 약 22.23cm입니다.', 0],
    ['assets/products/k10-frostbite-detail/16.png', '모델별 무게, 감촉, 관통 저항성과 부력 비교. FrostBite는 약 105g이며 물에 뜹니다.', 24],
    ['assets/products/k10-frostbite-detail/17.png', 'CS, SofFlite, FrostBite, Jawz, HyperFlex, X-Comp의 특징과 추천 용도', 0],
  ];

  const csGlowPanels = [
    ['assets/products/k10-cs-glow-detail/01.png', '하이퍼플라이트 K-10 Competition Standard Disc Glow, 밤에 연두색으로 빛나는 Midnight Sun 원반', 0],
    ['assets/products/k10-cs-glow-detail/02.png', '배터리 없이 빛을 저장하는 축광 원반. UV 손전등 약 3~4분 또는 직사광선 약 7~8분으로 충전합니다. 밝기와 지속 시간은 조건에 따라 달라집니다.', 0],
    ['assets/products/k10-cs-glow-detail/03.png', '낮에 사용하는 K-10 Competition Standard와 밤에도 빛나는 CS Glow 비교', 0],
    ['assets/products/k10-cs-glow-detail/15.png', '미국 본사의 검수를 마친 정상품만 수입합니다. 원반 관리와 교환·반품 안내. 기본 배송비 3,000원, 50,000원 이상 무료 배송. 문의 hyperflitekorea@gmail.com', 24],
    ['assets/products/k10-cs-glow-detail/04.png', '스카이하운즈 세계선수권 시리즈 공식 원반 K-10 Competition Standard', 24],
    ['assets/products/k10-cs-glow-detail/05.png', '디스크독 세계 챔피언 피터 블룸과 제프 페리가 K-10 원반을 설계한 이유', 24],
    ['assets/products/k10-cs-glow-detail/06.png', '2000년 하이퍼플라이트 설립과 K-10 Competition Standard 개발 과정', 24],
    ['assets/products/k10-cs-glow-detail/07.png', '반려견을 위해 설계한 K-10 CS 원반', 24],
    ['assets/products/k10-cs-glow-detail/08.png', '양면 그립의 미세 돌기와 반사광을 줄이는 X-Flash 기술', 24],
    ['assets/products/k10-cs-glow-detail/09.png', '2001년 K-10 CS로 세운 라이트 플라스틱 부문 비거리 세계기록 95.6m', 24],
    ['assets/products/k10-cs-glow-detail/10.png', '미국 조지아주에서 식품용 플라스틱으로 만드는 K-10 CS와 양면 그립', 24],
    ['assets/products/k10-cs-glow-detail/11.png', '반려견의 선호와 원반을 무는 습관에 따른 소재 선택 가이드', 24],
    ['assets/products/k10-cs-glow-detail/12.png', '반려견 체고와 원반 지름 비교표. 체고 약 43~53cm인 반려견에게 권장하는 K-10 지름은 약 22.23cm입니다.', 0],
    ['assets/products/k10-cs-glow-detail/13.png', '모델별 무게, 감촉, 관통 저항성과 부력 비교. 기본형 CS는 약 110g이며 물에 뜹니다.', 24],
    ['assets/products/k10-cs-glow-detail/14.png', 'CS, SofFlite, FrostBite, Jawz, HyperFlex, X-Comp의 특징과 추천 용도', 0],
  ];

  const sofFlitePanels = [
    ['assets/products/k10-sofflite-detail/01.png', '하이퍼플라이트 K-10 SofFlite 소프트플라이트 원반. 노란색 원반과 파란색 원반을 보여 주는 제품 사진', 0],
    ['assets/products/k10-sofflite-detail/02.png', '어린 강아지, 이갈이 중인 강아지, 부드러운 감촉을 좋아하거나 원반을 처음 접하는 성견을 위해 물었을 때 유연하게 휘는 소재로 만들었습니다.', 0],
    ['assets/products/k10-cs-glow-detail/15.png', '미국 본사의 검수를 마친 정상품만 수입합니다. 원반 관리와 교환·반품 안내. 기본 배송비 3,000원, 50,000원 이상 무료 배송. 문의 hyperflitekorea@gmail.com', 24],
    ['assets/products/k10-cs-glow-detail/05.png', '디스크독 세계 챔피언 피터 블룸과 제프 페리가 K-10 원반을 설계한 이유', 24],
    ['assets/products/k10-cs-glow-detail/06.png', '2000년 하이퍼플라이트 설립과 K-10 Competition Standard 개발 과정', 24],
    ['assets/products/k10-cs-glow-detail/07.png', '반려견을 위해 설계한 K-10 CS 원반', 24],
    ['assets/products/k10-cs-glow-detail/08.png', '양면 그립의 미세 돌기와 반사광을 줄이는 X-Flash 기술', 24],
    ['assets/products/k10-cs-glow-detail/09.png', '2001년 K-10 CS로 세운 라이트 플라스틱 부문 비거리 세계기록 95.6m', 24],
    ['assets/products/k10-cs-glow-detail/10.png', '미국 조지아주에서 식품용 플라스틱으로 만드는 K-10 CS와 양면 그립', 24],
    ['assets/products/k10-cs-glow-detail/11.png', '반려견의 선호와 원반을 무는 습관에 따른 소재 선택 가이드', 24],
    ['assets/products/k10-cs-glow-detail/12.png', '반려견 체고와 원반 지름 비교표. 체고 약 43~53cm인 반려견에게 권장하는 K-10 지름은 약 22.23cm입니다.', 0],
    ['assets/products/k10-cs-glow-detail/13.png', 'K-10 소재별 무게와 감촉, 내구성 및 부력 비교. SofFlite는 약 115g으로 매우 부드럽고 물에 뜹니다.', 24],
    ['assets/products/k10-cs-glow-detail/14.png', 'CS, SofFlite, FrostBite, Jawz, HyperFlex, X-Comp의 특징과 추천 용도', 0],
  ];

  const jawzPanels = [
    ['assets/products/k10-jawz-detail/01.png', '하이퍼플라이트 K-10 Jawz 자우즈 원반', 0],
    ['assets/products/k10-jawz-detail/02.png', '원반을 세게 물어 자주 구멍을 내는 반려견을 위해 개발한 자우즈', 0],
    ['assets/products/k10-jawz-detail/03.png', '반복해서 던지고 받는 훈련에 적합한 자우즈. 이빨에 잘 뚫리지 않는 소재와 약 150g의 무게', 24],
    ['assets/products/k10-jawz-detail/04.png', '제프 페리와 피터 블룸이 여러 소재를 1년 넘게 시험해 자우즈를 개발한 계기', 24],
    ['assets/products/k10-jawz-detail/05.png', '2000년 하이퍼플라이트 설립과 K-10 기본형에서 내구성을 높인 자우즈의 개발 과정', 24],
    ['assets/products/k10-jawz-detail/06.png', '반려견 마코가 자우즈 한 장을 2,000회 이상 잡았다는 보호자 크리스 블랙스톤의 사용 후기', 24],
    ['assets/products/k10-jawz-detail/07.png', '치아 마모를 고려해 낮게 배치한 양면 그립과 햇빛 반사를 줄이는 X-Flash 표면 처리', 24],
    ['assets/products/k10-jawz-detail/08.png', '미국에서 만드는 K-10 자우즈. 양면 그립, 눈부심을 줄이는 X-Flash 표면과 반려견이 물기 편한 구조', 24],
    ['assets/products/k10-jawz-detail/09.png', '반려견이 선호하는 감촉과 무는 습관에 따른 원반 선택 가이드', 24],
    ['assets/products/k10-jawz-detail/10.png', '스카이하운즈 세계선수권 시리즈 공식 원반 K-10 Jawz', 24],
    ['assets/products/k10-jawz-detail/11.png', '반려견 체고와 원반 지름 비교표. 체고가 약 43~53cm인 반려견에게 권장하는 K-10은 지름이 약 22.23cm입니다.', 0],
    ['assets/products/k10-jawz-detail/12.png', '모델별 무게, 감촉, 내구성과 부력 비교. 자우즈는 탄탄하고 이빨에 잘 뚫리지 않으며 물에 가라앉습니다.', 0],
    ['assets/products/k10-jawz-detail/13.png', 'K-10 원반 6종 비교. 자우즈는 CS보다 약 40g 더 무겁습니다.', 24],
    ['assets/products/k10-jawz-detail/14.png', 'K-10 자우즈 제품 정보. 선택한 색상의 원반 1장, 지름 약 22.23cm, 무게 약 150g, 미국 Hyperflite 제조. 야광 모델은 별도 상품입니다.', 24],
    ['assets/products/k10-jawz-detail/15.png', '미국 본사 검수와 원반 관리 안내. 기본 배송비 3,000원, 50,000원 이상 무료 배송. 교환·반품 및 대량 구매 문의 hyperflitekorea@gmail.com', 0],
  ];

  function winterServiceInfo() {
    return `<div class="winter-service">
      <section class="winter-inspection">
        <img src="assets/hyperflite-logo.webp" width="1280" height="153" loading="lazy" alt="Hyperflite">
        <h3>미국 본사의 검수를 마친<br>정상품만 수입합니다</h3>
        <p>검수 단계에서 미스프린트(Misprint)나 어글리(Ugly)로 분류된 원반은 한국으로 발송하지 않습니다.</p>
        <p>플라스틱 성형 과정에서 옅은 소용돌이 무늬나 얼룩처럼 보이는 자국, 작은 색점이 생길 수 있습니다. 이런 흔적은 비행 성능과 내구성에 영향을 주지 않습니다.</p>
        <h4>원반이 살짝 휘어 있다면</h4>
        <p>배송이나 보관 중 원반이 눌려 살짝 휘기도 합니다. 포장을 풀고 평평한 곳에 두면 자연스럽게 펴질 수 있습니다.</p>
        <p>원반 모양이 다르거나 테두리 일부가 덜 채워진 경우, 또는 주문하신 색상과 뚜렷이 다른 경우에는 원반 전체와 해당 부분을 사진으로 찍어 문의해 주세요.</p>
      </section>
      <div class="winter-support">
        <section>
          <h3>배송 안내</h3>
          <p>기본 배송비는 3,000원이며, 상품 합계 50,000원 이상 구매 시 무료로 배송합니다.</p>
          <p><strong>단순 변심에 따른 교환 및 반품 배송비는 고객님 부담입니다.</strong></p>
          <ul>
            <li>교환 시 왕복 배송비 6,000원</li>
            <li>반품 시 편도 배송비 3,000원</li>
            <li>반품 후 무료배송 조건 미충족 시 최초 배송비를 포함하여 6,000원</li>
          </ul>
          <p>제품 불량 또는 오배송으로 인한 교환 및 반품 배송비는 <strong>하이퍼플라이트 코리아</strong>에서 부담합니다.</p>
        </section>
        <section>
          <h3 lang="en">CUSTOMER SERVICE</h3>
          <p>제품 불량 및 오배송의 경우 교환 및 환불 처리를 도와드리겠습니다.</p>
          <p>훈련소, 동호회 등 대량 구매를 원하시는 경우 모델명과 색상별 수량, 희망 수령일을 적어 이메일로 문의해 주세요.</p>
          <a href="mailto:hyperflitekorea@gmail.com">hyperflitekorea@gmail.com</a>
        </section>
      </div>
    </div>`;
  }

  const winterPackagePanels = [
    ['assets/products/winter-package-detail/01.png', '하이퍼플라이트 겨울 특별 할인 패키지 20% 할인', 0],
    ['assets/products/winter-package-detail/02.png', '재오픈 기념 겨울 한정 상품입니다. K-10 원반 3종에 CS 1장을 더해 총 4장을 72,800원에 무료로 배송합니다. 준비한 수량이 소진되면 판매를 종료합니다.', 0],
    ['assets/products/winter-package-detail/03.png', '원반을 살살 물거나 놀이를 처음 배우는 반려견에게는 말랑한 SofFlite가 좋습니다. HyperFlex는 테두리가 부드럽게 휘고 세게 물어도 쉽게 뚫리지 않습니다.', 0],
    ['assets/products/winter-package-detail/04.png', 'FrostBite는 영하에서도 유연하고 눈밭에서 형광 주황색이 눈에 잘 띕니다. 스카이하운즈 세계선수권 공식 원반인 K-10 CS 1장(12,000원 상당)을 증정합니다.', 0],
    ['assets/products/winter-package-detail/05.png', '행사 기간에는 K-10 Jawz를 43,000원에서 할인한 37,000원에 추가할 수 있습니다. 한정 수량이며 반려견이 무는 습관에 따라 내구성이 달라질 수 있습니다.', 0],
    ['assets/products/winter-package-detail/06.png', '기본 구성은 FrostBite 105g, SofFlite 115g, HyperFlex 150g, 증정용 Competition Standard 110g입니다. 추가 옵션인 Jawz는 150g이며 원반 지름은 모두 약 22.23cm입니다.', 0],
  ];

  function dialog(model) {
    const { product, visualHtml, selectable } = model;
    const panels = product.id === 'k-10-cs-glow' ? csGlowPanels
      : product.id === 'k-10-frostbite' ? frostBitePanels
      : product.id === 'event-winter-package' ? winterPackagePanels
      : product.id === 'jawz' ? jawzPanels
      : product.id === 'k-10-sofflite' ? sofFlitePanels : null;
    const hasSpecs = Boolean(product.formulation);
    return `
      <div class="product-dialog-image">
        ${visualHtml}
        ${productBadge(product)}
        ${editionBand(product)}
      </div>
      <div class="product-dialog-info">
        <h2 id="product-title">${productTitle(product)}</h2>
        <p class="product-material">HYPERFLITE / ${escape(product.material)}</p>
        ${product.description ? `<p class="product-dialog-description">${escape(product.description)}</p>` : ''}
        ${hasSpecs ? `<dl class="product-dialog-specs">
          <div><dt>지름</dt><dd>${escape(product.size)}</dd></div>
          <div><dt>무게</dt><dd>${escape(product.weight)}</dd></div>
        </dl>
        ${renderPalette(product)}` : ''}
        ${!previewBasket && product.requestEligible && product.stockStatus === 'unknown' ? '<p class="stock-request-note">상품의 판매·재고 설정을 확인하고 있어요. 입고 요청은 품절 상품에서 가능합니다.</p>' : ''}
        ${previewOptions(product) || product.catalogOnly || product.isGoods ? '' : renderColors(product, selectable)}
        ${options(model)}
      </div>
      ${product.id === 'cs' ? `<section class="product-detail-panels" aria-label="K-10 CS 기본형 상품 상세정보">
        ${csPanels.map(([src, alt], index) => `<img src="${src}" alt="${escape(alt)}" width="860" height="1100" loading="lazy" decoding="async" style="margin-bottom:${(csBlankLines[index] ?? 0) * 24}px">`).join('')}
        <img src="assets/products/k10-cs-detail/16.png" alt="미국 본사 검수를 마친 정상품 안내. 원반의 성형 흔적과 휨, 배송비 3,000원과 50,000원 이상 무료 배송, 교환·반품 및 대량 구매 문의 hyperflitekorea@gmail.com" width="860" height="1100" loading="lazy" decoding="async">
      </section>` : ''}
      ${panels ? `<section class="product-detail-panels${panels === winterPackagePanels ? ' winter-package-detail' : ''}" aria-label="${escape(product.name)} 상품 상세정보">
        ${panels.map(([src, alt, gap]) => `<img src="${src}" alt="${escape(alt)}" width="860" height="1100" loading="lazy" decoding="async" style="margin-bottom:${gap}px">`).join('')}
        ${panels === winterPackagePanels ? winterServiceInfo() : ''}
      </section>` : ''}
    `;
  }
  return { grid, dialog };
};

modules.shop = function (app) {
  const { listings, getListing } = app.catalog;
  const escape = app.components.escapeText;
  const { arrow } = app.ui;
  const view = modules.shopView(app.components, arrow);
  const purchase = modules.shopPurchase(app, url => window.location.assign(url));
  const { openDialog, closeDialog } = app.shell;
  const shopMenu = window.SHOP_MENU;
  const productGrid = document.querySelector('#product-grid');
  const productCount = document.querySelector('#product-count');
  const productDialog = document.querySelector('#product-dialog');
  const productDialogContent = document.querySelector('#product-dialog-content');
  const searchDialog = document.querySelector('#search-dialog');
  const catalogPanel = document.querySelector('#shop-catalog');
  const customPanel = document.querySelector('.custom-discs');

  function shopHref(series, item) {
    const base = !series.items.length ? `#shop/${series.id}` : `#shop/family/${series.id}`;
    return item ? `${base}/${item.id}` : base;
  }
  function shopLink(series, item) {
    return `<a href="${escape(shopHref(series, item))}"><span>${escape(item.name)}</span></a>`;
  }
  function renderShopNavigation() {
    document.querySelector('#shop-desktop-categories').innerHTML = shopMenu.map((series) => !series.items.length ? `<a class="shop-category-link" href="${escape(shopHref(series))}">${escape(series.name)}</a>` : `
      <section class="shop-menu-group"><h2><a href="${escape(shopHref(series))}"><span>${escape(series.name)}</span><small>${escape(series.detail)}</small></a></h2><div>${series.items.map((item) => shopLink(series, item)).join('')}</div></section>
    `).join('');
    document.querySelector('#mobile-shop').innerHTML = '<a href="#shop">전체 상품 보기</a>' + shopMenu.map((series) => !series.items.length ? `<a class="shop-direct-link" href="${escape(shopHref(series))}">${escape(series.name)}</a>` : `
      <details class="shop-mobile-group" name="mobile-shop-groups"><summary><span>${escape(series.name)}</span><small>${escape(series.detail)}</small><svg aria-hidden="true"><use href="#chevron"/></svg></summary><div><a href="${escape(shopHref(series))}">${escape(series.name)} 전체 보기</a>${series.items.map((item) => shopLink(series, item)).join('')}</div></details>
    `).join('');
    document.querySelector('#shop-browse-groups').innerHTML = '<a href="#shop" data-shop-series="all">전체</a>' + shopMenu.map((series) => `<a href="${escape(shopHref(series))}" data-shop-series="${escape(series.id)}">${escape(series.name)}</a>`).join('');
  }
  function renderProducts(category = '') {
    const series = shopMenu.find((item) => !item.items.length ? category === item.id : category === `family-${item.id}` || category.startsWith(`family-${item.id}-`));
    const selected = series?.items.find((item) => category === `family-${escape(series.id)}-${item.id}`);
    const filteredProducts = listings.filter((product) => !series || (product.family === series.id && (!selected || product.formulation === selected.id)));
    const activeHash = series ? shopHref(series, selected) : '#shop';
    document.querySelector('#shop-category-title').textContent = selected?.name || series?.name || '전체 상품';
    const subnav = document.querySelector('#shop-browse-items');
    subnav.hidden = !series?.items.length;
    subnav.innerHTML = series?.items.length ? `<a href="${escape(shopHref(series))}">전체 보기</a>` + series.items.map((item) => shopLink(series, item)).join('') : '';
    document.querySelectorAll('[data-shop-series]').forEach((link) => {
      if (link.dataset.shopSeries === (series?.id || 'all')) link.setAttribute('aria-current', selected ? 'true' : 'page');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('#shop-desktop-categories a, #mobile-shop a, #shop-browse-items a').forEach((link) => {
      if (link.getAttribute('href') === activeHash) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    const isCustom = series?.id === 'custom';
    if (catalogPanel) catalogPanel.hidden = isCustom;
    if (customPanel) customPanel.hidden = !isCustom;
    if (isCustom) {
      productGrid?.replaceChildren();
      if (productCount) productCount.textContent = '';
      return;
    }
    if (productGrid) {
      productGrid.innerHTML = view.grid(filteredProducts.map(purchase.card), series);
    }

    if (productCount) productCount.textContent = `${filteredProducts.length}개의 상품`;
  }
  function refreshPreviewTotal() {
    const form = productDialog.querySelector('.preview-options');
    if (!form) return;
    const id = form.dataset.productId;
    const product = getListing(id);
    const choice = previewOptions(product).find(opt => opt.variantCode === form.elements.color?.value);
    const price = choice?.price ?? previewPrices[product.id] ?? form.elements['preview-price']?.valueAsNumber;
    const quantity = form.elements.quantity;
    const total = price * quantity.valueAsNumber;
    const valid = quantity.validity.valid && form.elements['preview-price']?.validity.valid !== false;
    form.querySelector('[data-preview-total]').textContent = valid && total > 0 ? won(total) + ' ·' : '';
    form.querySelector('#product-feedback').textContent = '';
  }
  // Hover and keyboard focus preview a photo without changing the cart selection.
  let pinnedColor = '';
  function showColor(label) {
    const product = getListing(productDialog.dataset.productId);
    const photo = productDialog.querySelector('.product-dialog-image img');
    if (!photo || !product?.discColors) return;
    const noPhoto = !product.colorImages[label] && Object.keys(product.limitedColors || {}).some(name => window.discColorName(name) === label);
    const note = productDialog.querySelector('.product-colors p');
    if (note) {
      note.dataset.originalText ??= note.textContent;
      note.textContent = noPhoto ? `${label} 색상은 별도 사진이 없어 대표 사진을 표시합니다.` : note.dataset.originalText;
    }
    const charged = product.id === 'k-10-jawz-glow' && label === 'Glow';
    const src = charged ? chargedJawzPhoto : product.colorImages[label] || product.image;
    if (photo.getAttribute('src') !== src) photo.src = src;
    photo.alt = [`Hyperflite ${product.name}`, charged ? '발광 예시' : !noPhoto && label].filter(Boolean).join(' ');
  }
  function pinColor(label) {
    pinnedColor = label;
    showColor(label);
    productDialog.querySelectorAll('.guide-swatch').forEach(swatch => {
      swatch.setAttribute('aria-pressed', String(swatch.getAttribute('aria-label') === label));
    });
  }
  for (const type of ['pointerover', 'focusin', 'pointerout', 'focusout']) {
    productGrid?.addEventListener(type, event => {
      const card = event.target.closest('.product-image-button[data-product="k-10-jawz-glow"]');
      if (!card || event.pointerType === 'touch' || card.contains(event.relatedTarget)) return;
      const photo = card.querySelector('img');
      const charged = type === 'pointerover' || type === 'focusin';
      photo.src = charged ? chargedJawzPhoto : getListing('k-10-jawz-glow').image;
    });
    productDialog?.addEventListener(type, event => {
      const swatch = event.target.closest('.guide-swatch');
      if (!swatch || event.pointerType === 'touch') return;
      const entering = type === 'pointerover' || type === 'focusin';
      showColor(entering ? swatch.getAttribute('aria-label') : pinnedColor);
    });
  }
  productDialog?.addEventListener('click', event => {
    const swatch = event.target.closest('.guide-swatch');
    if (!swatch) return;
    const label = swatch.getAttribute('aria-label');
    // Touch users can tap the same Glow swatch again to return to the daylight shot.
    if (productDialog.dataset.productId === 'k-10-jawz-glow' && pinnedColor === label) {
      pinColor('');
      return;
    }
    pinColor(label);
    const select = productDialog.querySelector('.preview-options select[name="color"]');
    if (!select) return;
    const option = Array.from(select.options).find(item => item.text === label);
    if (!option) {
      select.value = '';
      productDialog.querySelector('#product-feedback').textContent = '등록된 색상만 장바구니에 담을 수 있어요.';
      return;
    }
    select.value = option.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
  productDialog?.addEventListener('input', refreshPreviewTotal);
  productDialog?.addEventListener('change', event => {
    refreshPreviewTotal();
    if (event.target.matches('#product-color')) {
      pinColor(event.target.value ? event.target.selectedOptions[0].text : '');
    }
  });

  function proceedPurchase(form) {
    if (previewBasket) app.cart.addProductToCart(form, productDialog);
    else purchase.submit(form, productDialog);
  }
  function openProduct(id) {
    const product = getListing(id);
    if (!product || !productDialog || !productDialogContent) return;

    if (purchase.redirectTestProduct(product)) return;
    productDialog.dataset.productId = id;
    closeDialog(searchDialog);
    productDialogContent.innerHTML = view.dialog(purchase.details(product));
    productDialog.setAttribute('aria-labelledby', 'product-title');
    // Open on the daylight photo. Hover, focus or tap Glow to see the charged disc.
    pinColor(product.colors?.length === 1 && id !== 'k-10-jawz-glow' ? product.colors[0].label : '');
    refreshPreviewTotal();
    openDialog(productDialog);
    productDialog.scrollTop = 0;
  }

  function refreshAvailability() {
    const activeId = document.activeElement?.closest('[data-product], [data-stock-request]')?.dataset;
    renderProducts(app.router.parseRoute().route === 'shop' ? app.router.parseRoute().sub : '');
    if (productDialog?.open && productDialog.dataset.productId) openProduct(productDialog.dataset.productId);
    else if (activeId) {
      const id = activeId.stockRequest || activeId.product;
      const buttons = document.querySelectorAll('[data-stock-request], [data-product]');
      Array.from(buttons).find(button => button.dataset.stockRequest === id || button.dataset.product === id)?.focus({ preventScroll: true });
    }
  }
  return { renderShopNavigation, renderProducts, openProduct, refreshAvailability, proceedPurchase };
};

modules.comparison = function(app) {

  const content = document.querySelector('#compare-content');
  if (!content) return { clear() {}, select() {}, renderComparison() {}, renderCompareControls() {} };
  const count = document.querySelector('#compare-count');
  const differenceToggle = document.querySelector('#compare-differences');
  const products = app.catalog.products;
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
  function clear() {
    selectors.forEach((select) => { select.value = ''; });
    updateComparison();
  }
  differenceToggle.addEventListener('change', updateComparison);
  const scrollArea = content.querySelector('.compare-scroll');
  const hint = content.querySelector('.compare-scroll-hint');
  new ResizeObserver(() => {
    hint.hidden = scrollArea.scrollWidth <= scrollArea.clientWidth + 1;
  }).observe(scrollArea);
  updateComparison();

  return { clear, renderComparison: updateComparison, renderCompareControls() {}, select() {} };
};

modules.clubs = function (app) {
  const { arrow } = app.ui;
  const clubRegion = document.querySelector('#club-region');
  const clubLocality = document.querySelector('#club-locality');
  const clubActivity = document.querySelector('#club-activity');
  const clubSearch = document.querySelector('#club-search');
  const clubList = document.querySelector('#club-list');
  const clubCount = document.querySelector('#club-count');
  // Activity cities are selectable even before a club registers. Districts are not listed.
  const clubCities = {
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

  const clubRegions = Object.keys(clubCities);
  const regionLabel = (region) => region === '경기' ? '경기·인천' : region;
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
      const regionGroup = club.regionGroup || clubRegions.find((name) => clubCities[name].includes(city));
      const activities = Array.isArray(club.activities)
        ? club.activities.filter((item) => typeof item === 'string' && item.trim()).map((item) => item.trim())
        : [];
      return { ...club, city, regionGroup, activities };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'ko-KR'));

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
    if (clubActivity) {
      const fields = new Set(clubs.flatMap((club) => club.activities));
      clubActivity.replaceChildren(new Option('전체 분야', 'all'), ...Array.from(fields, (field) => new Option(field, field)));
    }
    updateClubLocalities();
  }

  function updateClubLocalities() {
    if (!clubRegion || !clubLocality) return;
    const region = clubRegion.value;
    clubLocality.replaceChildren(new Option('전체 도시', 'all'));
    for (const name of region === 'all' ? clubRegions : [region]) {
      const group = region === 'all' ? document.createElement('optgroup') : clubLocality;
      if (group !== clubLocality) {
        group.label = regionLabel(name);
        clubLocality.append(group);
      }
      group.append(...clubCities[name].map((city) => new Option(city, city)));
    }
    clubLocality.value = 'all';
  }

  function addClubField(list, label, value) {
    if (!value) return;
    const term = document.createElement('dt');
    term.textContent = label;
    const detail = document.createElement('dd');
    detail.append(value);
    list.append(term, detail);
  }

  function renderClubs() {
    if (!clubList) return;
    const region = clubRegion?.value || 'all';
    const query = (clubSearch?.value || '').trim().toLocaleLowerCase('ko-KR');
    const matches = clubs.filter((club) => {
      if (region !== 'all' && club.regionGroup !== region) return false;
      if (clubLocality && clubLocality.value !== 'all' && club.city !== clubLocality.value) return false;
      if (clubActivity && clubActivity.value !== 'all' && !club.activities.includes(clubActivity.value)) return false;
      const formerName = club.city === '광주특별시' ? '광주광역시 전남광주통합특별시' : '';
      return [club.name, club.city, formerName, club.regionGroup, club.description, ...club.activities].filter(Boolean).join(' ').toLocaleLowerCase('ko-KR').includes(query);
    });
    if (clubCount) clubCount.textContent = `${matches.length}개 클럽`;
    clubList.replaceChildren();
    const sampleNote = document.querySelector('#club-sample-note');
    if (sampleNote) sampleNote.hidden = !clubs.some((club) => club.isSample === true);
    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'club-empty';
      const title = document.createElement('h3');
      title.textContent = clubs.length ? '검색 조건에 맞는 클럽이 없어요' : '클럽 정보를 준비하고 있어요';
      const description = document.createElement('p');
      description.textContent = clubs.length ? '지역, 활동 분야 또는 검색어를 바꿔 보세요.' : '확인된 국내 디스크도그 클럽 정보를 이곳에 소개할 예정입니다.';
      empty.append(title, description);
      if (clubs.length) {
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
        const hint = document.createElement('span');
        hint.textContent = '클럽 로고';
        placeholder.append(team, hint);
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
      const heading = document.createElement('div');
      heading.className = 'club-identity';
      if (club.regionGroup) {
        const area = document.createElement('span');
        area.className = 'club-region';
        area.textContent = regionLabel(club.regionGroup);
        heading.append(area);
      }
      const name = document.createElement('h3');
      name.textContent = club.name;
      if (club.isSample === true) {
        const badge = document.createElement('span');
        badge.className = 'club-sample-badge';
        badge.textContent = '샘플';
        name.append(badge);
      }
      heading.append(name);
      body.append(heading);
      const facts = document.createElement('dl');
      facts.className = 'club-facts';
      addClubField(facts, '활동 지역', club.city);
      if (typeof club.description === 'string' && club.description.trim()) {
        const introduction = document.createDocumentFragment();
        for (const paragraph of club.description.trim().split('\n')) {
          const line = document.createElement('p');
          line.textContent = paragraph;
          introduction.append(line);
        }
        addClubField(facts, '소개', introduction);
      }
      addClubField(facts, '교육 분야', club.activities.join(' · '));
      const channels = Array.isArray(club.channels) ? club.channels : [{ url: club.url }];
      const linksByLabel = new Map();
      for (const channel of channels) {
        const clubUrl = safeUrl(channel?.url);
        if (!clubUrl) continue;
        const link = document.createElement('a');
        link.href = clubUrl;
        link.className = 'club-channel';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const profile = clubUrl.match(/^https:\/\/(?:www\.)?instagram\.com\/([\w.]+)\/?$/i);
        link.textContent = profile ? '@' + profile[1] : new URL(clubUrl).hostname;
        if (profile) {
          link.classList.add('club-instagram');
          link.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true"><use href="#instagram"/></svg>');
        }
        const label = channel.label || (profile ? '인스타그램' : '홈페이지');
        const role = channel.label ? channel.label + ' ' : '';
        link.setAttribute('aria-label', club.name + ' ' + role + (profile ? '인스타그램 ' : '') + link.textContent + ' (새 창)');
        link.insertAdjacentHTML('beforeend', arrow);
        if (!linksByLabel.has(label)) linksByLabel.set(label, []);
        linksByLabel.get(label).push(link);
      }
      for (const [label, links] of linksByLabel) {
        if (links.length === 1) {
          addClubField(facts, label, links[0]);
          continue;
        }
        const group = document.createElement('span');
        group.className = 'club-channels';
        group.append(...links);
        addClubField(facts, label, group);
      }
      if (facts.childElementCount) body.append(facts);
      card.append(body);
      clubList.append(card);
    });
  }

  return { initializeClubRegions, updateClubLocalities, renderClubs };
};

modules.search = function (app) {
  const { listings: products, productVisual } = app.catalog;
  const { arrow } = app.ui;
  const searchInput = document.querySelector('#search-input');
  const searchResults = document.querySelector('#search-results');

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
        <span class="search-result-copy"><strong>${product.name}</strong><span>${product.catalogOnly || product.isGoods ? product.material : `${product.material} · ${product.size} / ${product.weight}`}</span></span>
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

  return { renderSearch, resetSearch };
};

modules.shell = function (app) {
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const mobileMenuDialog = document.querySelector('#mobile-menu-dialog');
  const compactNavigation = window.matchMedia('(max-width: 1100px)');
  let menuScrollPosition = 0;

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

  return { updateDialogState, closeDialog, openDialog, resetMobileSubmenus, setMobileMenu, closeMegaMenus, toggleMegaMenu };
};

modules.photos = function (app) {
  const dialog = document.getElementById('competition-photo-dialog');
  const communityGrid = document.querySelector('.community-photo-grid');

  // The community archive retains its order when the home selection changes.
  function renderGallery() {
    if (!communityGrid || communityGrid.childElementCount) return;
    const archive = document.getElementById('community-photos');
    archive.content.querySelectorAll('img').forEach((photo) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.style.setProperty('--ratio', photo.getAttribute('width') / photo.getAttribute('height'));
      button.append(photo.cloneNode(false));
      communityGrid.append(button);
    });
  }

  if (dialog) {
    const preview = dialog.querySelector('img');
    const counter = dialog.querySelector('output');
    let photoButtons = [];
    let photoIndex = 0;
    function showPhoto(index) {
      photoIndex = (index + photoButtons.length) % photoButtons.length;
      const image = photoButtons[photoIndex].querySelector('img');
      preview.src = image.src;
      preview.alt = image.alt;
      counter.value = dialog.hasAttribute('data-community') ? '' : `${photoIndex + 1} / ${photoButtons.length}`;
    }
    for (const grid of [document.querySelector('.competition-photo-grid'), communityGrid]) {
      grid?.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        photoButtons = Array.from(grid.querySelectorAll('button'));
        dialog.setAttribute('aria-label', grid === communityGrid ? '갤러리 사진 크게 보기' : '대회 현장 사진 크게 보기');
        dialog.toggleAttribute('data-community', grid === communityGrid);
        showPhoto(photoButtons.indexOf(button));
        app.shell.openDialog(dialog);
      });
    }
    dialog.querySelector('[data-photo-prev]').addEventListener('click', () => showPhoto(photoIndex - 1));
    dialog.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(photoIndex + 1));
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    });
  }

  return { dialog, renderGallery };
};

modules.router = function (app) {
  const { routes, aliases } = app.config;
  const { renderProducts } = app.shop;
  const { closeMegaMenus, setMobileMenu, closeDialog } = app.shell;
  const designContent = document.querySelector('.brand-design-inner');
  const designHeading = document.querySelector('#brand-design-title');
  const shopMenu = window.SHOP_MENU || [];
  const shopHref = series => '#shop/family/' + series.id;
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
        const sub = ['signup-event', 'club-registration'].includes(path) ? path : '';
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
      if (designContent && designHeading && (route === 'brand' || route === 'guide')) {
        const destination = document.getElementById(`${route}-design`);
        if (destination && designContent.parentElement !== destination) {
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
        document.querySelectorAll('[data-notice-view]').forEach((view) => {
          view.hidden = view.dataset.noticeView !== sub;
          if (!view.hidden) pageHeading = view.querySelector('h1');
        });
      } else if (route === 'clubs') {
        pageHeading = document.getElementById('clubs-title');
      } else if (route === 'community') {
        app.photos.renderGallery();
        pageHeading = document.getElementById('gallery-title');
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

  return { parseRoute, renderRoute };
};

modules.bindEvents = function (app) {
  const { routes, aliases } = app.config;
  const { getProduct } = app.catalog;
  const { normalizeQuantity, renderCart, changeCartQuantity } = app.cart;
  const { openProduct } = app.shop;
  const { renderComparison } = app.comparison;
  const { renderClubs, updateClubLocalities } = app.clubs;
  const { renderSearch, resetSearch } = app.search;
  const { updateDialogState, closeDialog, openDialog, resetMobileSubmenus, setMobileMenu, closeMegaMenus, toggleMegaMenu } = app.shell;
  const { renderRoute } = app.router;
  const searchDialog = document.querySelector('#search-dialog');
  const searchInput = document.querySelector('#search-input');
  const cartDialog = document.querySelector('#cart-dialog');
  const cartContent = document.querySelector('#cart-content');
  const productDialog = document.querySelector('#product-dialog');
  const inquiryDialog = document.querySelector('#inquiry-dialog');
  const clubRegion = document.querySelector('#club-region');
  const clubLocality = document.querySelector('#club-locality');
  const clubActivity = document.querySelector('#club-activity');
  const clubSearch = document.querySelector('#club-search');
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const mobileMenuDialog = document.querySelector('#mobile-menu-dialog');
  const compactNavigation = window.matchMedia('(max-width: 1100px)');
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-clear-comparison]')) {
      app.comparison.clear();
      return;
    }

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

    const productButton = target.closest('[data-product]');
    if (productButton) {
      openProduct(productButton.dataset.product);
      return;
    }

    if (target.closest('[data-open-search]')) {
      setMobileMenu(false);
      renderSearch();
      openDialog(searchDialog);
      searchInput?.focus();
      return;
    }

    if (target.closest('[data-open-inquiry]')) {
      openDialog(inquiryDialog);
      return;
    }

    if (target.closest('[data-open-cart]') || (previewBasket && target.closest('.hf-delivery__link'))) {
      event.preventDefault();
      renderCart();
      openDialog(cartDialog);
      cartDialog.scrollTop = 0;
      return;
    }

    const quantityStep = target.closest('[data-quantity-step]');
    if (quantityStep) {
      const input = document.querySelector('#product-quantity');
      if (input) input.value = String(normalizeQuantity(normalizeQuantity(input.value) + Number(quantityStep.dataset.quantityStep)));
      if (input) input.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }

    const cartStep = target.closest('[data-cart-step]');
    if (cartStep) {
      app.cart.step(cartStep.dataset.cartStep, cartStep.dataset.step);
      return;
    }

    const removeCart = target.closest('[data-remove-cart]');
    if (removeCart) {
      app.cart.remove(removeCart.dataset.removeCart);
      (cartContent?.querySelector('[data-remove-cart], a') || cartDialog?.querySelector('[data-close-dialog]'))?.focus();
      return;
    }

    if (target.closest('[data-clear-cart]')) {
      app.cart.clear();
      cartContent?.querySelector('a')?.focus();
      return;
    }

    if (target.closest('[data-reset-clubs]')) {
      if (clubRegion) clubRegion.value = 'all';
      updateClubLocalities();
      if (clubActivity) clubActivity.value = 'all';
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

  [productDialog, searchDialog, cartDialog, inquiryDialog, app.photos.dialog].forEach((dialog) => {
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
  clubRegion?.addEventListener('change', () => { updateClubLocalities(); renderClubs(); });
  clubLocality?.addEventListener('change', renderClubs);
  clubActivity?.addEventListener('change', renderClubs);
  clubSearch?.addEventListener('input', renderClubs);
  clubSearch?.closest('form')?.addEventListener('submit', (event) => event.preventDefault());

  document.addEventListener('submit', (event) => {
    if (event.target instanceof HTMLFormElement && event.target.id === 'product-options-form') {
      event.preventDefault();
      app.shop.proceedPurchase(event.target);
    }
  });

  document.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (input.id === 'product-quantity') input.value = String(normalizeQuantity(input.value));
    if (input.hasAttribute('data-cart-quantity')) changeCartQuantity(input.dataset.cartQuantity, input.value);
    if (input.hasAttribute('data-compare') && getProduct(input.dataset.compare)) {
      app.comparison.select(input.dataset.compare, input.checked);
    }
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
  window.addEventListener('storage', (event) => { app.cart.sync(event); });

  document.querySelector('#compare-differences')?.addEventListener('change', renderComparison);
};

// Custom blanks have fewer color options than retail discs.
modules.customDiscs = function (app) {
  const panel = document.querySelector('.custom-discs');
  const preview = document.querySelector('#inquiry-dialog');
  if (!panel || !preview) return;
  const model = panel.querySelector('#custom-model');
  const colors = panel.querySelector('#custom-colors');
  const foil = panel.querySelector('#custom-foil');
  const config = panel.querySelector('.custom-config');
  if (!model || !colors || !foil || !config) return;
  const photo = config.querySelector('.custom-disc img');
  const colorNote = config.querySelector('.custom-color-note');
  const defaultNote = colorNote.textContent;
  const design = config.querySelector('.custom-design');
  const designNote = design.querySelector('#custom-design-note');
  const mailbox = preview.querySelector('#inquiry-to').textContent.trim();
  const mailBody = preview.querySelector('#inquiry-body');
  const copyStatus = preview.querySelector('#inquiry-status');
  const colorNames = {
    orange: 'Orange', pink: 'Pink', yellow: 'Yellow', white: 'White',
    black: 'Black', blue: 'Blue', red: 'Red',
  };
  const options = {
    'k-10': {
      imprint: 4.75,
      photos: {
        orange: 'assets/shop/custom/k-10-cs-orange.webp',
        pink: 'assets/shop/custom/k-10-cs-pink.webp',
        yellow: 'assets/shop/custom/k-10-cs-yellow.webp',
        white: 'assets/shop/custom/k-10-cs-white.webp',
        black: 'assets/shop/custom/k-10-cs-black.webp',
      },
    },
    'z-disc': {
      imprint: 4.75,
      photos: {
        blue: 'assets/shop/custom/z-disc-cs-blue.webp',
        red: 'assets/shop/custom/z-disc-cs-red.webp',
        white: 'assets/shop/custom/z-disc-cs-white.webp',
      },
    },
    pup: {
      imprint: 3.75,
      photos: {
        orange: 'assets/shop/custom/pup-cs-orange.webp',
        pink: 'assets/shop/custom/pup-cs-pink.webp',
        yellow: 'assets/shop/custom/pup-cs-yellow.webp',
        white: 'assets/shop/custom/pup-cs-white.webp',
        black: 'assets/shop/custom/pup-cs-black.webp',
      },
    },
    'z-pup': {
      imprint: 3.75,
      photos: {
        blue: 'assets/shop/custom/z-pup-cs-blue.webp',
        red: 'assets/shop/custom/z-pup-cs-red.webp',
        white: 'assets/shop/custom/z-pup-cs-white.webp',
      },
    },
  };

  for (const [family, option] of Object.entries(options)) {
    option.disc = app.catalog.listings.find(p => p.family === family && p.formulation === 'competition-standard');
    // Only offer models currently listed in the Korean SHOP.
    if (!option.disc) continue;
    model.add(new Option(option.disc.name, family));
  }

  function showDiscPhoto(color) {
    const { photos, disc } = options[model.value];
    if (photo.getAttribute('src') !== photos[color]) {
      photo.src = photos[color];
      photo.alt = 'Hyperflite ' + disc.name + ' ' + colorNames[color];
    }
    config.dataset.blank = color;
  }

  function updatePreview() {
    const { disc } = options[model.value];
    const color = colors.querySelector('input:checked').value;
    showDiscPhoto(color);
    config.dataset.model = model.value;
    config.dataset.foil = foil.value;
    const similarColor = color === foil.value || (color === 'white' && foil.value === 'silver');
    colorNote.classList.toggle('is-similar', similarColor);
    colorNote.textContent = similarColor
      ? '원반과 인쇄 색상이 비슷해 로고가 잘 보이지 않을 수 있습니다.'
      : defaultNote;
    const needsDesign = design.querySelector('input:checked').value === 'service';
    designNote.textContent = needsDesign
      ? '디자인 비용과 작업 기간은 견적에 별도로 안내합니다.'
      : '인쇄용 AI, EPS, PDF 파일은 주문 확정 후 보내 주세요.';
    updateInquiry(disc.name, colorNames[color], foil.selectedOptions[0].text, needsDesign);
  }

  function updateInquiry(modelName, discColor, inkColor, needsDesign) {
    const subject = '[커스텀 원반 견적 문의] ' + modelName;
    const body = [
      '안녕하세요. 커스텀 원반 견적을 요청합니다.', '',
      '원반 모델　' + modelName,
      '원반 색상　' + discColor,
      '로고 인쇄 색상　' + inkColor,
      '로고 준비 방법　' + (needsDesign ? '디자인 의뢰' : '파일 직접 제공'), '',
      '색상별 수량　',
      '문의 사항　',
    ].join('\r\n');
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    preview.querySelector('#inquiry-gmail').href =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(mailbox)}&su=${encodedSubject}&body=${encodedBody}`;
    preview.querySelector('#inquiry-compose').href =
      `mailto:${mailbox}?subject=${encodedSubject}&body=${encodedBody}`;
    preview.querySelector('#inquiry-subject').textContent = subject;
    mailBody.textContent = body;
  }

  preview.querySelector('#inquiry-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mailBody.textContent);
      copyStatus.textContent = '메일 본문을 복사했습니다.';
    } catch {
      window.getSelection()?.selectAllChildren(mailBody);
      copyStatus.textContent = '선택한 본문을 직접 복사해 주세요.';
    }
  });
  preview.addEventListener('close', () => { copyStatus.textContent = ''; });

  function changeModel() {
    const { photos, imprint, disc } = options[model.value];
    const previous = colors.querySelector('input:checked')?.value;
    const selected = photos[previous] ? previous : Object.keys(photos)[0];
    colors.replaceChildren();
    for (const key of Object.keys(photos)) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'custom-color';
      input.value = key;
      input.checked = key === selected;
      label.dataset.blank = key;
      label.append(input, colorNames[key]);
      colors.append(label);
    }
    const cm = imprint * 2.54;
    config.style.setProperty('--print-width', (cm / parseFloat(disc.size) * 100) + '%');
    panel.querySelector('#custom-imprint-size').textContent = `인쇄 지름 약 ${cm.toFixed(1)} cm (${imprint}″)`;
    panel.querySelector('#custom-disc-size').textContent = `원반 지름 ${disc.size} · 무게 약 ${disc.weight}`;
    updatePreview();
  }

  if (!model.options.length) return;
  model.addEventListener('change', changeModel);
  for (const type of ['pointerover', 'focusin', 'pointerout', 'focusout']) {
    colors.addEventListener(type, event => {
      const swatch = event.target.closest('label[data-blank]');
      if (!swatch || event.pointerType === 'touch' || swatch.contains(event.relatedTarget)) return;
      const entering = type === 'pointerover' || type === 'focusin';
      showDiscPhoto(entering ? swatch.dataset.blank : colors.querySelector('input:checked').value);
    });
  }
  colors.addEventListener('change', updatePreview);
  foil.addEventListener('change', updatePreview);
  design.addEventListener('change', updatePreview);
  changeModel();
};

function initialize() {
  const app = { components: modules.components(), config: modules.config(), ui: modules.ui(), commerce: modules.commerce() };
  app.restock = modules.restock(app);
  for (const name of ['catalog', 'shell', 'requests', 'cart', 'shop', 'comparison', 'clubs', 'photos', 'search', 'router']) {
    app[name] = modules[name](app);
  }
  if (document.getElementById('inquiry-dialog')) modules.customDiscs(app);
  modules.bindEvents(app);
  app.shop.renderShopNavigation();
  app.shell.setMobileMenu(false);
  app.shop.renderProducts();
  app.search.renderSearch();
  app.cart.renderCart();
  app.comparison.renderCompareControls();
  app.comparison.renderComparison();
  app.clubs.initializeClubRegions();
  app.clubs.renderClubs();
  app.router.renderRoute(true);
  if (!previewBasket) app.requests.initialize();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize, { once: true });
} else {
  initialize();
}

document.addEventListener('DOMContentLoaded', function () {
/* Korea's November–February winter feature replaces the regular X-Comp card. */
(() => {
  const monthInKorea = Number(new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
  }).format(new Date()));
  if (monthInKorea >= 3 && monthInKorea <= 10) return;

  const regularCard = document.querySelector('.home-disc-grid [data-product="k-10-x-comp"]');
  const winterCard = document.getElementById('home-winter-disc');
  if (regularCard && winterCard) regularCard.replaceWith(winterCard.content.cloneNode(true));
})();

});

(() => {
  if (!('IntersectionObserver' in window)) return;
  // Opt in before first paint. Without this script the content stays visible.
  document.documentElement.setAttribute('data-section-motion', '');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.toggleAttribute('data-entered', isIntersecting);
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-entrance]').forEach(group => observer.observe(group));
  }, { once: true });
})();

document.addEventListener('DOMContentLoaded', function () {
(() => {
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  const mix = (a, b, amount) => a + (b - a) * amount;

  function randomForPhoto(image) {
    const name = (image.currentSrc || image.src).split('/').pop();
    let seed = 2166136261;
    for (let i = 0; i < name.length; i++) seed = Math.imul(seed ^ name.charCodeAt(i), 16777619);
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function noiseLayer(width, height, spacing, random) {
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const values = Float32Array.from({length: cols * rows}, random);
    return (x, y) => {
      const gx = x / spacing;
      const gy = y / spacing;
      const left = Math.floor(gx);
      const top = Math.floor(gy);
      const position = top * cols + left;
      const across = smooth(gx - left);
      return mix(
        mix(values[position], values[position + 1], across),
        mix(values[position + cols], values[position + cols + 1], across),
        smooth(gy - top)
      );
    };
  }

  function createMist(width, height, image) {
    const mask = document.createElement('canvas');
    // One grain spans roughly 1.35 CSS pixels, independent of screen density.
    mask.width = Math.max(1, Math.ceil(width / 1.35));
    mask.height = Math.max(1, Math.ceil(height / 1.35));
    const context = mask.getContext('2d');
    const pixels = context.createImageData(mask.width, mask.height);
    const onset = new Uint8Array(mask.width * mask.height);
    const alpha = new Uint8ClampedArray(256);
    const random = randomForPhoto(image);
    const shorter = Math.min(mask.width, mask.height);
    const wide = noiseLayer(mask.width, mask.height, Math.max(8, shorter * .34), random);
    const fine = noiseLayer(mask.width, mask.height, Math.max(4, shorter * .12), random);
    const feather = Math.max(1, shorter * .15);

    for (let y = 0; y < mask.height; y++) {
      for (let x = 0; x < mask.width; x++) {
        const edge = Math.min(x, y, mask.width - 1 - x, mask.height - 1 - y);
        const veil = 1 - smooth(Math.min(1, edge / feather));
        // Broad pockets of mist resolve at different times. Individual grains
        // stay anchored so the transitions do not sparkle or flicker.
        const threshold = wide(x, y) * .37 + fine(x, y) * .16 + random() * .32 + veil * .19;
        onset[y * mask.width + x] = Math.round(255 * threshold);
      }
    }

    return function paint(contextOut, progress, outputWidth, outputHeight) {
      const time = progress + .09 * Math.sin(progress * Math.PI * 2);
      for (let i = 0; i < alpha.length; i++) {
        alpha[i] = 255 * smooth(clamp((1.27 * time - i / 255) / .27));
      }
      const data = pixels.data;
      for (let i = 0, a = 3; i < onset.length; i++, a += 4) data[a] = alpha[onset[i]];
      context.putImageData(pixels, 0, 0);
      // Compose with a generated alpha mask only. Local files and remote photos
      // work without ever reading pixels from the photograph.
      contextOut.globalCompositeOperation = 'destination-in';
      contextOut.drawImage(mask, 0, 0, outputWidth, outputHeight);
      contextOut.globalCompositeOperation = 'source-over';
    };
  }

  window.createReviewPhotoDots = function createReviewPhotoDots(canvas, image) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('A 2D canvas is required for photo mist.');
    let mist;
    let width = 0;
    let height = 0;
    let lastProgress;

    return function draw(progress) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const t = clamp(progress);
      const displayDensity = window.devicePixelRatio || 1;
      const density = t === 1 ? displayDensity : Math.min(displayDensity, 1.25);
      const pixelWidth = Math.max(1, Math.round(w * density));
      const pixelHeight = Math.max(1, Math.round(h * density));
      if (w !== width || h !== height) {
        width = w;
        height = h;
        mist = undefined;
        lastProgress = undefined;
      }
      if (pixelWidth !== canvas.width || pixelHeight !== canvas.height) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        lastProgress = undefined;
      }
      if (t === lastProgress) return;
      lastProgress = t;
      context.clearRect(0, 0, pixelWidth, pixelHeight);
      if (t === 0) return;
      context.drawImage(image, 0, 0, pixelWidth, pixelHeight);
      if (t === 1) return;
      if (!mist) mist = createMist(width, height, image);
      mist(context, t, pixelWidth, pixelHeight);
    };
  };
})();

});

document.addEventListener('DOMContentLoaded', function () {
(() => {
  const section = document.querySelector('.home-reviews');
  const viewport = section?.querySelector('.review-viewport');
  const collage = viewport?.querySelector('.review-collage');
  const frames = [...(collage?.querySelectorAll('.review-photo-frame') || [])];
  if (frames.length !== 2 || !window.createReviewPhotoDots || !Element.prototype.animate ||
      !window.IntersectionObserver || !window.ResizeObserver) return;

  const reviews = [...collage.querySelectorAll('.review-card')];
  const photos = [...collage.querySelectorAll('.review-photo')];
  if (!reviews.length || !photos.length) return;
  const slots = frames.map(frame => ({frame, canvas: frame.querySelector('canvas'), photo: null}));
  let photoSlots = slots.slice(0, 1);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reviewFadeMs = 500;
  const wideScreen = matchMedia('(min-width: 1200px)');
  const range = (min, max) => min + Math.random() * (max - min);
  const px = n => n.toFixed(2) + 'px';
  const failedPhotos = new Set();

  let visible = false;
  let renderFailed = false;
  let stage;
  let layoutFrame = 0;
  let sizeKey = '';
  let activeReviews = [];
  let cardsOnRight = Math.random() < .5;
  let heldReview;
  let lastReviewPosition;
  let lastPhotoPosition;
  let lastPhoto;
  let sceneClosing = false;
  let nextArrival = 0;
  let animationFrame = 0;
  let timer = 0;
  let accumulated = 0;
  let started = null;

  function deck(items) {
    let pending = [];
    return (previous, exclude = []) => {
      if (!pending.length) {
        pending = items.filter(item => !failedPhotos.has(item));
        for (let i = pending.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pending[i], pending[j]] = [pending[j], pending[i]];
        }
      }
      const index = pending.findIndex(item => item !== previous && !exclude.includes(item));
      if (index >= 0) return pending.splice(index, 1)[0];
      const alternative = pending.findIndex(item => !exclude.includes(item));
      if (alternative >= 0) return pending.splice(alternative, 1)[0];
      return null;
    };
  }
  const nextPhoto = deck(photos);
  const nextReview = deck(reviews);

  function reviewWidth(item) {
    const long = item.querySelector('.review-body p + p');
    const w = stage.w;
    if (w < 500) return Math.round(w * (long ? .96 : .83));
    if (w < 800) return Math.round(Math.min(long ? 455 : 370, w * (long ? .61 : .51)));
    return Math.round(Math.min(long ? 480 : 404, w * (long ? .45 : .36)));
  }

  function randomPosition(w, h, previous) {
    // Vary the corner and its inset; leave a continuous field for a large photograph.
    const inset = stage.w < 500 ? .075 : .18;
    const edge = () => Math.random() < .5 ? range(0, inset) : range(1 - inset, 1);
    const candidate = () => ({x: edge() * Math.max(0, stage.w - w), y: edge() * Math.max(0, stage.h - h)});
    const a = candidate();
    if (!previous) return a;
    const b = candidate();
    const distance = pos => Math.hypot((pos.x + w / 2) / stage.w - previous.x, (pos.y + h / 2) / stage.h - previous.y);
    return distance(a) > distance(b) ? a : b;
  }

  function reviewPath(item, row) {
    const w = item.offsetWidth;
    const h = item.offsetHeight;
    const paired = row !== undefined;
    const halfHeight = (stage.h - 20) / 2;
    const dx = Math.min(stage.w - w, range(.045, .095) * stage.w, paired ? 46 : 120);
    const dy = Math.min((paired ? halfHeight : stage.h) - h, range(.05, .09) * stage.h, stage.w < 500 ? 34 : 75);
    let place;
    if (paired) {
      const inset = range(0, stage.w * .025);
      place = {
        x: cardsOnRight ? stage.w - w - dx - inset : inset,
        y: row * (halfHeight + 20) + range(0, Math.max(0, halfHeight - h - dy))
      };
    } else {
      place = randomPosition(w + dx, h + dy, lastReviewPosition);
    }
    const forwardX = Math.random() < .5;
    const forwardY = Math.random() < .5;
    const driftX = forwardX ? dx : -dx;
    const driftY = forwardY ? dy : -dy;
    lastReviewPosition = {x: (place.x + (w + dx) / 2) / stage.w, y: (place.y + (h + dy) / 2) / stage.h};
    item.style.setProperty('--item-x', px(place.x + (forwardX ? 0 : dx)));
    item.style.setProperty('--item-y', px(place.y + (forwardY ? 0 : dy)));
    return {reserve: {...place, w: w + dx, h: h + dy}, driftX, driftY};
  }

  function clearReviews() {
    for (const {item, animation} of activeReviews) {
      animation.onfinish = null;
      animation.cancel();
      item.removeAttribute('tabindex');
      item.removeAttribute('data-motion-slot');
    }
    heldReview = null;
    activeReviews = [];
  }

  // Adjacent edges stay separate. Only the four corners can tuck behind another item.
  function openAreas(areas, box) {
    const insetX = Math.min(130, box.w * .23);
    const insetY = Math.min(82, box.h * .23);
    const right = box.x + box.w;
    const bottom = box.y + box.h;
    const result = [];
    for (const area of areas) {
      const x2 = area.x + area.w;
      const y2 = area.y + area.h;
      if (box.x >= x2 || right <= area.x || box.y >= y2 || bottom <= area.y) {
        result.push(area);
        continue;
      }
      function add(x1, y1, endX, endY) {
        const x = Math.max(x1, area.x), y = Math.max(y1, area.y);
        const w = Math.min(x2, endX) - x, h = Math.min(y2, endY) - y;
        if (w > 0 && h > 0) result.push({x, y, w, h});
      }
      add(area.x, area.y, box.x - 6, y2);
      add(right + 6, area.y, x2, y2);
      add(area.x, area.y, x2, box.y - 6);
      add(area.x, bottom + 6, x2, y2);
      add(area.x, area.y, box.x + insetX, box.y + insetY);
      add(right - insetX, area.y, x2, box.y + insetY);
      add(area.x, bottom - insetY, box.x + insetX, y2);
      add(right - insetX, bottom - insetY, x2, y2);
    }
    return result;
  }

  function choosePhotoBox(ratio, otherBox) {
    const obstacles = activeReviews.map(review => review.reserve);
    if (otherBox) obstacles.push(otherBox);
    const areas = obstacles.reduce(openAreas, [stage]);
    const lead = !otherBox;
    const large = wideScreen.matches;
    const target = Math.min(stage.w * (large || stage.w < 500 ? .99 : .81), stage.h * ratio * (large ? .98 : .92));
    // An extra photograph can use leftover space on a large monitor. Never shrink the lead for it.
    const minimum = lead ? 2 : Math.max(300, stage.w * .24);
    let best;
    let bestScore = -1;
    for (const area of areas) {
      const maxWidth = Math.min(area.w, area.h * ratio, target);
      if (maxWidth < minimum) continue;
      for (let trial = 0; trial < 16; trial++) {
        const w = maxWidth * range(trial < 8 ? .94 : .72, trial < 8 ? 1 : .94);
        if (w < minimum) continue;
        const h = w / ratio;
        const fx = trial % 2 ? range(0, .16) : range(.84, 1);
        const fy = trial % 4 < 2 ? range(0, .16) : range(.84, 1);
        const x = area.x + fx * (area.w - w);
        const y = area.y + fy * (area.h - h);
        const box = {x, y, w, h};
        // Bound the overlap against both items so even the smaller image keeps its centre.
        if (obstacles.some(obstacle => {
          const across = Math.min(x + w, obstacle.x + obstacle.w) - Math.max(x, obstacle.x);
          const down = Math.min(y + h, obstacle.y + obstacle.h) - Math.max(y, obstacle.y);
          return across > 0 && down > 0 && (across > Math.min(w, obstacle.w) * .30 ||
            down > Math.min(h, obstacle.h) * .30);
        })) continue;
        const distance = lastPhotoPosition ? Math.hypot((x + w / 2) / stage.w - lastPhotoPosition.x,
          (y + h / 2) / stage.h - lastPhotoPosition.y) : 0;
        const score = w / target + range(0, .02) + distance * .025;
        if (score > bestScore) {
          best = box;
          bestScore = score;
        }
      }
    }
    return best;
  }

  function clearSlot(slot) {
    if (!slot.photo) return;
    slot.photo.item.removeAttribute('data-motion-slot');
    slot.frame.hidden = true;
    slot.frame.removeAttribute('data-photo-phase');
    slot.photo = null;
    if (nextArrival === Infinity) nextArrival = clock();
  }

  // One gallery clock stops when the section leaves the screen. Full photographs need no paint loop.
  const clock = () => accumulated + (started === null ? 0 : performance.now() - started);
  function cancelTick() {
    cancelAnimationFrame(animationFrame);
    clearTimeout(timer);
    animationFrame = timer = 0;
  }
  function queueTick() {
    if (!animationFrame && started !== null) animationFrame = requestAnimationFrame(tick);
  }

  function spawnPhoto(slot, now) {
    const other = slots.find(s => s !== slot)?.photo;
    const item = nextPhoto(lastPhoto, other ? [other.item] : []);
    if (!item) {
      if (other) nextArrival = Infinity;
      else fallback();
      return;
    }
    const ratio = Number(item.getAttribute('width')) / Number(item.getAttribute('height'));
    const box = choosePhotoBox(ratio, other?.box);
    if (!box) {
      if (other) nextArrival = Infinity;
      else fallback();
      return;
    }
    const gather = range(1850, 2350);
    const scatter = range(1850, 2400);
    const hold = range(4900, 6350);
    const photo = {item, box, gather, hold, scatter, born: null, draw: null};
    lastPhoto = item;
    lastPhotoPosition = {x: (box.x + box.w / 2) / stage.w, y: (box.y + box.h / 2) / stage.h};
    slot.photo = photo;
    // Erase the previous photograph before the frame reappears at a new position.
    slot.canvas.width = 1;
    slot.canvas.height = 1;
    slot.frame.style.setProperty('--item-x', px(box.x));
    slot.frame.style.setProperty('--item-y', px(box.y));
    slot.frame.style.setProperty('--item-width', px(box.w));
    slot.frame.style.setProperty('--item-height', px(box.h));
    slot.frame.dataset.photoPhase = 'loading';
    slot.frame.hidden = false;
    item.dataset.motionSlot = 'photo';
    item.loading = 'eager';
    item.decode().then(() => {
      if (slot.photo !== photo) return;
      try {
        photo.draw = window.createReviewPhotoDots(slot.canvas, item);
        photo.born = clock();
        photo.draw(0);
        queueTick();
      } catch {
        fallback();
      }
    }, () => {
      if (slot.photo !== photo) return;
      failedPhotos.add(item);
      clearSlot(slot);
      nextArrival = Math.min(nextArrival, clock());
      queueTick();
    });
    const interval = range(5100, 6450);
    // Leave room for a second photo to resolve in a longer desktop scene.
    const delay = photoSlots.length > 1 && !other ? Math.min(interval, activeReviews[0].duration * .45) : interval;
    nextArrival = now + delay;
  }

  function tick() {
    cancelTick();
    if (started === null || !activeReviews.length) return;
    const now = clock();
    let nextWake = Infinity;
    let transitioning = false;
    for (const slot of slots) {
      const photo = slot.photo;
      if (!photo?.draw) continue;
      const age = now - photo.born;
      const holdEnd = photo.gather + photo.hold;
      const end = holdEnd + photo.scatter;
      if (age >= end) {
        clearSlot(slot);
        continue;
      }
      const phase = age < photo.gather ? 'gather' : age < holdEnd ? 'hold' : 'scatter';
      try {
        if (phase === 'hold') {
          if (slot.frame.dataset.photoPhase !== 'hold') photo.draw(1);
          nextWake = Math.min(nextWake, photo.born + holdEnd);
        } else {
          const t = phase === 'gather' ? age / photo.gather : (end - age) / photo.scatter;
          photo.draw(Math.min(1, Math.max(0, t)));
          transitioning = true;
        }
        slot.frame.dataset.photoPhase = phase;
      } catch {
        fallback();
        return;
      }
    }
    if (sceneClosing && slots.every(slot => !slot.photo)) {
      showReviews(nextReview(activeReviews[0].item));
      return;
    }
    const free = photoSlots.find(slot => !slot.photo);
    if (free && !sceneClosing) {
      if (now >= nextArrival) {
        const review = activeReviews[0];
        const remaining = review.duration - review.animation.currentTime;
        // Let the current photo finish when a new one would barely start to appear.
        if (slots.some(slot => slot.photo) && review.animation.playState === 'running' && remaining < 3500) {
          nextArrival = now + Math.max(remaining, 100);
        } else {
          spawnPhoto(free, now);
        }
      }
      if (renderFailed) return;
      if (photoSlots.some(slot => !slot.photo)) nextWake = Math.min(nextWake, nextArrival);
    }
    if (transitioning) queueTick();
    else if (Number.isFinite(nextWake)) timer = setTimeout(queueTick, Math.max(16, nextWake - now));
  }

  function closeScene() {
    sceneClosing = true;
    // Finish the current dissolve from its actual opacity before placing the next scene.
    const now = clock();
    for (const slot of slots) {
      const photo = slot.photo;
      if (!photo) continue;
      if (!photo.draw) {
        clearSlot(slot);
        continue;
      }
      const age = Math.max(0, now - photo.born);
      const holdEnd = photo.gather + photo.hold;
      const progress = age < holdEnd ? Math.min(1, age / photo.gather) :
        Math.max(0, 1 - (age - holdEnd) / photo.scatter);
      photo.scatter = Math.min(photo.scatter, reviewFadeMs);
      photo.born = now - holdEnd - (1 - progress) * photo.scatter;
    }
    queueTick();
  }

  function syncReview() {
    if (sceneClosing) return;
    const focus = document.activeElement;
    const reading = heldReview || (viewport.contains(focus) && focus.matches(':focus-visible'));
    for (const {animation, duration} of activeReviews) {
      if (reading) {
        // Keep both cards legible when keyboard focus or a tap pauses the scene.
        const time = animation.currentTime || 0;
        animation.currentTime = Math.max(reviewFadeMs, Math.min(time, duration - reviewFadeMs));
      }
      if (reading || !visible || document.hidden) animation.pause();
      else if (animation.playState === 'paused') animation.play();
    }
  }

  function readingTime(item) {
    return item.querySelector('.review-body').textContent.trim().length < 120 ? 3000 : 6000;
  }

  function animateReview(item, duration, row) {
    item.dataset.motionSlot = row === 1 ? 'quote-second' : 'quote-main';
    item.tabIndex = 0;
    item.style.setProperty('--item-width', px(reviewWidth(item)));
    const {reserve, driftX, driftY} = reviewPath(item, row);
    const transform = fraction => 'translate(' + px(driftX * fraction) + ', ' + px(driftY * fraction) + ')';
    const fade = reviewFadeMs / duration;
    const animation = item.animate([
      {offset: 0, opacity: 0, transform: transform(0)},
      {offset: fade, opacity: 1, transform: transform(fade)},
      {offset: 1 - fade, opacity: 1, transform: transform(1 - fade)},
      {offset: 1, opacity: 0, transform: transform(1)},
    ], {duration, fill: 'both', easing: 'linear'});
    return {item, reserve, animation, duration};
  }

  function showReviews(first) {
    const previous = activeReviews.map(review => review.item);
    clearReviews();
    slots.forEach(clearSlot);
    const items = [first];
    const hold = readingTime(first);
    if (wideScreen.matches && reviews.length > 1) {
      // Pair pieces of similar length so each keeps its usual reading time.
      const others = reviews.filter(item => item !== first);
      const similar = others.filter(item => readingTime(item) === hold);
      const candidates = similar.length ? similar : others;
      const fresh = candidates.filter(item => !previous.includes(item));
      const pool = fresh.length ? fresh : candidates;
      items.push(pool[Math.floor(Math.random() * pool.length)]);
      cardsOnRight = !cardsOnRight;
    }
    const duration = Math.max(...items.map(readingTime)) + 2 * reviewFadeMs;
    activeReviews = items.map((item, i) => animateReview(item, duration, items.length > 1 ? i : undefined));
    sceneClosing = false;
    nextArrival = clock();
    activeReviews[0].animation.onfinish = closeScene;
    syncReview();
    queueTick();
  }

  function stop() {
    cancelTick();
    started = null;
    accumulated = 0;
    slots.forEach(clearSlot);
    clearReviews();
    section.removeAttribute('data-review-motion');
    viewport.style.removeProperty('--review-min-stage-height');
    sizeKey = '';
  }
  function fallback() {
    renderFailed = true;
    stop();
  }

  function syncPlayback() {
    if (activeReviews.length && visible && !document.hidden) {
      if (started === null) started = performance.now();
      queueTick();
    } else if (started !== null) {
      accumulated = clock();
      started = null;
      cancelTick();
    }
    syncReview();
  }

  function layout() {
    layoutFrame = 0;
    if (reduced.matches || renderFailed) {
      if (section.hasAttribute('data-review-motion')) stop();
      return;
    }
    if (!viewport.clientWidth) return;
    section.setAttribute('data-review-motion', '');
    stage = {x: 0, y: 0, w: collage.clientWidth, h: collage.clientHeight};
    const key = [stage.w, stage.h].join('/');
    if (key === sizeKey) return;
    photoSlots = stage.w >= 1600 ? slots : slots.slice(0, 1);
    let tallest = 0;
    for (const item of reviews) {
      item.dataset.motionSlot = 'quote-main';
      item.style.setProperty('--item-width', px(reviewWidth(item)));
      tallest = Math.max(tallest, item.offsetHeight);
      if (!activeReviews.some(review => review.item === item)) item.removeAttribute('data-motion-slot');
    }
    const padding = viewport.clientHeight - stage.h;
    const needed = padding + (wideScreen.matches ? tallest * 2 + 44 :
      stage.w < 500 ? tallest + stage.w * 1.25 + 18 :
      Math.max(tallest + 95, Math.min(stage.w * .72, 465)));
    viewport.style.setProperty('--review-min-stage-height', Math.ceil(needed) + 'px');
    stage.h = collage.clientHeight;
    if (stage.w < 1 || stage.h < 1) return;
    sizeKey = [stage.w, stage.h].join('/');
    const focused = activeReviews.find(review => review.item === document.activeElement);
    showReviews(focused?.item || activeReviews[0]?.item || nextReview());
    if (focused) focused.item.focus({preventScroll: true});
    syncPlayback();
  }
  function queueLayout() {
    if (!layoutFrame) layoutFrame = requestAnimationFrame(layout);
  }

  viewport.addEventListener('keydown', event => {
    if (!activeReviews.length || !['ArrowLeft', 'ArrowRight'].includes(event.key) ||
        event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const focused = activeReviews.find(review => review.item === event.target);
    const index = reviews.indexOf((focused || activeReviews[0]).item);
    const next = reviews[(index + step + reviews.length) % reviews.length];
    showReviews(next);
    next.focus({preventScroll: true});
    syncReview();
  });
  viewport.addEventListener('focusin', syncReview);
  viewport.addEventListener('focusout', () => requestAnimationFrame(syncReview));
  document.addEventListener('click', event => {
    if (!activeReviews.length || !event.detail) return;
    const item = event.target.closest('.review-card[data-motion-slot]');
    heldReview = item && heldReview !== item ? item : null;
    syncReview();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(viewport);
  new ResizeObserver(queueLayout).observe(viewport);
  window.addEventListener('resize', queueLayout);
  window.addEventListener('pageshow', queueLayout);
  document.addEventListener('visibilitychange', syncPlayback);
  reduced.addEventListener('change', queueLayout);
  document.fonts.ready.then(() => { sizeKey = ''; queueLayout(); });
  layout();
})();

});

document.addEventListener('DOMContentLoaded', function () {
(() => {
  const drawing = document.querySelector('#home-field-gallery .field-contours');
  if (!drawing) return;

  const section = drawing.closest('.home-reviews');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const turn = Math.PI * 2;
  // Separate trajectories enter and leave through different edges of the panel.
  const routes = [
    { seconds: 9, points: [[-220, 36], [40, 83], [159, 210], [261, 159], [219, 12], [292, -250]] },
    { seconds: 12, points: [[-230, 398], [82, 337], [237, 397], [376, 338], [441, 136], [623, -210]] },
    { seconds: 11, points: [[484, -260], [689, 56], [880, 138], [933, 292], [833, 371], [901, 457], [1260, 408]] },
    { seconds: 8.5, points: [[-220, 724], [1, 584], [163, 500], [389, 516], [572, 435], [662, 215], [809, -260]] },
    { seconds: 13, points: [[-210, 841], [115, 874], [263, 717], [413, 667], [570, 768], [533, 964], [640, 1210]] },
    { seconds: 10, points: [[75, 1250], [196, 975], [372, 894], [599, 922], [837, 789], [970, 573], [1240, 602]] },
    { seconds: 14, points: [[693, 1220], [726, 984], [873, 945], [959, 1020], [1240, 1126]] },
    { seconds: 9.7, points: [[1260, 235], [1088, 219], [977, 72], [837, 11], [768, -220]] }
  ];
  // The contours stretch to the section; outside this viewport one unit is one CSS pixel.
  drawing.removeAttribute('viewBox');
  const contours = document.createElementNS(ns, 'svg');
  contours.setAttribute('class', 'field-lines');
  contours.setAttribute('viewBox', '0 0 1000 1000');
  contours.setAttribute('preserveAspectRatio', 'none');

  function outline(route, routeIndex, angle) {
    const phase = routeIndex * 1.71;
    const time = routeIndex % 2 ? -angle : angle;
    const points = route.map(([x, y], i) => {
      if (i === 0 || i === route.length - 1) return [x, y];
      return [
        x + 63 * Math.sin(time + phase + i * .85) + 24 * Math.sin(2 * time + i * .42),
        y + 80 * Math.cos(time - phase - i * .62) + 22 * Math.sin(2 * time + phase + i)
      ];
    });

    // A smooth open spline through the moving knots; endpoints stay off canvas.
    let d = 'M' + points[0].join(' ');
    for (let i = 0; i < points.length - 1; i++) {
      const start = points[i];
      const end = points[i + 1];
      const prev = points[Math.max(i - 1, 0)];
      const next = points[Math.min(i + 2, points.length - 1)];
      const c1 = start.map((v, axis) => (v + (end[axis] - prev[axis]) / 6).toFixed(1));
      const c2 = end.map((v, axis) => (v - (next[axis] - start[axis]) / 6).toFixed(1));
      d += 'C' + c1.join(' ') + ' ' + c2.join(' ') + ' ' + end.map(v => v.toFixed(1)).join(' ');
    }
    return d;
  }

  const curves = document.createElementNS(ns, 'defs');
  const lines = document.createElementNS(ns, 'g');
  lines.setAttribute('class', 'field-line-base');
  const sweeps = [];
  const frames = 20;
  routes.forEach(({seconds, points}, index) => {
    const path = document.createElementNS(ns, 'path');
    path.id = 'field-contour-' + index;
    path.setAttribute('pathLength', '100');
    const shapes = Array.from({length: frames}, (_, i) => outline(points, index, turn * i / frames));
    path.setAttribute('d', shapes[0]);
    const morph = document.createElementNS(ns, 'animate');
    morph.setAttribute('attributeName', 'd');
    morph.setAttribute('values', [...shapes, shapes[0]].join(';'));
    morph.setAttribute('dur', seconds + 's');
    morph.setAttribute('repeatCount', 'indefinite');
    path.append(morph);
    curves.append(path);
    const line = document.createElementNS(ns, 'use');
    line.setAttribute('href', '#' + path.id);
    lines.append(line);

    // Both strokes follow the same live curve, including its animated bends.
    const sweep = document.createElementNS(ns, 'g');
    sweep.setAttribute('class', 'field-line-sweep');
    for (const part of ['trail', 'tip']) {
      const highlight = document.createElementNS(ns, 'use');
      highlight.setAttribute('href', '#' + path.id);
      highlight.setAttribute('class', 'field-line-' + part);
      sweep.append(highlight);
    }
    sweeps.push(sweep);
  });
  contours.append(curves, lines, ...sweeps);
  drawing.append(contours);

  let remainingCounts = [];
  let previousGroup = [];
  const activeSweeps = new Set();

  function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function startSweepGroup(restMs) {
    if (!remainingCounts.length) remainingCounts = [2, 3, 4];
    const count = pick(remainingCounts.filter(n => n !== previousGroup.length));
    remainingCounts = remainingCounts.filter(n => n !== count);
    const available = sweeps.filter(sweep => !previousGroup.includes(sweep));
    previousGroup = [];
    // CSS pauses the shared rest and the individual starts when the gallery is off screen.
    let delay = restMs;
    for (let i = 0; i < count; i++) {
      const sweep = available.splice(Math.floor(Math.random() * available.length), 1)[0];
      sweep.style.setProperty('--sweep-delay', Math.round(delay) + 'ms');
      sweep.classList.add('is-passing');
      activeSweeps.add(sweep);
      previousGroup.push(sweep);
      delay += 450 + Math.random() * 350;
    }
  }

  contours.addEventListener('animationend', event => {
    if (event.animationName !== 'field-line-pass' || !activeSweeps.delete(event.target)) return;
    event.target.classList.remove('is-passing');
    if (!activeSweeps.size && !reducedMotion.matches) startSweepGroup(1000 + Math.random() * 2000);
  });

  const snow = document.createElementNS(ns, 'g');
  snow.setAttribute('class', 'field-snow');
  // Interleave depths so the shorter mobile subset also contains nearby flakes.
  const snowLayers = [
    { radius: 1.1, spread: .8, seconds: 44, opacity: .68 },
    { radius: 2.3, spread: 1.2, seconds: 36, opacity: .86 },
    { radius: 4.5, spread: 2.2, seconds: 30, opacity: .93 }
  ];
  const depthOrder = [0, 1, 2, 0, 1];
  const startX = Math.random();
  const startY = Math.random();
  for (let i = 0; i < 72; i++) {
    const flake = document.createElementNS(ns, 'circle');
    const layer = snowLayers[depthOrder[i % depthOrder.length]];
    const seconds = layer.seconds + Math.random() * 7;
    const drift = (Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 18);
    // Spread initial positions across the scene, including on the very first frame.
    const x = (startX + i * .755 + Math.random() * .06) % 1;
    const y = (startY + i * .57 + Math.random() * .06) % 1;
    flake.setAttribute('cx', (100 * x).toFixed(2) + '%');
    flake.setAttribute('cy', (100 * y).toFixed(2) + '%');
    flake.setAttribute('r', (layer.radius + Math.random() * layer.spread).toFixed(2));
    flake.setAttribute('opacity', layer.opacity);
    if (layer.radius > 2) flake.setAttribute('fill', 'url(#field-snow-soft)');
    flake.style.setProperty('--snow-wind', drift.toFixed(1) + 'px');
    flake.style.animationDuration = seconds.toFixed(2) + 's';
    flake.style.animationDelay = (-y * seconds).toFixed(2) + 's';
    snow.append(flake);
  }
  drawing.append(snow);

  let onScreen = false;
  function updatePlayback() {
    const visible = onScreen && !document.hidden;
    section.toggleAttribute('data-in-view', visible);
    if (visible && !reducedMotion.matches) {
      contours.unpauseAnimations();
      if (!activeSweeps.size) startSweepGroup(350);
    } else {
      contours.pauseAnimations();
      if (reducedMotion.matches) {
        for (const sweep of activeSweeps) sweep.classList.remove('is-passing');
        activeSweeps.clear();
      }
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updatePlayback();
  });
  observer.observe(drawing);
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
})();

});

document.addEventListener('DOMContentLoaded', function () {
/* hairline kernel sha256:346b48bdef2cdfafd5343eba01494255cf75f9c078e6fcd1aafc62bab62980a1 */
/*
 * HL: everything a figure may call. Read this index; the code under it is the
 * package's src/core, unchanged, and a figure should not need to read it.
 *
 * Every figure is drawn in a 400 × 320 viewBox. World space is x/y on the
 * ground and z up. Plates are filled with the ground colour and painted back
 * to front, so a nearer one covers a farther one: append in that order. At
 * the default camera, Cam(45, 0.5, S), +x runs down to the right and +y down
 * to the left, so the corner with the largest x and y is nearest the viewer:
 * append by ascending x + y, from the far corner (smallest x and y) to it.
 *
 * Camera
 *   Cam(azDeg, k, S)                       a camera: azimuth in degrees, k = sin(elevation) (0.5 is the 2:1 view), S = scale
 *   fit(C, points, cx, cy)                 centres the box of [x, y, z] points on (cx, cy); call it once, before proj
 *                                          it only centres, it never scales: choose S by trying values, with the most extreme pose in points.
 *                                          The six figures use S 1.42 to 2.12; the boxes they fit come out 230 to 310 wide and 180 to 245 tall
 *   proj(C)                                returns P(x, y, z), which gives [sx, sy]
 *   unproj(C, sx, sy, z)                   the world [x, y] under a screen point, on the plane at height z
 *   facing(C)                              returns front(sample): whether a ring sample faces the camera
 * Rounded solids
 *   rrect(u0, v0, u1, v1, r, n)            a rounded rectangle, as a ring of samples {u, v, nu, nv}
 *   circ(R, n)                             a circle, as a ring
 *   rings(x0, y0, x1, y1, r, b)            [ring, inner]: a rounded footprint and its crease ring, inset by b
 *                                          r, the corner radius, is cut to half the shorter side. b, the crease's inset in world units
 *                                          (0.6 to 2.2 in the figures), must stay under half the shorter side or the crease turns inside out
 *   prism(P, front, ring, inner, z0, z1)   {sil, crease}: a solid standing from z0 to z1, as two path strings
 *   ringAt(P, ring, z)                     the ring's points, projected at height z
 *   run(ring, keep)                        the one cyclic run of samples that pass keep
 *   hull(points)                           the convex hull of screen points
 *   extremes(P, ring)                      [left, right, nearest] samples: where dashed drops fall from
 *   fillet(points, radii, n)               rounds every vertex of a closed polygon; returns the new points
 *                                          radii is an array, one radius per vertex, each cut to half its shorter edge; a single number gives NaN.
 *                                          n is the steps round each corner, default 4: each vertex becomes n + 1 points
 *   ghost(P, front, ring, z0, depth)       a reflection's path {d, y0, y1}; reflect() draws it for you
 * Paths and numbers
 *   poly(points)                           a closed path string
 *   open(points)                           an open polyline string
 *   seg(a, b)                              one segment between two screen points [sx, sy], as its own subpath; project world points with P first
 *   clamp(v, a, b)
 *   lerp(a, b, t)
 *   rad(deg)
 *   r2(n)                                  two decimals
 * The continuous clock: one spring per moving number
 *   spring(x, opts)                        at rest on x; write .t to retarget; opts {k, c, m, eps}, default k 100, c 18, m 1
 *   stepS(sp, dt)                          advances by dt seconds; returns whether it is still moving
 * The discrete clock: a 700ms tween on (.32, .72, 0, 1)
 *   tween(v, dur)                          at rest on v; dur defaults to 700 (ms)
 *   tset(tw, to, now, delay)               retargets from where it is, after delay ms: the stagger
 *                                          the same target again does nothing, so calling it on every pointer move is safe
 *   tval(tw, now)                          its value at now
 *   tdone(tw, now)                         whether it has landed
 *   bezier(x1, y1, x2, y2)                 a CSS cubic-bezier, as a function of progress
 *   EASE_LIFT                              the lift curve itself
 *   reducedMotion()                        true when the reader asked for less motion; springs and tweens already land at once
 *   setReducedMotion(on)                   the loop's business, not a figure's
 * Drawing
 *   mk(tag, attrs, parent)                 one svg element: the only way a figure makes a node
 *   solid(parent)                          {g, sil, cr}: a group holding a silhouette path and a crease path
 *   put(solid, paths)                      writes prism()'s {sil, crease} into solid()'s {sil, cr}: sil into sil, crease into cr
 *   flatDot(parent, C, r, cls)             a dot lying on the ground plane; cls is "dot", "dot m" or "dot off"
 *   place(el, point)                       moves a dot or a circle to [sx, sy]
 *   reflect(svg, parent, P, front, ring, z0, depth)   a fading mirror under a solid
 *   fade(svg, y0, y1, a0)                  a vertical fade, as a mask; returns the value for a mask attribute
 * Life
 *   register(stage, tick)                  joins the one frame loop; tick(dt in seconds, now in ms) returns true to ask for another frame; gives {wake, unregister}
 *   pointer(stage, handlers)               {move(point), down(point), leave()}, points in viewBox units; returns its disposer
 *   disposer()                             {add, on, dispose}: collects tear-down, so destroy is bag.dispose
 * The bench's business, not a figure's
 *   css(lightDark)
 *   inject(root)
 *   tour(stage, stops, onStop)             an unseen pointer that walks the stops, [x, y] in viewBox units or null to leave, and gives way to a real one; onStop(i) on each arrival; returns {stop}
 *   LAP                                    the default stops: a diamond around the centre, then a leave
 *
 * Classes, on path, polygon, ellipse and line. They are the whole palette; a
 * figure sets no colour, width or fill of its own.
 *     (none)   filled with the ground colour, medium stroke
 *     sil      the silhouette's stroke        hi    the bright stroke: the only highlight
 *     lo       the dim stroke                 nf    no fill        fo   fill only, no stroke
 *     dash     a dashed guide
 *     dot      a bright dot                   dot m   a medium dot     dot off   a dim dot
 */
var HL = (() => {
  for (const photo of document.querySelectorAll('.brand-founder img')) {
    photo.addEventListener('error', () => { photo.hidden = true; }, { once: true });
    if (photo.complete && !photo.naturalWidth) photo.hidden = true;
  }

  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // packages/hairline/src/core/kernel.ts
  var kernel_exports = {};
  __export(kernel_exports, {
    Cam: () => Cam,
    EASE_LIFT: () => EASE_LIFT,
    LAP: () => LAP,
    bezier: () => bezier,
    circ: () => circ,
    clamp: () => clamp,
    css: () => css,
    disposer: () => disposer,
    extremes: () => extremes,
    facing: () => facing,
    fade: () => fade,
    fillet: () => fillet,
    fit: () => fit,
    flatDot: () => flatDot,
    ghost: () => ghost,
    hull: () => hull,
    inject: () => inject,
    lerp: () => lerp,
    mk: () => mk,
    open: () => open,
    place: () => place,
    pointer: () => pointer,
    poly: () => poly,
    prism: () => prism,
    proj: () => proj,
    put: () => put,
    r2: () => r2,
    rad: () => rad,
    reducedMotion: () => reducedMotion,
    reflect: () => reflect,
    register: () => register,
    ringAt: () => ringAt,
    rings: () => rings,
    rrect: () => rrect,
    run: () => run,
    seg: () => seg,
    setReducedMotion: () => setReducedMotion,
    solid: () => solid,
    spring: () => spring,
    stepS: () => stepS,
    tdone: () => tdone,
    tour: () => tour,
    tset: () => tset,
    tval: () => tval,
    tween: () => tween,
    unproj: () => unproj
  });

  // packages/hairline/src/core/iso.ts
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var lerp = (a, b, t) => a + (b - a) * t;
  var rad = (d) => d * Math.PI / 180;
  var r2 = (n) => Math.round(n * 100) / 100;
  var poly = (pts) => "M" + pts.map((p) => r2(p[0]) + " " + r2(p[1])).join("L") + "Z";
  var seg = (a, b) => `M${r2(a[0])} ${r2(a[1])}L${r2(b[0])} ${r2(b[1])}`;
  var open = (pts) => pts.length < 2 ? "" : "M" + pts.map((p) => r2(p[0]) + " " + r2(p[1])).join("L");
  var Cam = (azDeg, k, S) => ({ az: rad(azDeg), k, S, ox: 0, oy: 0 });
  function proj(C) {
    const c = Math.cos(C.az), s = Math.sin(C.az), zf = Math.sqrt(1 - C.k * C.k);
    return (x, y, z) => {
      const X = x * c - y * s, Y = x * s + y * c;
      return [C.ox + C.S * X, C.oy + C.S * (Y * C.k - z * zf)];
    };
  }
  function unproj(C, sx, sy, z) {
    const c = Math.cos(C.az), s = Math.sin(C.az), zf = Math.sqrt(1 - C.k * C.k);
    const X = (sx - C.ox) / C.S, Y = ((sy - C.oy) / C.S + z * zf) / C.k;
    return [X * c + Y * s, -X * s + Y * c];
  }
  function fit(C, pts, cx, cy) {
    C.ox = 0;
    C.oy = 0;
    const P = proj(C);
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    for (const p of pts) {
      const q = P(p[0], p[1], p[2]);
      a = Math.min(a, q[0]);
      b = Math.max(b, q[0]);
      c = Math.min(c, q[1]);
      d = Math.max(d, q[1]);
    }
    C.ox = cx - (a + b) / 2;
    C.oy = cy - (c + d) / 2;
  }
  function rrect(u0, v0, u1, v1, r, n = 4) {
    r = Math.max(0, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2));
    const out = [];
    for (const [cu, cv, a0] of [[u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180], [u1 - r, v0 + r, 270]])
      for (let k = 0; k <= n; k++) {
        const a = rad(a0 + 90 * k / n), ca = Math.cos(a), sa = Math.sin(a);
        out.push({ u: cu + r * ca, v: cv + r * sa, nu: ca, nv: sa });
      }
    return out;
  }
  function circ(R, n = 96) {
    const out = [];
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      out.push({ u: R * ca, v: R * sa, nu: ca, nv: sa });
    }
    return out;
  }
  function hull(input) {
    const pts = input.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const p of pts) {
      while (lo.length > 1 && x(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
      lo.push(p);
    }
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      while (up.length > 1 && x(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop();
      up.push(p);
    }
    lo.pop();
    up.pop();
    return lo.concat(up);
  }
  var ringAt = (P, ring, z) => ring.map((q) => P(q.u, q.v, z));
  var facing = (C) => {
    const s = Math.sin(C.az), c = Math.cos(C.az);
    return (q) => q.nu * s + q.nv * c >= -1e-6;
  };
  function run(ring, keep) {
    const n = ring.length;
    let s = -1;
    for (let i = 0; i < n; i++) if (keep(ring[i]) && !keep(ring[(i + n - 1) % n])) {
      s = i;
      break;
    }
    if (s < 0) return keep(ring[0]) ? ring.slice() : [];
    const out = [];
    for (let k = 0; k < n && keep(ring[(s + k) % n]); k++) out.push(ring[(s + k) % n]);
    return out;
  }
  function prism(P, front, ring, inner, z0, z1) {
    return {
      sil: poly(hull(ringAt(P, ring, z1).concat(ringAt(P, ring, z0)))),
      crease: inner ? open(ringAt(P, run(inner, front), z1)) : ""
    };
  }
  var rings = (x0, y0, x1, y1, r, b) => [
    rrect(x0, y0, x1, y1, r),
    rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.3, r - b))
  ];
  function extremes(P, ring) {
    const pr = ring.map((q) => P(q.u, q.v, 0));
    let a = 0, b = 0, c = 0;
    pr.forEach((p, k) => {
      if (p[0] < pr[a][0]) a = k;
      if (p[0] > pr[b][0]) b = k;
      if (p[1] > pr[c][1]) c = k;
    });
    return [ring[a], ring[b], ring[c]];
  }
  function fillet(pts, rs, n = 4) {
    const m = pts.length, out = [];
    for (let i = 0; i < m; i++) {
      const a = pts[(i + m - 1) % m], p = pts[i], b = pts[(i + 1) % m];
      const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const t = Math.min(rs[i], la / 2, lb / 2);
      const p1 = [p[0] + (a[0] - p[0]) / la * t, p[1] + (a[1] - p[1]) / la * t];
      const p2 = [p[0] + (b[0] - p[0]) / lb * t, p[1] + (b[1] - p[1]) / lb * t];
      for (let k = 0; k <= n; k++) {
        const s = k / n, w = 1 - s;
        out.push([w * w * p1[0] + 2 * w * s * p[0] + s * s * p2[0], w * w * p1[1] + 2 * w * s * p[1] + s * s * p2[1]]);
      }
    }
    return out;
  }
  function ghost(P, front, ring, z0, depth) {
    const f = run(ring, front), lowP = ringAt(P, f, z0 - depth);
    return {
      d: open(lowP) + [f[0], f[f.length - 1]].map((q) => seg(P(q.u, q.v, z0), P(q.u, q.v, z0 - depth))).join(""),
      y0: Math.min(...ringAt(P, f, z0).map((p) => p[1])),
      y1: Math.max(...lowP.map((p) => p[1])) + 2
    };
  }

  // packages/hairline/src/core/motion.ts
  var reduced = false;
  var setReducedMotion = (on) => {
    reduced = on;
  };
  var reducedMotion = () => reduced;
  function spring(x, o = {}) {
    return { x, v: 0, t: x, k: o.k ?? 100, c: o.c ?? 18, m: o.m ?? 1, eps: o.eps ?? 0.01 };
  }
  function stepS(sp, dt) {
    if (reduced) {
      sp.x = sp.t;
      sp.v = 0;
      return false;
    }
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
    for (let i = 0; i < n; i++) {
      const a = (-sp.k * (sp.x - sp.t) - sp.c * sp.v) / sp.m;
      sp.v += a * h;
      sp.x += sp.v * h;
    }
    if (Math.abs(sp.x - sp.t) < sp.eps && Math.abs(sp.v) < sp.eps * 10) {
      sp.x = sp.t;
      sp.v = 0;
      return false;
    }
    return true;
  }
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = (u) => ((ax * u + bx) * u + cx) * u;
    const Y = (u) => ((ay * u + by) * u + cy) * u;
    const dX = (u) => (3 * ax * u + 2 * bx) * u + cx;
    return (t) => {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      let u = t;
      for (let i = 0; i < 8; i++) {
        const e = X(u) - t;
        if (Math.abs(e) < 1e-5) break;
        const d = dX(u);
        if (Math.abs(d) < 1e-6) break;
        u -= e / d;
      }
      if (!(u >= 0 && u <= 1) || Math.abs(X(u) - t) > 1e-4) {
        let lo = 0, hi = 1;
        u = t;
        for (let i = 0; i < 24; i++) {
          if (X(u) < t) lo = u;
          else hi = u;
          u = (lo + hi) / 2;
        }
      }
      return Y(u);
    };
  }
  var EASE_LIFT = bezier(0.32, 0.72, 0, 1);
  var tween = (v, dur = 700) => ({ from: v, to: v, t0: -1e9, dur });
  var tval = (tw, now) => {
    const p = clamp((now - tw.t0) / tw.dur, 0, 1);
    return tw.from + (tw.to - tw.from) * (reduced ? 1 : EASE_LIFT(p));
  };
  var tset = (tw, to, now, delay) => {
    if (tw.to === to) return;
    tw.from = tval(tw, now);
    tw.to = to;
    tw.t0 = now + delay;
  };
  var tdone = (tw, now) => reduced || now >= tw.t0 + tw.dur;

  // packages/hairline/src/core/stage.ts
  var NS = "http://www.w3.org/2000/svg";
  function mk(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
  }
  function solid(parent) {
    const g = mk("g", {}, parent);
    return { g, sil: mk("path", { class: "sil" }, g), cr: mk("path", { class: "nf lo" }, g) };
  }
  var put = (el, s) => {
    el.sil.setAttribute("d", s.sil);
    el.cr.setAttribute("d", s.crease);
  };
  var flatDot = (parent, C, r, cls) => mk("ellipse", { rx: r2(r * C.S), ry: r2(r * C.S * C.k), class: cls }, parent);
  var place = (el, q) => {
    el.setAttribute("cx", String(r2(q[0])));
    el.setAttribute("cy", String(r2(q[1])));
  };
  var fid = 0;
  function fade(svg, y0, y1, a0 = 0.7) {
    const id = "hl-fd" + ++fid, defs = mk("defs", {}, svg);
    const lg = mk("linearGradient", { id: id + "g", gradientUnits: "userSpaceOnUse", x1: 0, y1: r2(y0), x2: 0, y2: r2(y1) }, defs);
    mk("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": a0 }, lg);
    mk("stop", { offset: 1, "stop-color": "#fff", "stop-opacity": 0 }, lg);
    const m = mk("mask", { id, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 400, height: 320 }, defs);
    mk("rect", { x: 0, y: 0, width: 400, height: 320, fill: `url(#${id}g)` }, m);
    return `url(#${id})`;
  }
  function reflect(svg, parent, P, front, ring, z0, depth) {
    const r = ghost(P, front, ring, z0, depth);
    const gh = mk("g", { class: "ghost", mask: fade(svg, r.y0, r.y1) }, parent);
    mk("path", { d: r.d }, gh);
  }
  var boards = [];
  var byStage = /* @__PURE__ */ new Map();
  var raf = 0;
  var last = 0;
  var io = null;
  var rm = null;
  function frame() {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
    last = now;
    let any = false;
    for (const b of boards.slice()) if (b.vis && b.awake) {
      try {
        b.awake = !!b.tick(dt, now);
      } catch (err) {
        b.awake = false;
        setTimeout(() => {
          throw err;
        });
      }
      any = any || b.awake;
    }
    raf = any ? requestAnimationFrame(frame) : 0;
  }
  function wake(b) {
    b.awake = true;
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  var onMotion = () => {
    setReducedMotion(!!rm?.matches);
    boards.forEach(wake);
  };
  function start() {
    if (io) return;
    io = new IntersectionObserver((es) => {
      for (const e of es) {
        const set = byStage.get(e.target);
        if (!set) continue;
        for (const b of set) {
          b.vis = e.isIntersecting;
          if (b.vis) wake(b);
        }
      }
    }, { rootMargin: "80px" });
    rm = matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(rm.matches);
    rm.addEventListener("change", onMotion);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    io?.disconnect();
    io = null;
    rm?.removeEventListener("change", onMotion);
    rm = null;
  }
  function register(stage, tick) {
    start();
    const b = { stage, tick, vis: false, awake: true };
    boards.push(b);
    const peers = byStage.get(stage);
    if (peers) {
      for (const p of peers) b.vis = p.vis;
      peers.add(b);
      if (b.vis) wake(b);
    } else {
      byStage.set(stage, /* @__PURE__ */ new Set([b]));
      io.observe(stage);
    }
    tick(0, performance.now());
    let gone = false;
    return {
      wake: () => {
        if (!gone) wake(b);
      },
      unregister: () => {
        if (gone) return;
        gone = true;
        boards = boards.filter((x) => x !== b);
        const set = byStage.get(stage);
        if (set) {
          set.delete(b);
          if (!set.size) {
            byStage.delete(stage);
            io?.unobserve(stage);
          }
        }
        if (!boards.length) stop();
      }
    };
  }
  var handlers = /* @__PURE__ */ new WeakMap();
  var touring = /* @__PURE__ */ new WeakMap();
  function pointer(stage, on) {
    handlers.set(stage, on);
    let tm = 0;
    const pt = (e) => {
      const r = stage.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 320];
    };
    const move = (e) => {
      clearTimeout(tm);
      touring.get(stage)?.hold();
      on.move(pt(e), e);
    };
    const down = (e) => {
      clearTimeout(tm);
      touring.get(stage)?.hold();
      if (e.pointerType !== "mouse") stage.releasePointerCapture?.(e.pointerId);
      if (on.down) on.down(pt(e), e);
      else on.move(pt(e), e);
    };
    const leave = (e) => {
      clearTimeout(tm);
      tm = window.setTimeout(() => {
        on.leave(e);
        touring.get(stage)?.release();
      }, e.pointerType === "mouse" ? 0 : 1400);
    };
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointerleave", leave);
    return () => {
      clearTimeout(tm);
      if (handlers.get(stage) === on) handlers.delete(stage);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointerleave", leave);
    };
  }
  var LAP = [[128, 150], [200, 118], [272, 150], [200, 206], null];
  var TRAVEL = 900;
  var DWELL = 1200;
  var REST = 1800;
  var RESUME = 1200;
  var STAGGER = 450;
  var GHOST = { pointerType: "ghost" };
  var started = 0;
  function entry([x, y]) {
    const dx = x - 200, dy = y - 160;
    if (!dx && !dy) return [200, 320];
    const k = Math.min(dx ? (dx > 0 ? 200 : -200) / dx : Infinity, dy ? (dy > 0 ? 160 : -160) / dy : Infinity);
    return [200 + dx * k, 160 + dy * k];
  }
  function tour(stage, stops, onStop) {
    let i = 0;
    let wait = RESUME + STAGGER * (started++ % 4);
    let t = -1;
    let at = null;
    let origin = [200, 320];
    let hand = false, keys = stage.contains(stage.ownerDocument.activeElement);
    let gone = false;
    const leave = () => {
      at = null;
      t = -1;
      handlers.get(stage)?.leave(GHOST);
    };
    const tick = (dt) => {
      if (hand || keys || !stops.length) return false;
      if (reducedMotion()) {
        if (at) leave();
        return false;
      }
      if (wait > 0) {
        wait -= dt * 1e3;
        return true;
      }
      const stop2 = stops[i];
      if (stop2 === null) {
        if (at) leave();
        onStop?.(i);
        i = (i + 1) % stops.length;
        wait = REST;
        return true;
      }
      const h = handlers.get(stage);
      if (!h) return true;
      if (t < 0) {
        origin = at ?? entry(stop2);
        t = 0;
      }
      t = Math.min(TRAVEL, t + dt * 1e3);
      const k = EASE_LIFT(t / TRAVEL);
      at = [origin[0] + (stop2[0] - origin[0]) * k, origin[1] + (stop2[1] - origin[1]) * k];
      h.move(at, GHOST);
      if (t < TRAVEL) return true;
      onStop?.(i);
      i = (i + 1) % stops.length;
      t = -1;
      wait = DWELL;
      return true;
    };
    const take = () => {
      at = null;
      t = -1;
    };
    const give = () => {
      if (hand || keys) return;
      i = 0;
      t = -1;
      wait = RESUME;
      board.wake();
    };
    const me = {
      hold: () => {
        hand = true;
        take();
      },
      release: () => {
        if (!hand) return;
        hand = false;
        give();
      }
    };
    const focusIn = () => {
      keys = true;
      take();
    };
    const focusOut = (e) => {
      if (keys && !stage.contains(e.relatedTarget)) {
        keys = false;
        give();
      }
    };
    stage.addEventListener("focusin", focusIn);
    stage.addEventListener("focusout", focusOut);
    touring.set(stage, me);
    const board = register(stage, tick);
    return {
      stop: () => {
        if (gone) return;
        gone = true;
        board.unregister();
        stage.removeEventListener("focusin", focusIn);
        stage.removeEventListener("focusout", focusOut);
        if (touring.get(stage) === me) touring.delete(stage);
        if (at) leave();
      }
    };
  }
  function disposer() {
    let fns = [];
    return {
      add: (fn) => {
        fns.push(fn);
      },
      on: (target, type, fn, opts) => {
        const h = fn;
        target.addEventListener(type, h, opts);
        fns.push(() => target.removeEventListener(type, h, opts));
      },
      dispose: () => {
        const run2 = fns;
        fns = [];
        for (let i = run2.length - 1; i >= 0; i--) run2[i]();
      }
    };
  }

  // packages/hairline/src/core/styles.ts
  var LIGHT = { plate: "#ffffff", hi: "#232327", edge: "#a4a4ac", mid: "#c3c3c9", lo: "#e0e0e4" };
  var DARK = { plate: "#08090a", hi: "#d0d6e0", edge: "#5b5d64", mid: "#3e3e44", lo: "#29292d" };
  var KEYS = ["plate", "hi", "edge", "mid", "lo"];
  var vars = (p) => KEYS.map((k) => `--hl-${k}:var(--hairline-${k},${p[k]});`).join("");
  var EASE = "cubic-bezier(0.5,0,0.1,1)";
  var SVG = ":where([data-hairline]>svg)";
  function css(lightDark) {
    const both = Object.fromEntries(KEYS.map((k) => [k, `light-dark(${LIGHT[k]},${DARK[k]})`]));
    return [
      // the box, and the palette: light unless something below says otherwise
      `:where([data-hairline]){display:block;position:relative;aspect-ratio:5/4;touch-action:pan-y;user-select:none;-webkit-user-select:none;--hl-sw:var(--hairline-stroke,0.9);${vars(LIGHT)}}`,
      // the page's color-scheme
      lightDark ? `:where([data-hairline]){${vars(both)}}` : "",
      // an ancestor that says dark
      `:where(.dark,[data-theme="dark"]) :where([data-hairline]){${vars(DARK)}}`,
      // the figure's own theme option
      `:where([data-hairline][data-hairline-theme="light"]){${vars(LIGHT)}}`,
      `:where([data-hairline][data-hairline-theme="dark"]){${vars(DARK)}}`,
      `:where([data-hairline]:focus-visible){outline:1.5px solid var(--hl-hi);outline-offset:2px}`,
      `${SVG}{position:absolute;inset:0;width:100%;height:100%;display:block}`,
      // Riffle's live region: read, not seen
      `:where([data-hairline]>[data-hairline-live]){position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`,
      // the drawing: plates are filled with the plate colour and painted back to front
      `${SVG} :where(path,polygon,ellipse,line){fill:var(--hl-plate);stroke:var(--hl-mid);stroke-width:var(--hl-sw);vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round;transition:stroke 260ms ${EASE}}`,
      `${SVG} :where(.nf){fill:none}`,
      `${SVG} :where(.fo){stroke:none}`,
      `${SVG} :where(.sil){stroke:var(--hl-edge)}`,
      `${SVG} :where(.hi){stroke:var(--hl-hi)}`,
      `${SVG} :where(.lo){stroke:var(--hl-lo)}`,
      `${SVG} :where(.dash){stroke-dasharray:1 3}`,
      `${SVG} :where(.dot){stroke:none;fill:var(--hl-hi);transition:fill 260ms ${EASE}}`,
      `${SVG} :where(.dot.m){fill:var(--hl-edge)}`,
      `${SVG} :where(.dot.off){fill:var(--hl-lo)}`,
      `${SVG} :where(.ghost path){fill:none;stroke:var(--hl-mid)}`
    ].join("");
  }
  var done = /* @__PURE__ */ new WeakSet();
  function inject(root) {
    if (done.has(root)) return;
    done.add(root);
    const doc = root.nodeType === 9 ? root : root.ownerDocument;
    const win = doc.defaultView;
    const text = css(!!win?.CSS?.supports?.("color", "light-dark(#000,#fff)"));
    if (win && "adoptedStyleSheets" in root) {
      try {
        const sheet = new win.CSSStyleSheet();
        sheet.replaceSync(text);
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
        return;
      } catch {
      }
    }
    const style = doc.createElement("style");
    style.setAttribute("data-hairline-style", "");
    style.textContent = text;
    (root.nodeType === 9 ? doc.head ?? doc.documentElement : root).appendChild(style);
  }
  return __toCommonJS(kernel_exports);
})();
/* /hairline kernel */

(() => {
  window.mountBrandDiscProfile = (figure) => {
    const root = document.querySelector('[data-disc-profile]');
    if (!root) return;
    const stage = root.querySelector('[data-profile-stage]');
    const readout = root.querySelector('[data-profile-readout]');
    const regions = Array.from(root.querySelectorAll('[data-profile-region]'));
    let drawing;
    function mountDrawing() {
      if (drawing) return drawing;
      observer.disconnect();
      HL.inject(document);
      stage.dataset.hairline = figure.name;
      const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
      const read = {
        set textContent(value) {
          const label = value === '윗면' ? '중앙판' : value === 'rest' ? '' : value;
          if (readout.textContent === label) return;
          readout.textContent = label;
          regions.forEach(button => {
            button.setAttribute('aria-pressed', String(button.textContent.trim() === label));
          });
        },
      };
      drawing = figure.mount({ stage, svg, read }, figure.range[1]);
      return drawing;
    }

    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) mountDrawing();
    }, { rootMargin: '160px' });
    observer.observe(root);
    regions.forEach(button => button.addEventListener('click', () => {
      const point = figure.tour[Number(button.dataset.profileRegion)];
      mountDrawing().inspect(point);
    }));
  };
})();

// Upper surface of revolution. x is radius (100 at the rim), z is height.
// Shape from the upper end of the official Glow edge view, checked on the
// ordinary pink Competition Standard. The inner wall is illustrative.
function mountK10Profile({stage, svg, read}, value) {
  const { Cam, clamp, disposer, fit, hull, mk, open, pointer, poly, proj,
    register, spring, stepS } = HL;

  const top = [[0,25.1],[38,25.1],[56,25.15],[61.6,25.15],[64.3,25.05],
    [67,24.65],[69.5,24.05],[72.1,23.15],[74.7,22.23],[77.4,21.15],
    [80,20.31],[82.6,19.66],[86.6,18.95],[89.2,18.69],[91.8,18.25],
    [94.4,17.85],[96.7,16.56],[98.4,14.94],[99.4,13.35],[100,10.75]];
  const roll = [[99.96,7.7],[99.55,5.1],[98.8,3],[97.6,1.35],
    [96.2,.48],[94.45,.12],[93.65,.22],[93.52,.72],[93.75,1.45]];
  const returnWall = [[94.8,2.55],[95.55,4.45],[95.85,7.4],[95.85,10.2],
    [95.7,12.4],[95.15,14.45],[94.1,15.55],[91.8,16.25]];
  const outer = [...top, ...roll];
  const inner = [...returnWall, ...top.filter(([r]) => r < 91.8)
    .reverse().map(([r,z]) => [r,z-1.65])];
  const angle = Math.PI / 13;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const halfProfile = [...outer, ...inner];

  const bag = disposer();
  // The cut is slightly diagonal so the visible cut surface reads apart
  // from the circular bands behind it. All section dimensions stay fixed.
  function world(x, y, z) {
    const width = x*cos-y*sin, depth = x*sin+y*cos;
    return [(depth+width)*Math.SQRT1_2,(depth-width)*Math.SQRT1_2,z];
  }
  const camera = Cam(45, .50, 1.68);
  fit(camera, [world(-100,0,0),world(100,0,0),world(0,-100,23),
    world(0,100,0)], 200, 164);
  const project = proj(camera);
  const point = (x,y,z) => project(...world(x,y,z));
  const ring = (r,z,from=-Math.PI,to=0,steps=88) => Array.from(
    {length:steps+1}, (_,i) => {
      const a = from+(to-from)*i/steps;
      return point(r*Math.cos(a),r*Math.sin(a),z);
    });
  const root = mk("g",{},svg);
  const line = (points,cls="lo nf") => mk("path",{d:open(points),class:cls},root);
  // Construction line of the removed front half; it carries no wall thickness.
  line(ring(98,1.1,0,Math.PI),"dash nf");
  const cloud = outer.flatMap(([r,z]) => ring(r,z));
  const border = hull(cloud);
  const findSide = (dir) => border.reduce((k,p,i) =>
    dir*p[0] > dir*border[k][0] ? i : k, 0);
  const left = findSide(-1), right = findSide(1);
  function walk(step) {
    const pts = [border[left]];
    for(let i=left;i!==right;) {
      i = (i+step+border.length)%border.length;
      pts.push(border[i]);
    }
    return pts;
  }
  const [upper,lower] = [walk(1),walk(-1)].sort((a,b) =>
    Math.min(...a.map(p=>p[1]))-Math.min(...b.map(p=>p[1])));
  // The convex hull's long chord is the opening under the disc. Keep its
  // other edges, including the short visible return behind the right rim.
  let chord=0;
  for(let i=1;i<lower.length-1;i++) {
    if(lower[i+1][0]-lower[i][0] > lower[chord+1][0]-lower[chord][0]) chord=i;
  }
  line([...lower.slice(0,chord+1).reverse(),...upper,...lower.slice(chord+1).reverse()],"sil nf");
  // Meridians meet the two circular boundaries of the shoulder.
  line(ring(61.6,25.15));
  line(ring(89.2,18.69));
  for(const a of [-2.78,-2.34,-1.90,-1.46,-1.02,-.58,-.25]) {
    const profile = top.filter(([r])=>r>=61.6 && r<=89.2);
    line(profile.map(([r,z])=>point(r*Math.cos(a),r*Math.sin(a),z)));
  }
  const face = [...halfProfile.map(([r,z])=>point(r,0,z)),
    ...halfProfile.slice().reverse().map(([r,z])=>point(-r,0,z))];
  mk("path",{d:poly(face),class:"sil"},root);
  for(const side of [-1,1]) {
    for(const height of [4.8,8.3,11.8]) {
      line([point(side*96.1,0,height),point(side*99.0,0,height+1.9)]);
    }
  }

  function interpolate(points, distance) {
    const i=clamp(Math.floor(distance),0,points.length-2);
    const t=clamp(distance-i,0,1);
    return points[i].map((x,j)=>x+(points[i+1][j]-x)*t);
  }
  // The bright inspection stroke runs on the stationary measured edge; the
  // slider only controls the length of stroke, never the product's curvature.
  const contour = [...outer.slice().reverse().map(([r,z])=>point(-r,0,z)),
    ...outer.slice(1).map(([r,z])=>point(r,0,z))];
  const lengths = [0];
  for(let i=1;i<contour.length;i++) {
    lengths[i]=lengths[i-1]+Math.hypot(contour[i][0]-contour[i-1][0],
      contour[i][1]-contour[i-1][1]);
  }
  const mark=mk("path",{class:"hi nf"},root);
  const rest=lengths[outer.length*2-7], travel=spring(rest,{eps:.04});
  let reach=value;
  function indexAt(distance) {
    const d=clamp(distance,0,lengths.at(-1));
    const j=lengths.findIndex(s=>s>=d);
    if(j<=0) return 0;
    return j-1+(d-lengths[j-1])/(lengths[j]-lengths[j-1]);
  }
  function draw() {
    const a=indexAt(travel.x-reach), b=indexAt(travel.x+reach);
    mark.setAttribute("d",open([interpolate(contour,a),
      ...contour.slice(Math.ceil(a),Math.ceil(b)),interpolate(contour,b)]));
  }
  function choose(p) {
    let best=Infinity, at=0;
    for(let i=1;i<contour.length;i++) {
      const [x,y]=contour[i-1], dx=contour[i][0]-x, dy=contour[i][1]-y;
      const t=clamp(((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy),0,1);
      const distance=Math.hypot(x+t*dx-p[0],y+t*dy-p[1]);
      if(distance<best) {
        best=distance;
        at=lengths[i-1]+(lengths[i]-lengths[i-1])*t;
      }
    }
    if(best>27) return reset();
    const half=Math.abs(indexAt(at)-(outer.length-1));
    read.textContent=half < 3.5 ? "윗면" : half < 14.5 ? "윗면 굴곡" : "림";
    travel.t=at; clock.wake();
  }
  function reset() { read.textContent="rest"; travel.t=rest; clock.wake(); }
  const clock=register(stage,dt=>{
    const active=stepS(travel,dt); draw(); return active;
  });
  bag.add(clock.unregister);
  bag.add(pointer(stage,{move:choose,down:choose,leave:reset}));
  bag.add(()=>svg.replaceChildren());
  read.textContent="rest"; draw();
  return { inspect: choose, set(v){reach=v;draw();}, destroy:bag.dispose };
}

window.mountBrandDiscProfile({
  name:"k10-profile",
  means:"K-10 Competition Standard 원반의 지름을 따라 자른 모습. 윤곽을 짚으면 림에서 윗면으로 이어지는 굴곡을 따라갑니다.",
  rules:[1,4,7,9],
  range:[8,17,34],
  tour:[[359,188],[328,172],[208,154],null],
  mount:mountK10Profile,
});

});

document.addEventListener('DOMContentLoaded', function () {
// Verified scores and sources are archived in references/competition-records/result-sources.json.
(() => {
  const championships = [
    {
      year: 2013,
      results: [{
        title: '클래식 Sport 부문 우승',
        body: '한상준과 방울이가 D/A에서 64.5점으로 우승했습니다.\n한국 팀이 Skyhoundz 월드챔피언십에서 거둔 첫 우승입니다.',
        photo: {
          src: 'assets/records/skyhoundz-2013-sport.png',
          width: 960, height: 797,
          alt: '2013년 Skyhoundz 월드챔피언십 시상대 중앙에서 방울이를 안고 손을 든 한상준',
        },
      }],
    },
    {
      year: 2016,
      results: [{
        title: '클래식 Sport 부문 2위',
        body: '한상준과 스냅이 월드챔피언십 Sport 부문에서 D/A 합계 60점으로 2위에 올랐습니다.',
      }],
    },
    {
      year: 2019,
      results: [
        {
          title: '디스크 도가손 페어 D/A 우승',
          body: '조영종과 한상준이 반려견 볼과 한 팀으로 출전해 페어 D/A에서 21.5점으로 우승했습니다.',
        },
        {
          title: '클래식 오픈 부문 3위',
          body: '윤청섭과 Eli가 프리스타일과 D/A 합계 94.5점으로 월드챔피언십 오픈 부문 3위에 올랐습니다.',
        },
      ],
    },
    {
      year: 2024,
      results: [{
        title: '디스크 도가손 프리스타일 우승',
        body: '윤청섭과 키스가 디스크 도가손 프리스타일에서 38점으로 우승했습니다.',
      }],
    },
    {
      year: 2026,
      results: [
        {
          title: '디스크 도가손 프리스타일 2위·3위',
          body: '이버금은 Petra와 출전한 프리스타일에서 39점으로 2위를 차지했습니다.\nHaku와 나선 마이크로독 프리스타일에서는 37.3점으로 3위에 올랐습니다.',
        },
        {
          title: '클래식 오픈 우승 · 마이크로독 Sport 3위',
          body: '김희원과 볼트가 프리스타일과 D/A 합계 96점으로 오픈 부문에서 우승했습니다.\n이버금과 Haku는 마이크로독 Sport 부문에서 D/A 55.5점으로 3위에 올랐습니다.',
        },
        {
          title: '클래식 Sport 우승 · 마이크로독 오픈 2위',
          body: '김희원과 케샤가 Sport 부문에서 D/A 74점으로 우승했습니다.\n이버금과 Haku는 마이크로독 오픈에서 프리스타일과 D/A 합계 90점으로 2위를 차지했습니다.',
        },
      ],
    },
  ];

  document.getElementById('world-result-list').innerHTML = championships.map(({ year, results }) => {
    const entries = results.map(({ title, body, photo }) => {
      const text = `<h4 class="record-entry-title">${title}</h4>
        <p>${body.replaceAll('\n', '<br>')}</p>`;
      if (!photo) return `<div class="record-entry">${text}</div>`;
      return `<div class="record-entry record-entry--photo">
        <button class="record-photo" type="button" aria-label="${year}년 ${title} 사진 크게 보기" aria-haspopup="dialog">
          <img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" loading="lazy">
        </button>
        <div>${text}</div>
      </div>`;
    }).join('');
    return `<article class="competition-record">
      <h3 class="record-event-label">${year}년 Skyhoundz 월드챔피언십</h3>
      <div class="record-entries">${entries}</div>
    </article>`;
  }).join('');

  const viewer = document.createElement('dialog');
  viewer.className = 'record-photo-viewer';
  viewer.innerHTML = '<button type="button">닫기 ×</button><img alt="">';
  document.body.append(viewer);
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('button')) viewer.close();
  });
  document.getElementById('world-result-list').addEventListener('click', event => {
    const image = event.target.closest('.record-photo')?.querySelector('img');
    if (!image) return;
    viewer.setAttribute('aria-label', image.alt);
    viewer.querySelector('img').src = image.src;
    viewer.querySelector('img').alt = image.alt;
    viewer.showModal();
    viewer.querySelector('button').focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', () => viewer.close());
})();

});

document.addEventListener('DOMContentLoaded', function () {
(() => {
  'use strict';

  const popup = document.querySelector('.home-notices');
  if (!popup) return;

  const cards = [...popup.querySelectorAll('[data-home-notice]')];
  const key = card => 'hyperflite.home-notices.20261213.' + card.dataset.homeNotice;

  // The storefront's day ends at midnight in Korea, including for overseas visitors.
  const today = () => new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  for (const card of cards) {
    let hidden = false;
    try { hidden = localStorage.getItem(key(card) + '.today') === today(); } catch {}
    card.hidden = hidden || (card.dataset.noticeUntil && today() > card.dataset.noticeUntil);
  }

  function updateVisibility() {
    cards.forEach(card => {
      if (card.dataset.noticeUntil && today() > card.dataset.noticeUntil) card.hidden = true;
    });
    const onHome = ['', '#', '#home', '#home/'].includes(location.hash);
    popup.hidden = !onHome || Boolean(document.getElementById('flight')?.open) || cards.every(card => card.hidden);
  }

  function dismiss(card) {
    card.hidden = true;
    if (card.querySelector('[data-notice-today]').checked) {
      try { localStorage.setItem(key(card) + '.today', today()); } catch {}
    }
  }

  function restoreFocus() {
    const next = popup.querySelector('[data-home-notice]:not([hidden]) a') || document.getElementById('main');
    next?.focus({ preventScroll: true });
  }

  for (const card of cards) {
    card.querySelectorAll('.home-notice-dismiss').forEach(button => {
      button.addEventListener('click', () => {
        dismiss(card);
        updateVisibility();
        restoreFocus();
      });
    });
    card.querySelector('a').addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      dismiss(card);
      updateVisibility();
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || popup.hidden || document.querySelector('dialog[open], [data-mega][aria-expanded="true"]')) return;
    const hadFocus = popup.contains(document.activeElement);
    cards.forEach(dismiss);
    updateVisibility();
    if (hadFocus) restoreFocus();
  }, true);
  document.getElementById('flight')?.addEventListener('close', updateVisibility, { once: true });
  window.addEventListener('hashchange', updateVisibility);
  document.addEventListener('visibilitychange', updateVisibility);
  setInterval(updateVisibility, 60000);
  updateVisibility();
})();

});

})();
