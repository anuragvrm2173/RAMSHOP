(() => {
  'use strict';

  const STORAGE_KEY = 'bakaya_reminder_state_v1';
  const DEVANAGARI_DIGITS = '०१२३४५६७८९';
  const FONT_FAMILY = "'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', 'Mangal', sans-serif";

  // DOM तत्व
  const el = {
    shopName: document.getElementById('shopName'),
    customerName: document.getElementById('customerName'),
    customerAddress: document.getElementById('customerAddress'),
    mobileNumber: document.getElementById('mobileNumber'),
    mobileHint: document.getElementById('mobileHint'),
    dueDate: document.getElementById('dueDate'),
    formattedDateBadge: document.getElementById('formattedDateBadge'),
    dueTypeRadios: Array.from(document.querySelectorAll('input[name="dueType"]')),
    goldFieldWrap: document.getElementById('goldFieldWrap'),
    silverFieldWrap: document.getElementById('silverFieldWrap'),
    cashFieldWrap: document.getElementById('cashFieldWrap'),
    goldWeight: document.getElementById('goldWeight'),
    silverWeight: document.getElementById('silverWeight'),
    cashAmount: document.getElementById('cashAmount'),
    dueError: document.getElementById('dueError'),
    saveIndicatorText: document.getElementById('saveIndicatorText'),
    openResetConfirm: document.getElementById('openResetConfirm'),
    resetConfirmBar: document.getElementById('resetConfirmBar'),
    confirmClearCustomer: document.getElementById('confirmClearCustomer'),
    confirmClearAll: document.getElementById('confirmClearAll'),
    cancelReset: document.getElementById('cancelReset'),
    copyMessageBtn: document.getElementById('copyMessageBtn'),
    copyBtnText: document.getElementById('copyBtnText'),
    messageEmptyState: document.getElementById('messageEmptyState'),
    messageText: document.getElementById('messageText'),
    actionsStatusNote: document.getElementById('actionsStatusNote'),
    whatsappBtn: document.getElementById('whatsappBtn'),
    smsBtn: document.getElementById('smsBtn'),
    callBtn: document.getElementById('callBtn'),
    pdfBtn: document.getElementById('pdfBtn'),
    pdfModal: document.getElementById('pdfModal'),
    pdfModalStatus: document.getElementById('pdfModalStatus'),
    pdfPreviewImage: document.getElementById('pdfPreviewImage'),
    closePdfModal: document.getElementById('closePdfModal'),
    sharePdfBtn: document.getElementById('sharePdfBtn'),
    downloadPdfBtn: document.getElementById('downloadPdfBtn'),
    modalShareHint: document.getElementById('modalShareHint'),
    toast: document.getElementById('toast')
  };

  let state = createDefaultState();
  let currentPdf = null;
  let toastTimer = null;
  let saveFlashTimer = null;

  function getTodayLocalISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function createDefaultState() {
    return {
      shopName: '',
      customerName: '',
      customerAddress: '',
      mobileNumber: '',
      dueType: 'gold',
      goldWeight: '',
      silverWeight: '',
      cashAmount: '',
      dueDate: getTodayLocalISO()
    };
  }

  function normalizeDigits(str) {
    return String(str || '').replace(/[०-९]/g, (ch) => {
      const idx = DEVANAGARI_DIGITS.indexOf(ch);
      return idx >= 0 ? String(idx) : ch;
    });
  }

  function sanitizeDecimalInput(value, maxDecimals) {
    let cleaned = normalizeDigits(value)
      .replace(/,/g, '')
      .replace(/[^\d.]/g, '');

    const firstDot = cleaned.indexOf('.');
    if (firstDot !== -1) {
      const before = cleaned.slice(0, firstDot);
      let after = cleaned.slice(firstDot + 1).replace(/\./g, '');
      if (typeof maxDecimals === 'number') {
        after = after.slice(0, maxDecimals);
      }
      cleaned = `${before}.${after}`;
    }
    return cleaned;
  }

  function parsePositiveAmount(rawValue) {
    const cleaned = normalizeDigits(rawValue).replace(/,/g, '').trim();
    if (!cleaned) return 0;
    const num = Number(cleaned);
    if (!Number.isFinite(num) || num <= 0) return 0;
    return num;
  }

  function formatWeight(num) {
    const rounded = Math.round(num * 1000) / 1000;
    if (Number.isInteger(rounded)) {
      return rounded.toLocaleString('en-IN');
    }
    const fixed = rounded.toFixed(3).replace(/\.?0+$/, '');
    const parts = fixed.split('.');
    const intPart = Number(parts[0]).toLocaleString('en-IN');
    return parts[1] ? `${intPart}.${parts[1]}` : intPart;
  }

  function formatCash(num) {
    const rounded = Math.round(num * 100) / 100;
    if (Number.isInteger(rounded)) {
      return rounded.toLocaleString('en-IN');
    }
    return rounded.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatDateDDMMYYYY(isoDate) {
    const fallback = getTodayLocalISO();
    const raw = (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) ? isoDate : fallback;
    const [year, month, day] = raw.split('-');
    return `${day}/${month}/${year}`;
  }

  function normalizePhone(rawPhone) {
    const input = normalizeDigits(rawPhone).trim();
    if (!input) {
      return { status: 'empty', waNumber: '', telNumber: '', smsNumber: '', display: '' };
    }

    const hasPlus = input.startsWith('+');
    let digits = input.replace(/\D/g, '');

    if (!digits) {
      return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '' };
    }

    // अंतरराष्ट्रीय नंबर (यदि यूजर ने स्पष्ट रूप से + के साथ और 91 के अलावा कोई देश कोड डाला हो)
    if (hasPlus && !digits.startsWith('91')) {
      if (digits.length >= 8 && digits.length <= 15) {
        return {
          status: 'valid',
          waNumber: digits,
          telNumber: `+${digits}`,
          smsNumber: `+${digits}`,
          display: `+${digits}`
        };
      }
      return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '' };
    }

    // भारतीय मोबाइल नंबर नॉर्मलाइजेशन (+91, 91, या 0 हटाकर)
    if (digits.length === 12 && digits.startsWith('91')) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith('0')) {
      digits = digits.slice(1);
    }

    if (/^[6-9]\d{9}$/.test(digits)) {
      return {
        status: 'valid',
        waNumber: `91${digits}`,
        telNumber: `+91${digits}`,
        smsNumber: `+91${digits}`,
        display: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
      };
    }

    return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '' };
  }

  function getActiveDues() {
    const type = state.dueType;
    const gold = (type === 'gold' || type === 'mixed') ? parsePositiveAmount(state.goldWeight) : 0;
    const silver = (type === 'silver' || type === 'mixed') ? parsePositiveAmount(state.silverWeight) : 0;
    const cash = (type === 'cash' || type === 'mixed') ? parsePositiveAmount(state.cashAmount) : 0;

    return {
      gold,
      silver,
      cash,
      hasAny: gold > 0 || silver > 0 || cash > 0
    };
  }

  function buildReminderMessage() {
    const dues = getActiveDues();
    if (!dues.hasAny) return '';

    const lines = [];
    const shop = state.shopName.trim();
    const customer = state.customerName.trim();

    if (shop) lines.push(shop);
    if (customer) lines.push(customer);

    lines.push('आपका बकाया:');

    if (dues.gold > 0) {
      lines.push(`${formatWeight(dues.gold)} ग्राम सोना`);
    }
    if (dues.silver > 0) {
      lines.push(`${formatWeight(dues.silver)} ग्राम चांदी`);
    }
    if (dues.cash > 0) {
      lines.push(`${formatCash(dues.cash)} रुपये नकद`);
    }

    lines.push(`दिनांक: ${formatDateDDMMYYYY(state.dueDate)}`);
    lines.push('कृपया जल्द से जल्द भुगतान करें।');
    lines.push('धन्यवाद!');

    return lines.join('\n');
  }

  function loadState() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== 'object') return;

      const validTypes = ['gold', 'silver', 'cash', 'mixed'];
      state = {
        shopName: typeof parsed.shopName === 'string' ? parsed.shopName : '',
        customerName: typeof parsed.customerName === 'string' ? parsed.customerName : '',
        customerAddress: typeof parsed.customerAddress === 'string' ? parsed.customerAddress : '',
        mobileNumber: typeof parsed.mobileNumber === 'string' ? parsed.mobileNumber : '',
        dueType: validTypes.includes(parsed.dueType) ? parsed.dueType : 'gold',
        goldWeight: typeof parsed.goldWeight === 'string' ? parsed.goldWeight : '',
        silverWeight: typeof parsed.silverWeight === 'string' ? parsed.silverWeight : '',
        cashAmount: typeof parsed.cashAmount === 'string' ? parsed.cashAmount : '',
        dueDate: (typeof parsed.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dueDate))
          ? parsed.dueDate
          : getTodayLocalISO()
      };
    } catch (_err) {
      // प्राइवेट मोड या लोकल स्टोरेज प्रतिबंध होने पर ऐप सामान्य रूप से चलेगा
      el.saveIndicatorText.textContent = 'अस्थायी मोड';
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      el.saveIndicatorText.textContent = 'डेटा सेव हुआ';
      clearTimeout(saveFlashTimer);
      saveFlashTimer = setTimeout(() => {
        el.saveIndicatorText.textContent = 'डेटा सेव है';
      }, 1200);
    } catch (_err) {
      el.saveIndicatorText.textContent = 'अस्थायी मोड';
    }
  }

  function syncInputsFromState() {
    el.shopName.value = state.shopName;
    el.customerName.value = state.customerName;
    el.customerAddress.value = state.customerAddress;
    el.mobileNumber.value = state.mobileNumber;
    el.goldWeight.value = state.goldWeight;
    el.silverWeight.value = state.silverWeight;
    el.cashAmount.value = state.cashAmount;
    el.dueDate.value = state.dueDate || getTodayLocalISO();

    el.dueTypeRadios.forEach((radio) => {
      radio.checked = radio.value === state.dueType;
    });
  }

  function updateDueFieldVisibility() {
    const type = state.dueType;
    el.goldFieldWrap.hidden = !(type === 'gold' || type === 'mixed');
    el.silverFieldWrap.hidden = !(type === 'silver' || type === 'mixed');
    el.cashFieldWrap.hidden = !(type === 'cash' || type === 'mixed');
  }

  function render() {
    updateDueFieldVisibility();

    // तारीख बैज
    el.formattedDateBadge.textContent = formatDateDDMMYYYY(state.dueDate);

    // मोबाइल नंबर स्थिति
    const phone = normalizePhone(state.mobileNumber);
    el.mobileHint.classList.remove('is-valid', 'is-error');
    if (phone.status === 'empty') {
      el.mobileHint.textContent = 'WhatsApp, SMS और कॉल के लिए 10 अंकों का मोबाइल नंबर दर्ज करें।';
    } else if (phone.status === 'invalid') {
      el.mobileHint.textContent = 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।';
      el.mobileHint.classList.add('is-error');
    } else {
      el.mobileHint.textContent = `सही नंबर: ${phone.display}`;
      el.mobileHint.classList.add('is-valid');
    }

    // बकाया और मैसेज
    const dues = getActiveDues();
    const message = buildReminderMessage();

    if (dues.hasAny) {
      el.dueError.hidden = true;
      el.dueError.textContent = '';
      el.messageEmptyState.hidden = true;
      el.messageText.hidden = false;
      el.messageText.textContent = message;
      el.copyMessageBtn.disabled = false;
    } else {
      const hasAnyRawDue = Boolean(
        (state.dueType === 'gold' && state.goldWeight.trim()) ||
        (state.dueType === 'silver' && state.silverWeight.trim()) ||
        (state.dueType === 'cash' && state.cashAmount.trim()) ||
        (state.dueType === 'mixed' && (state.goldWeight.trim() || state.silverWeight.trim() || state.cashAmount.trim()))
      );
      if (hasAnyRawDue) {
        el.dueError.hidden = false;
        el.dueError.textContent = 'बकाया की राशि या वजन शून्य (0) से अधिक होना चाहिए।';
      } else {
        el.dueError.hidden = true;
        el.dueError.textContent = '';
      }
      el.messageEmptyState.hidden = false;
      el.messageText.hidden = true;
      el.messageText.textContent = '';
      el.copyMessageBtn.disabled = true;
    }

    // बटन सक्रिय/निष्क्रिय स्थिति
    const phoneValid = phone.status === 'valid';
    const hasDue = dues.hasAny;

    setButtonEnabled(el.whatsappBtn, phoneValid && hasDue);
    setButtonEnabled(el.smsBtn, phoneValid && hasDue);
    setButtonEnabled(el.callBtn, phoneValid);
    setButtonEnabled(el.pdfBtn, hasDue);

    // सहायक स्थिति संदेश
    el.actionsStatusNote.classList.remove('is-warning', 'is-ready');
    if (!hasDue && !phoneValid) {
      el.actionsStatusNote.textContent = 'बटन सक्रिय करने के लिए बकाया राशि/वजन दर्ज करें। WhatsApp, SMS और कॉल के लिए मोबाइल नंबर भी जरूरी है।';
      el.actionsStatusNote.classList.add('is-warning');
    } else if (!hasDue) {
      el.actionsStatusNote.textContent = 'WhatsApp, SMS और PDF के लिए कम से कम एक बकाया राशि या वजन दर्ज करें। कॉल बटन सक्रिय है।';
      el.actionsStatusNote.classList.add('is-warning');
    } else if (!phoneValid) {
      el.actionsStatusNote.textContent = 'PDF तैयार करने के लिए बटन सक्रिय है। WhatsApp, SMS और कॉल के लिए सही मोबाइल नंबर दर्ज करें।';
      el.actionsStatusNote.classList.add('is-warning');
    } else {
      el.actionsStatusNote.textContent = 'सभी चार विकल्प तैयार हैं — आप तुरंत रिमाइंडर भेज सकते हैं।';
      el.actionsStatusNote.classList.add('is-ready');
    }
  }

  function setButtonEnabled(button, enabled) {
    button.disabled = !enabled;
    button.setAttribute('aria-disabled', enabled ? 'false' : 'true');
  }

  function showToast(text) {
    el.toast.textContent = text;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2800);
  }

  function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function triggerLink(href, openInNewTab) {
    const anchor = document.createElement('a');
    anchor.href = href;
    if (openInNewTab) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  // =========================================================
  // मुख्य बटन क्रियाएं
  // =========================================================
  function handleWhatsApp() {
    const phone = normalizePhone(state.mobileNumber);
    const message = buildReminderMessage();
    if (phone.status !== 'valid' || !message) return;

    const url = `https://wa.me/${phone.waNumber}?text=${encodeURIComponent(message)}`;
    triggerLink(url, true);
    showToast('WhatsApp खोला जा रहा है...');
  }

  function handleSMS() {
    const phone = normalizePhone(state.mobileNumber);
    const message = buildReminderMessage();
    if (phone.status !== 'valid' || !message) return;

    const separator = isIOSDevice() ? '&' : '?';
    const url = `sms:${phone.smsNumber}${separator}body=${encodeURIComponent(message)}`;
    triggerLink(url, false);
    showToast('SMS ऐप खोला जा रहा है...');
  }

  function handleCall() {
    const phone = normalizePhone(state.mobileNumber);
    if (phone.status !== 'valid') return;

    const url = `tel:${phone.telNumber}`;
    triggerLink(url, false);
    showToast('फोन डायलर खोला जा रहा है...');
  }

  async function handleCopyMessage() {
    const message = buildReminderMessage();
    if (!message) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
      } else {
        const temp = document.createElement('textarea');
        temp.value = message;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      el.copyBtnText.textContent = 'कॉपी हो गया';
      showToast('रिमाइंडर मैसेज कॉपी हो गया है।');
      setTimeout(() => {
        el.copyBtnText.textContent = 'कॉपी करें';
      }, 1800);
    } catch (_err) {
      showToast('मैसेज कॉपी नहीं हो सका। कृपया हाथ से चुनकर कॉपी करें।');
    }
  }

  // =========================================================
  // हिंदी PDF निर्माण (Canvas 2D नेटिव देवनागरी शेपिंग + jsPDF)
  // =========================================================
  async function ensureHindiFontsLoaded() {
    if (!document.fonts || !document.fonts.load) return;
    try {
      const sample = 'बकाया रिमाइंडर श्री गणेश ज्वैलर्स दिनांक ग्राम सोना चांदी नकद ₹ 0123456789';
      await Promise.allSettled([
        document.fonts.load(`400 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`500 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`600 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`700 28px 'Noto Sans Devanagari'`, sample)
      ]);
      await document.fonts.ready;
    } catch (_err) {
      // सिस्टम देवनागरी फॉन्ट फॉलबैक का उपयोग होगा
    }
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];

    paragraphs.forEach((paragraph) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return;

      const words = trimmed.split(/\s+/);
      let currentLine = '';

      words.forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(testLine).width <= maxWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = '';
          }
          // यदि कोई अकेला शब्द बहुत लंबा हो तो अक्षर-अक्षर तोड़ें
          if (ctx.measureText(word).width > maxWidth) {
            let chunk = '';
            for (const ch of Array.from(word)) {
              const testChunk = chunk + ch;
              if (chunk && ctx.measureText(testChunk).width > maxWidth) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk = testChunk;
              }
            }
            currentLine = chunk;
          } else {
            currentLine = word;
          }
        }
      });

      if (currentLine) lines.push(currentLine);
    });

    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function buildReceiptCanvas() {
    // A4 अनुपात पर उच्च रेजोल्यूशन (200 DPI)
    const W = 1654;
    const H = 2339;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.textBaseline = 'top';

    // बैकग्राउंड पेपर
    ctx.fillStyle = '#FFFEFA';
    ctx.fillRect(0, 0, W, H);

    // हल्का गोल्डन बाहरी और भीतरी बॉर्डर
    ctx.strokeStyle = '#C99A2E';
    ctx.lineWidth = 8;
    drawRoundedRect(ctx, 52, 52, W - 104, H - 104, 24);
    ctx.stroke();

    ctx.strokeStyle = '#E8D6AA';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 74, 74, W - 148, H - 148, 16);
    ctx.stroke();

    const marginX = 128;
    const contentW = W - marginX * 2;
    const shop = state.shopName.trim();
    const customer = state.customerName.trim();
    const address = state.customerAddress.trim();
    const phone = normalizePhone(state.mobileNumber);
    const mobileDisplay = phone.status === 'valid' ? phone.display : state.mobileNumber.trim();
    const formattedDate = formatDateDDMMYYYY(state.dueDate);
    const dues = getActiveDues();

    // 1. ऊपरी डार्क ब्राउन हेडर पट्टी
    const headerX = 78;
    const headerY = 78;
    const headerW = W - 156;

    ctx.font = `700 66px ${FONT_FAMILY}`;
    const mainTitle = shop || 'बकाया रिमाइंडर';
    const titleLines = wrapCanvasText(ctx, mainTitle, headerW - 180);
    const titleLineH = 86;
    const headerH = Math.max(300, 175 + titleLines.length * titleLineH);

    const headerGrad = ctx.createLinearGradient(headerX, headerY, headerX + headerW, headerY + headerH);
    headerGrad.addColorStop(0, '#4A302A');
    headerGrad.addColorStop(1, '#2B1810');
    ctx.fillStyle = headerGrad;
    drawRoundedRect(ctx, headerX, headerY, headerW, headerH, 16);
    ctx.fill();

    // हेडर के नीचे गोल्डन पट्टी
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(headerX, headerY + headerH - 12, headerW, 12);

    // डायमंड प्रतीक
    const cx = W / 2;
    const cy = headerY + 62;
    ctx.fillStyle = 'rgba(243, 216, 139, 0.2)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 30);
    ctx.lineTo(cx + 15, cy - 2);
    ctx.lineTo(cx, cy + 32);
    ctx.lineTo(cx - 15, cy - 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#F3D88B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 30);
    ctx.lineTo(cx + 30, cy - 2);
    ctx.lineTo(cx, cy + 32);
    ctx.lineTo(cx - 30, cy - 2);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - 30, cy - 2);
    ctx.lineTo(cx + 30, cy - 2);
    ctx.stroke();

    // शीर्षक (दुकान का नाम या बकाया रिमाइंडर)
    ctx.fillStyle = '#FCEAB6';
    ctx.textAlign = 'center';
    ctx.font = `700 66px ${FONT_FAMILY}`;
    let curY = headerY + 114;
    titleLines.forEach((line) => {
      ctx.fillText(line, cx, curY);
      curY += titleLineH;
    });

    // उपशीर्षक
    ctx.fillStyle = '#EFE4D2';
    ctx.font = `500 32px ${FONT_FAMILY}`;
    ctx.fillText(shop ? 'बकाया भुगतान रिमाइंडर' : 'भुगतान सूचना पत्र', cx, curY + 4);

    // 2. दिनांक पट्टी
    curY = headerY + headerH + 46;
    ctx.fillStyle = '#FBF3DF';
    ctx.strokeStyle = '#E5D09B';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, curY, contentW, 88, 14);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#5D4037';
    ctx.font = `600 32px ${FONT_FAMILY}`;
    ctx.fillText('भुगतान विवरण', marginX + 34, curY + 26);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#2C1810';
    ctx.font = `700 34px ${FONT_FAMILY}`;
    ctx.fillText(`दिनांक: ${formattedDate}`, marginX + contentW - 34, curY + 25);

    curY += 136;

    // 3. ग्राहक की जानकारी कार्ड (केवल तभी दिखाएं जब कम से कम एक विवरण भरा हो)
    const customerRows = [];
    if (customer) customerRows.push({ label: 'ग्राहक का नाम', value: customer });
    if (mobileDisplay) customerRows.push({ label: 'मोबाइल नंबर', value: mobileDisplay });
    if (address) customerRows.push({ label: 'ग्राहक का पता', value: address });

    if (customerRows.length > 0) {
      const labelColW = 285;
      const valMaxW = contentW - labelColW - 96;
      ctx.font = `600 34px ${FONT_FAMILY}`;

      const preparedRows = customerRows.map((row) => ({
        label: row.label,
        lines: wrapCanvasText(ctx, row.value, valMaxW)
      }));

      let boxInnerH = 98;
      preparedRows.forEach((r, idx) => {
        boxInnerH += r.lines.length * 48 + (idx < preparedRows.length - 1 ? 26 : 0);
      });
      boxInnerH += 34;

      // बॉक्स बैकग्राउंड
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E6D6AE';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, marginX, curY, contentW, boxInnerH, 16);
      ctx.fill();
      ctx.stroke();

      // बाईं सुनहरी पट्टी
      ctx.fillStyle = '#C99A2E';
      ctx.fillRect(marginX, curY + 14, 12, boxInnerH - 28);

      // अनुभाग शीर्षक
      ctx.textAlign = 'left';
      ctx.fillStyle = '#8F6813';
      ctx.font = `700 30px ${FONT_FAMILY}`;
      ctx.fillText('ग्राहक की जानकारी', marginX + 42, curY + 28);

      ctx.strokeStyle = '#F0E5C8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(marginX + 42, curY + 78);
      ctx.lineTo(marginX + contentW - 36, curY + 78);
      ctx.stroke();

      let rowY = curY + 98;
      preparedRows.forEach((row) => {
        ctx.fillStyle = '#795C50';
        ctx.font = `500 32px ${FONT_FAMILY}`;
        ctx.fillText(`${row.label}:`, marginX + 42, rowY);

        ctx.fillStyle = '#2C1810';
        ctx.font = `600 34px ${FONT_FAMILY}`;
        row.lines.forEach((line) => {
          ctx.fillText(line, marginX + 42 + labelColW, rowY - 1);
          rowY += 48;
        });
        rowY += 26;
      });

      curY += boxInnerH + 48;
    }

    // 4. बकाया विवरण तालिका
    ctx.textAlign = 'left';
    ctx.fillStyle = '#3E2723';
    ctx.font = `700 38px ${FONT_FAMILY}`;
    ctx.fillText('आपका बकाया:', marginX, curY);
    curY += 64;

    const dueRows = [];
    if (dues.gold > 0) {
      dueRows.push({
        label: 'सोना',
        value: `${formatWeight(dues.gold)} ग्राम`,
        accent: '#B48316',
        badgeBg: '#FDF3D2'
      });
    }
    if (dues.silver > 0) {
      dueRows.push({
        label: 'चांदी',
        value: `${formatWeight(dues.silver)} ग्राम`,
        accent: '#5B6470',
        badgeBg: '#EEF1F4'
      });
    }
    if (dues.cash > 0) {
      dueRows.push({
        label: 'नकद रुपये',
        value: `₹ ${formatCash(dues.cash)}`,
        accent: '#14633F',
        badgeBg: '#E7F5ED'
      });
    }

    const tableHeaderH = 88;
    const rowH = 122;
    const tableH = tableHeaderH + dueRows.length * rowH;

    // तालिका आउटर बॉक्स
    ctx.save();
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.clip();

    // हेडर रो
    ctx.fillStyle = '#3E2723';
    ctx.fillRect(marginX, curY, contentW, tableHeaderH);

    ctx.fillStyle = '#FCEAB6';
    ctx.font = `700 32px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('बकाया का विवरण', marginX + 42, curY + 26);

    ctx.textAlign = 'right';
    ctx.fillText('मात्रा / राशि', marginX + contentW - 42, curY + 26);

    // डेटा रो
    dueRows.forEach((item, index) => {
      const y = curY + tableHeaderH + index * rowH;
      ctx.fillStyle = index % 2 === 0 ? '#FFFFFF' : '#FCF8EE';
      ctx.fillRect(marginX, y, contentW, rowH);

      if (index > 0) {
        ctx.strokeStyle = '#EADCB7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(marginX, y);
        ctx.lineTo(marginX + contentW, y);
        ctx.stroke();
      }

      // रंगीन संकेत बिंदु
      ctx.fillStyle = item.badgeBg;
      drawRoundedRect(ctx, marginX + 40, y + 36, 50, 50, 14);
      ctx.fill();

      ctx.fillStyle = item.accent;
      ctx.beginPath();
      ctx.arc(marginX + 65, y + 61, 11, 0, Math.PI * 2);
      ctx.fill();

      // लेबल
      ctx.textAlign = 'left';
      ctx.fillStyle = '#3E2723';
      ctx.font = `600 40px ${FONT_FAMILY}`;
      ctx.fillText(item.label, marginX + 114, y + 38);

      // मान
      ctx.textAlign = 'right';
      ctx.fillStyle = '#2C1810';
      ctx.font = `700 44px ${FONT_FAMILY}`;
      ctx.fillText(item.value, marginX + contentW - 42, y + 36);
    });

    ctx.restore();

    // तालिका बॉर्डर
    ctx.strokeStyle = '#C99A2E';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.stroke();

    curY += tableH + 62;

    // 5. विनम्र संदेश बॉक्स
    const noteBoxH = shop ? 248 : 206;
    ctx.fillStyle = '#FBF5E6';
    ctx.strokeStyle = '#DFC890';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, curY, contentW, noteBoxH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#3E2723';
    ctx.font = `600 40px ${FONT_FAMILY}`;
    ctx.fillText('कृपया जल्द से जल्द भुगतान करें।', cx, curY + 50);

    ctx.fillStyle = '#8F6813';
    ctx.font = `700 42px ${FONT_FAMILY}`;
    ctx.fillText('धन्यवाद!', cx, curY + 116);

    if (shop) {
      ctx.fillStyle = '#5D4037';
      ctx.font = `600 30px ${FONT_FAMILY}`;
      const shopSig = wrapCanvasText(ctx, `— ${shop}`, contentW - 100)[0] || '';
      ctx.fillText(shopSig, cx, curY + 184);
    }

    // 6. निचला फूटर
    const footerLineY = H - 180;
    ctx.strokeStyle = '#E6D6AA';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(marginX, footerLineY);
    ctx.lineTo(marginX + contentW, footerLineY);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#795C50';
    ctx.font = `500 26px ${FONT_FAMILY}`;
    ctx.fillText('यह एक डिजिटल भुगतान रिमाइंडर है।', marginX, footerLineY + 28);

    ctx.textAlign = 'right';
    ctx.fillText(`दिनांक: ${formattedDate}`, marginX + contentW, footerLineY + 28);

    return canvas;
  }

  function makeSafePdfFilename() {
    const datePart = formatDateDDMMYYYY(state.dueDate).replace(/\//g, '-');
    return `bakaya-reminder-${datePart}.pdf`;
  }

  function downloadPdfData(pdfData) {
    if (!pdfData) return;
    const url = URL.createObjectURL(pdfData.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = pdfData.filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function canSharePdfFile(file) {
    if (!file || !navigator.share || !navigator.canShare) return false;
    try {
      return navigator.canShare({ files: [file] });
    } catch (_err) {
      return false;
    }
  }

  async function handleGeneratePdf() {
    const dues = getActiveDues();
    if (!dues.hasAny) return;

    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast('PDF टूल लोड नहीं हो सका। कृपया पेज रिफ्रेश करें।');
      return;
    }

    const originalStrong = el.pdfBtn.querySelector('strong');
    const originalTitle = originalStrong ? originalStrong.textContent : '';
    el.pdfBtn.disabled = true;
    if (originalStrong) originalStrong.textContent = 'PDF बन रही है...';

    try {
      await ensureHindiFontsLoaded();
      const canvas = buildReceiptCanvas();
      const imgData = canvas.toDataURL('image/png');

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');

      const blob = pdf.output('blob');
      const filename = makeSafePdfFilename();
      let file = null;
      try {
        file = new File([blob], filename, { type: 'application/pdf' });
      } catch (_err) {
        file = null;
      }

      currentPdf = { blob, file, previewUrl: imgData, filename };

      // प्रीव्यू मोडल सेटअप
      el.pdfPreviewImage.src = imgData;
      const shareSupported = canSharePdfFile(file);
      el.sharePdfBtn.hidden = !shareSupported;
      el.modalShareHint.hidden = shareSupported;

      if (shareSupported) {
        el.pdfModalStatus.textContent = 'नीचे प्रीव्यू देखें — WhatsApp पर भेजने के लिए "WhatsApp पर शेयर करें" दबाएं या डाउनलोड करें।';
      } else {
        // डेस्कटॉप पर सीधे डाउनलोड भी कर दें ताकि एक क्लिक में PDF मिल जाए
        downloadPdfData(currentPdf);
        el.pdfModalStatus.textContent = 'आपकी हिंदी PDF डाउनलोड हो गई है! नीचे उसका प्रीव्यू देखें।';
        showToast('हिंदी PDF डाउनलोड हो गई है।');
      }

      el.pdfModal.hidden = false;
      document.body.style.overflow = 'hidden';
      el.closePdfModal.focus();
    } catch (_err) {
      showToast('PDF बनाने में समस्या आई। कृपया पुनः प्रयास करें।');
    } finally {
      if (originalStrong) originalStrong.textContent = originalTitle;
      setButtonEnabled(el.pdfBtn, getActiveDues().hasAny);
    }
  }

  async function handleSharePdf() {
    if (!currentPdf || !currentPdf.file || !navigator.share) return;
    try {
      const sharePayload = {
        files: [currentPdf.file],
        title: 'बकाया रिमाइंडर'
      };
      const message = buildReminderMessage();
      if (message) {
        sharePayload.text = message;
      }
      await navigator.share(sharePayload);
      showToast('PDF शेयर की जा रही है।');
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('सीधे शेयर नहीं हो सका — कृपया PDF डाउनलोड करके WhatsApp पर भेजें।');
    }
  }

  function closePdfModal() {
    el.pdfModal.hidden = true;
    document.body.style.overflow = '';
    el.pdfBtn.focus();
  }

  // =========================================================
  // फॉर्म इवेंट लिसनर्स
  // =========================================================
  function bindEvents() {
    el.shopName.addEventListener('input', (e) => {
      state.shopName = e.target.value;
      saveState();
      render();
    });

    el.customerName.addEventListener('input', (e) => {
      state.customerName = e.target.value;
      saveState();
      render();
    });

    el.customerAddress.addEventListener('input', (e) => {
      state.customerAddress = e.target.value;
      saveState();
      render();
    });

    el.mobileNumber.addEventListener('input', (e) => {
      const normalized = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (normalized !== e.target.value) {
        e.target.value = normalized;
      }
      state.mobileNumber = normalized;
      saveState();
      render();
    });

    el.dueDate.addEventListener('input', (e) => {
      state.dueDate = e.target.value || getTodayLocalISO();
      saveState();
      render();
    });

    el.dueTypeRadios.forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (e.target.checked) {
          state.dueType = e.target.value;
          saveState();
          render();
        }
      });
    });

    el.goldWeight.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 3);
      if (cleaned !== e.target.value) {
        e.target.value = cleaned;
      }
      state.goldWeight = cleaned;
      saveState();
      render();
    });

    el.silverWeight.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 3);
      if (cleaned !== e.target.value) {
        e.target.value = cleaned;
      }
      state.silverWeight = cleaned;
      saveState();
      render();
    });

    el.cashAmount.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 2);
      if (cleaned !== e.target.value) {
        e.target.value = cleaned;
      }
      state.cashAmount = cleaned;
      saveState();
      render();
    });

    // चार मुख्य बटन
    el.whatsappBtn.addEventListener('click', handleWhatsApp);
    el.smsBtn.addEventListener('click', handleSMS);
    el.callBtn.addEventListener('click', handleCall);
    el.pdfBtn.addEventListener('click', handleGeneratePdf);
    el.copyMessageBtn.addEventListener('click', handleCopyMessage);

    // फॉर्म साफ करने के विकल्प
    el.openResetConfirm.addEventListener('click', () => {
      el.resetConfirmBar.hidden = !el.resetConfirmBar.hidden;
    });

    el.cancelReset.addEventListener('click', () => {
      el.resetConfirmBar.hidden = true;
    });

    el.confirmClearCustomer.addEventListener('click', () => {
      const savedShop = state.shopName;
      state = createDefaultState();
      state.shopName = savedShop;
      syncInputsFromState();
      saveState();
      render();
      el.resetConfirmBar.hidden = true;
      showToast('ग्राहक की जानकारी साफ हो गई। दुकान का नाम सुरक्षित है।');
    });

    el.confirmClearAll.addEventListener('click', () => {
      state = createDefaultState();
      syncInputsFromState();
      saveState();
      render();
      el.resetConfirmBar.hidden = true;
      showToast('सारी जानकारी साफ कर दी गई है।');
    });

    // PDF मोडल
    el.closePdfModal.addEventListener('click', closePdfModal);
    el.downloadPdfBtn.addEventListener('click', () => {
      if (currentPdf) {
        downloadPdfData(currentPdf);
        showToast('PDF डाउनलोड शुरू हो गया है।');
      }
    });
    el.sharePdfBtn.addEventListener('click', handleSharePdf);

    el.pdfModal.addEventListener('click', (e) => {
      if (e.target === el.pdfModal) {
        closePdfModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !el.pdfModal.hidden) {
        closePdfModal();
      }
    });
  }

  // शुरुआत
  loadState();
  syncInputsFromState();
  bindEvents();
  render();
})();
