// Custom blanks have fewer color options than retail discs.
(() => {
  const panel = document.querySelector('.custom-discs');
  const model = panel.querySelector('#custom-model');
  const colors = panel.querySelector('#custom-colors');
  const foil = panel.querySelector('#custom-foil');
  const config = panel.querySelector('.custom-config');
  const photo = config.querySelector('.custom-disc img');
  const colorNote = config.querySelector('.custom-color-note');
  const defaultNote = colorNote.textContent;
  const design = config.querySelector('.custom-design');
  const designNote = design.querySelector('#custom-design-note');
  const preview = document.querySelector('#inquiry-dialog');
  const mailbox = preview.querySelector('#inquiry-to').textContent.trim();
  const mailBody = preview.querySelector('#inquiry-body');
  const copyStatus = preview.querySelector('#inquiry-status');
  const colorNames = {
    orange: '주황', pink: '분홍', yellow: '노랑', white: '흰색',
    black: '검정', blue: '파랑', red: '빨강',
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
    option.disc = window.PRODUCTS.find(p => p.family === family && p.formulation === 'competition-standard');
    // Only offer models currently listed in the Korean SHOP.
    if (!option.disc) continue;
    model.add(new Option(option.disc.name, family));
  }

  function updatePreview() {
    const { photos, disc } = options[model.value];
    const color = colors.querySelector('input:checked').value;
    if (photo.getAttribute('src') !== photos[color]) {
      photo.src = photos[color];
      photo.alt = 'Hyperflite ' + disc.name + ' ' + colorNames[color];
    }
    config.dataset.model = model.value;
    config.dataset.blank = color;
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

  model.addEventListener('change', changeModel);
  colors.addEventListener('change', updatePreview);
  foil.addEventListener('change', updatePreview);
  design.addEventListener('change', updatePreview);
  changeModel();
})();
