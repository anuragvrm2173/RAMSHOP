(() => {
  'use strict';

  const STORAGE_KEYS = {
    draft: 'bakaya_reminder_state_v1',
    shopProfile: 'bakaya_reminder_shop_profile_v1',
    history: 'bakaya_reminder_history_v1',
    refSeq: 'bakaya_reminder_ref_seq_v1',
    pin: 'bakaya_reminder_pin_v1'
  };

  const DEVANAGARI_DIGITS = '०१२३४५६७८९';
  const FONT_FAMILY = "'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', 'Mangal', sans-serif";

  const el = {
    // हेडर और टैब्स
    headerSyncPill: document.getElementById('headerSyncPill'),
    headerSyncText: document.getElementById('headerSyncText'),
    lockNowHeaderBtn: document.getElementById('lockNowHeaderBtn'),
    desktopPendingBadge: document.getElementById('desktopPendingBadge'),
    mobilePendingBadge: document.getElementById('mobilePendingBadge'),
    tabButtons: Array.from(document.querySelectorAll('[data-tab]')),
    tabPanels: Array.from(document.querySelectorAll('[data-panel]')),
    footerPrivacyNote: document.getElementById('footerPrivacyNote'),

    // रिमाइंडर फॉर्म
    currentRefBadge: document.getElementById('currentRefBadge'),
    editingRecordPill: document.getElementById('editingRecordPill'),
    shopName: document.getElementById('shopName'),
    customerName: document.getElementById('customerName'),
    customerAddress: document.getElementById('customerAddress'),
    mobileNumber: document.getElementById('mobileNumber'),
    mobileHint: document.getElementById('mobileHint'),
    dueDate: document.getElementById('dueDate'),
    formattedDateBadge: document.getElementById('formattedDateBadge'),
    setTodayBtn: document.getElementById('setTodayBtn'),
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
    saveHistoryBtn: document.getElementById('saveHistoryBtn'),
    resetConfirmBar: document.getElementById('resetConfirmBar'),
    confirmClearCustomer: document.getElementById('confirmClearCustomer'),
    confirmClearAll: document.getElementById('confirmClearAll'),
    cancelReset: document.getElementById('cancelReset'),

    // मैसेज प्रीव्यू और 4 मुख्य बटन
    copyMessageBtn: document.getElementById('copyMessageBtn'),
    copyBtnText: document.getElementById('copyBtnText'),
    messageEmptyState: document.getElementById('messageEmptyState'),
    messageText: document.getElementById('messageText'),
    actionsStatusNote: document.getElementById('actionsStatusNote'),
    whatsappBtn: document.getElementById('whatsappBtn'),
    smsBtn: document.getElementById('smsBtn'),
    callBtn: document.getElementById('callBtn'),
    pdfBtn: document.getElementById('pdfBtn'),

    // इतिहास
    summaryPendingCount: document.getElementById('summaryPendingCount'),
    summaryPendingCash: document.getElementById('summaryPendingCash'),
    summaryPendingGold: document.getElementById('summaryPendingGold'),
    summaryPendingSilver: document.getElementById('summaryPendingSilver'),
    historySearch: document.getElementById('historySearch'),
    filterPills: Array.from(document.querySelectorAll('.filter-pill')),
    historyList: document.getElementById('historyList'),
    historyEmptyState: document.getElementById('historyEmptyState'),
    historyEmptyText: document.getElementById('historyEmptyText'),

    // दुकान प्रोफाइल (देखें और एडिट करें)
    editShopProfileBtn: document.getElementById('editShopProfileBtn'),
    editShopProfileBigBtn: document.getElementById('editShopProfileBigBtn'),
    shopProfileView: document.getElementById('shopProfileView'),
    viewShopName: document.getElementById('viewShopName'),
    viewShopPhone: document.getElementById('viewShopPhone'),
    viewShopAddress: document.getElementById('viewShopAddress'),
    shopProfileEditForm: document.getElementById('shopProfileEditForm'),
    profileShopName: document.getElementById('profileShopName'),
    profileShopPhone: document.getElementById('profileShopPhone'),
    profileShopAddress: document.getElementById('profileShopAddress'),
    saveShopProfileBtn: document.getElementById('saveShopProfileBtn'),
    cancelShopEditBtn: document.getElementById('cancelShopEditBtn'),

    // ग्राहक जोड़ें / एडिट करें मोडल
    openAddCustomerBtn: document.getElementById('openAddCustomerBtn'),
    customerEditModal: document.getElementById('customerEditModal'),
    customerEditModalTitle: document.getElementById('customerEditModalTitle'),
    customerEditModalSub: document.getElementById('customerEditModalSub'),
    closeCustomerEditModal: document.getElementById('closeCustomerEditModal'),
    customerEditForm: document.getElementById('customerEditForm'),
    editCustomerName: document.getElementById('editCustomerName'),
    editCustomerMobile: document.getElementById('editCustomerMobile'),
    editCustomerAddress: document.getElementById('editCustomerAddress'),
    initialBalanceBox: document.getElementById('initialBalanceBox'),
    initGoldInput: document.getElementById('initGoldInput'),
    initSilverInput: document.getElementById('initSilverInput'),
    initCashInput: document.getElementById('initCashInput'),
    customerEditError: document.getElementById('customerEditError'),
    saveCustomerEditBtn: document.getElementById('saveCustomerEditBtn'),
    cancelCustomerEditBtn: document.getElementById('cancelCustomerEditBtn'),

    // बकाया जोड़ें / जमा / अपडेट मोडल
    balanceModal: document.getElementById('balanceModal'),
    balanceModalTitle: document.getElementById('balanceModalTitle'),
    balanceCustomerInfo: document.getElementById('balanceCustomerInfo'),
    closeBalanceModal: document.getElementById('closeBalanceModal'),
    balanceCurrentPills: document.getElementById('balanceCurrentPills'),
    balModeBtns: Array.from(document.querySelectorAll('.bal-mode-btn')),
    balanceForm: document.getElementById('balanceForm'),
    balanceModeHint: document.getElementById('balanceModeHint'),
    fillFullDueBtn: document.getElementById('fillFullDueBtn'),
    balGoldInput: document.getElementById('balGoldInput'),
    balSilverInput: document.getElementById('balSilverInput'),
    balCashInput: document.getElementById('balCashInput'),
    balDateInput: document.getElementById('balDateInput'),
    balNoteInput: document.getElementById('balNoteInput'),
    balancePreviewPills: document.getElementById('balancePreviewPills'),
    balanceError: document.getElementById('balanceError'),
    balanceSubmitBtn: document.getElementById('balanceSubmitBtn'),
    ledgerList: document.getElementById('ledgerList'),
    ledgerEmpty: document.getElementById('ledgerEmpty'),

    // PIN लॉक
    pinStatusBadge: document.getElementById('pinStatusBadge'),
    currentPinGroup: document.getElementById('currentPinGroup'),
    currentPinInput: document.getElementById('currentPinInput'),
    newPinInput: document.getElementById('newPinInput'),
    confirmPinInput: document.getElementById('confirmPinInput'),
    pinFeedback: document.getElementById('pinFeedback'),
    savePinBtn: document.getElementById('savePinBtn'),
    lockAppBtn: document.getElementById('lockAppBtn'),
    removePinBtn: document.getElementById('removePinBtn'),
    pinLockOverlay: document.getElementById('pinLockOverlay'),
    unlockPinForm: document.getElementById('unlockPinForm'),
    unlockPinInput: document.getElementById('unlockPinInput'),
    unlockPinError: document.getElementById('unlockPinError'),

    // ऑनलाइन क्लाउड सिंक
    cloudStatusBadge: document.getElementById('cloudStatusBadge'),
    cloudInfoBanner: document.getElementById('cloudInfoBanner'),
    cloudUrlInput: document.getElementById('cloudUrlInput'),
    cloudShopCodeInput: document.getElementById('cloudShopCodeInput'),
    cloudKeyInput: document.getElementById('cloudKeyInput'),
    cloudSyncMeta: document.getElementById('cloudSyncMeta'),
    connectCloudBtn: document.getElementById('connectCloudBtn'),
    pushCloudBtn: document.getElementById('pushCloudBtn'),
    pullCloudBtn: document.getElementById('pullCloudBtn'),
    disconnectCloudBtn: document.getElementById('disconnectCloudBtn'),

    // बैकअप और रीस्टोर
    exportBackupBtn: document.getElementById('exportBackupBtn'),
    importBackupInput: document.getElementById('importBackupInput'),

    // PDF मोडल और टोस्ट
    pdfModal: document.getElementById('pdfModal'),
    pdfModalStatus: document.getElementById('pdfModalStatus'),
    pdfPreviewImage: document.getElementById('pdfPreviewImage'),
    closePdfModal: document.getElementById('closePdfModal'),
    sharePdfBtn: document.getElementById('sharePdfBtn'),
    downloadPdfBtn: document.getElementById('downloadPdfBtn'),
    modalShareHint: document.getElementById('modalShareHint'),
    toast: document.getElementById('toast')
  };

  let shopProfile = { name: '', phone: '', address: '' };
  let isEditingShopProfile = false;
  let editingCustomerId = null;
  let balanceCustomerId = null;
  let balanceMode = 'add';
  let historyRecords = [];
  let historyFilter = 'all';
  let historySearchQuery = '';
  let confirmDeleteId = null;
  let pinRecord = null; // { salt, hash }
  let isUnlocked = true;
  let state = createDefaultState();
  let currentPdf = null;
  let toastTimer = null;
  let saveFlashTimer = null;
  let cloudSyncTimer = null;

  // =========================================================
  // सुरक्षित लोकल स्टोरेज हेल्पर्स
  // =========================================================
  function readJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function getTodayLocalISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatDateDDMMYYYY(isoDate) {
    const fallback = getTodayLocalISO();
    const raw = (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) ? isoDate : fallback;
    const [year, month, day] = raw.split('-');
    return `${day}/${month}/${year}`;
  }

  function formatTimeShort(isoTimestamp) {
    if (!isoTimestamp) return '';
    try {
      const d = new Date(isoTimestamp);
      if (Number.isNaN(d.getTime())) return '';
      const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      const timeStr = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      return `${dateStr}, ${timeStr}`;
    } catch (_err) {
      return '';
    }
  }

  function generateRefNo(dateIso, peekOnly) {
    const compactDate = (dateIso && /^\d{4}-\d{2}-\d{2}$/.test(dateIso))
      ? dateIso.replace(/-/g, '')
      : getTodayLocalISO().replace(/-/g, '');
    const seqMap = readJson(STORAGE_KEYS.refSeq, {});
    const current = Number(seqMap[compactDate]) || 0;
    const nextNum = current + 1;
    if (!peekOnly) {
      seqMap[compactDate] = nextNum;
      writeJson(STORAGE_KEYS.refSeq, seqMap);
    }
    return `BR-${compactDate}-${String(nextNum).padStart(2, '0')}`;
  }

  function createRecordId() {
    if (window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID();
    }
    return `rec-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  }

  function createDefaultState() {
    const today = getTodayLocalISO();
    return {
      activeRecordId: null,
      refNo: generateRefNo(today, true),
      shopName: shopProfile.name || '',
      customerName: '',
      customerAddress: '',
      mobileNumber: '',
      dueType: 'gold',
      goldWeight: '',
      silverWeight: '',
      cashAmount: '',
      dueDate: today
    };
  }

  function normalizeDigits(str) {
    return String(str || '').replace(/[०-९]/g, (ch) => {
      const idx = DEVANAGARI_DIGITS.indexOf(ch);
      return idx >= 0 ? String(idx) : ch;
    });
  }

  function sanitizeDecimalInput(value, maxDecimals) {
    let cleaned = normalizeDigits(value).replace(/,/g, '').replace(/[^\d.]/g, '');
    const firstDot = cleaned.indexOf('.');
    if (firstDot !== -1) {
      const before = cleaned.slice(0, firstDot);
      let after = cleaned.slice(firstDot + 1).replace(/\./g, '');
      if (typeof maxDecimals === 'number') after = after.slice(0, maxDecimals);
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

  function roundWeight(num) {
    return Math.round((Number(num) || 0) * 1000) / 1000;
  }

  function roundCash(num) {
    return Math.round((Number(num) || 0) * 100) / 100;
  }

  function amountToInputStr(num, maxDecimals) {
    const val = maxDecimals === 2 ? roundCash(num) : roundWeight(num);
    if (!val || val <= 0) return '';
    if (Number.isInteger(val)) return String(val);
    return val.toFixed(maxDecimals).replace(/\.?0+$/, '');
  }

  function deriveDueType(gold, silver, cash, fallbackType) {
    const count = (gold > 0 ? 1 : 0) + (silver > 0 ? 1 : 0) + (cash > 0 ? 1 : 0);
    if (count > 1) return 'mixed';
    if (gold > 0) return 'gold';
    if (silver > 0) return 'silver';
    if (cash > 0) return 'cash';
    return fallbackType || 'cash';
  }

  function buildDuePillsHtml(gold, silver, cash, emptyLabel) {
    const pills = [];
    if (gold > 0) pills.push(`<span class="due-mini-pill due-mini-gold">${escapeHtml(formatWeight(gold))} ग्राम सोना</span>`);
    if (silver > 0) pills.push(`<span class="due-mini-pill due-mini-silver">${escapeHtml(formatWeight(silver))} ग्राम चांदी</span>`);
    if (cash > 0) pills.push(`<span class="due-mini-pill due-mini-cash">₹ ${escapeHtml(formatCash(cash))} नकद</span>`);
    if (pills.length === 0) {
      return `<span class="due-mini-pill due-mini-cash">${escapeHtml(emptyLabel || 'कोई बकाया नहीं (₹ 0)')}</span>`;
    }
    return pills.join('');
  }

  function getRecordBalance(rec) {
    const d = getActiveDues(rec);
    return {
      gold: roundWeight(d.gold),
      silver: roundWeight(d.silver),
      cash: roundCash(d.cash)
    };
  }

  function hasAnyBalance(bal) {
    return bal.gold > 0 || bal.silver > 0 || bal.cash > 0;
  }

  function formatWeight(num) {
    const rounded = roundWeight(num);
    if (Number.isInteger(rounded)) return rounded.toLocaleString('en-IN');
    const fixed = rounded.toFixed(3).replace(/\.?0+$/, '');
    const parts = fixed.split('.');
    const intPart = Number(parts[0]).toLocaleString('en-IN');
    return parts[1] ? `${intPart}.${parts[1]}` : intPart;
  }

  function formatCash(num) {
    const rounded = roundCash(num);
    if (Number.isInteger(rounded)) return rounded.toLocaleString('en-IN');
    return rounded.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);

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

  function getActiveDues(srcState) {
    const s = srcState || state;
    const type = s.dueType;
    const gold = (type === 'gold' || type === 'mixed') ? parsePositiveAmount(s.goldWeight) : 0;
    const silver = (type === 'silver' || type === 'mixed') ? parsePositiveAmount(s.silverWeight) : 0;
    const cash = (type === 'cash' || type === 'mixed') ? parsePositiveAmount(s.cashAmount) : 0;
    return { gold, silver, cash, hasAny: gold > 0 || silver > 0 || cash > 0 };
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
    if (dues.gold > 0) lines.push(`${formatWeight(dues.gold)} ग्राम सोना`);
    if (dues.silver > 0) lines.push(`${formatWeight(dues.silver)} ग्राम चांदी`);
    if (dues.cash > 0) lines.push(`${formatCash(dues.cash)} रुपये नकद`);
    lines.push(`दिनांक: ${formatDateDDMMYYYY(state.dueDate)}`);
    lines.push('कृपया जल्द से जल्द भुगतान करें।');
    lines.push('धन्यवाद!');
    return lines.join('\n');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return ch;
      }
    });
  }

  function showToast(text) {
    el.toast.textContent = text;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2900);
  }

  // =========================================================
  // लोड व सेव
  // =========================================================
  function loadAllLocalData() {
    const savedProfile = readJson(STORAGE_KEYS.shopProfile, null);
    if (savedProfile && typeof savedProfile === 'object') {
      shopProfile = {
        name: typeof savedProfile.name === 'string' ? savedProfile.name : '',
        phone: typeof savedProfile.phone === 'string' ? savedProfile.phone : '',
        address: typeof savedProfile.address === 'string' ? savedProfile.address : ''
      };
    }

    const savedHistory = readJson(STORAGE_KEYS.history, []);
    historyRecords = Array.isArray(savedHistory)
      ? savedHistory.map((rec) => Object.assign({}, rec, {
          transactions: Array.isArray(rec.transactions) ? rec.transactions : []
        }))
      : [];

    const savedPin = readJson(STORAGE_KEYS.pin, null);
    pinRecord = (savedPin && savedPin.salt && savedPin.hash) ? savedPin : null;

    const savedDraft = readJson(STORAGE_KEYS.draft, null);
    const validTypes = ['gold', 'silver', 'cash', 'mixed'];
    if (savedDraft && typeof savedDraft === 'object') {
      const dueDate = (typeof savedDraft.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(savedDraft.dueDate))
        ? savedDraft.dueDate
        : getTodayLocalISO();
      state = {
        activeRecordId: typeof savedDraft.activeRecordId === 'string' ? savedDraft.activeRecordId : null,
        refNo: typeof savedDraft.refNo === 'string' && savedDraft.refNo.trim()
          ? savedDraft.refNo
          : generateRefNo(dueDate, true),
        shopName: typeof savedDraft.shopName === 'string' ? savedDraft.shopName : (shopProfile.name || ''),
        customerName: typeof savedDraft.customerName === 'string' ? savedDraft.customerName : '',
        customerAddress: typeof savedDraft.customerAddress === 'string' ? savedDraft.customerAddress : '',
        mobileNumber: typeof savedDraft.mobileNumber === 'string' ? savedDraft.mobileNumber : '',
        dueType: validTypes.includes(savedDraft.dueType) ? savedDraft.dueType : 'gold',
        goldWeight: typeof savedDraft.goldWeight === 'string' ? savedDraft.goldWeight : '',
        silverWeight: typeof savedDraft.silverWeight === 'string' ? savedDraft.silverWeight : '',
        cashAmount: typeof savedDraft.cashAmount === 'string' ? savedDraft.cashAmount : '',
        dueDate
      };
      // पुराना ड्राफ्ट लोड होने पर यदि shopProfile खाली हो तो नाम भर दें
      if (!shopProfile.name && state.shopName.trim()) {
        shopProfile.name = state.shopName.trim();
        writeJson(STORAGE_KEYS.shopProfile, shopProfile);
      }
    } else {
      state = createDefaultState();
    }
  }

  function saveDraft() {
    const ok = writeJson(STORAGE_KEYS.draft, state);
    if (ok) {
      el.saveIndicatorText.textContent = 'डेटा सेव हुआ';
      clearTimeout(saveFlashTimer);
      saveFlashTimer = setTimeout(() => {
        el.saveIndicatorText.textContent = 'डेटा सेव है';
      }, 1200);
    } else {
      el.saveIndicatorText.textContent = 'अस्थायी मोड';
    }
  }

  function saveHistoryLocal() {
    writeJson(STORAGE_KEYS.history, historyRecords);
    scheduleCloudPush();
  }

  function saveShopProfileLocal(syncDraftName) {
    writeJson(STORAGE_KEYS.shopProfile, shopProfile);
    if (syncDraftName) {
      state.shopName = shopProfile.name;
      el.shopName.value = state.shopName;
      saveDraft();
    }
    syncShopProfileInputs();
    scheduleCloudPush();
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

  function hasShopProfileData() {
    return Boolean(
      (shopProfile.name && shopProfile.name.trim()) ||
      (shopProfile.phone && shopProfile.phone.trim()) ||
      (shopProfile.address && shopProfile.address.trim())
    );
  }

  function syncShopProfileInputs() {
    el.profileShopName.value = shopProfile.name || '';
    el.profileShopPhone.value = shopProfile.phone || '';
    el.profileShopAddress.value = shopProfile.address || '';
    renderShopProfileSection();
  }

  function renderShopProfileSection() {
    const hasData = hasShopProfileData();
    const showEdit = !hasData || isEditingShopProfile;

    el.shopProfileView.hidden = showEdit;
    el.shopProfileEditForm.hidden = !showEdit;
    el.editShopProfileBtn.hidden = showEdit;
    el.cancelShopEditBtn.hidden = !hasData;

    const phoneNorm = normalizePhone(shopProfile.phone);
    el.viewShopName.textContent = shopProfile.name.trim() || 'दर्ज नहीं है';
    el.viewShopPhone.textContent = phoneNorm.status === 'valid'
      ? phoneNorm.display
      : (shopProfile.phone.trim() || 'दर्ज नहीं है');
    el.viewShopAddress.textContent = shopProfile.address.trim() || 'दर्ज नहीं है';
  }

  // =========================================================
  // टैब नेविगेशन
  // =========================================================
  function switchTab(tabName) {
    el.tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    el.tabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== tabName;
    });
    if (tabName === 'history') {
      renderHistory();
    } else if (tabName === 'settings') {
      syncShopProfileInputs();
      renderPinSettingsUI();
      renderCloudStatusUI();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================
  // मुख्य फॉर्म रेंडर
  // =========================================================
  function updateDueFieldVisibility() {
    const type = state.dueType;
    el.goldFieldWrap.hidden = !(type === 'gold' || type === 'mixed');
    el.silverFieldWrap.hidden = !(type === 'silver' || type === 'mixed');
    el.cashFieldWrap.hidden = !(type === 'cash' || type === 'mixed');
  }

  function setButtonEnabled(button, enabled) {
    button.disabled = !enabled;
    button.setAttribute('aria-disabled', enabled ? 'false' : 'true');
  }

  function renderReminderTab() {
    updateDueFieldVisibility();

    const today = getTodayLocalISO();
    el.formattedDateBadge.textContent = formatDateDDMMYYYY(state.dueDate);
    el.setTodayBtn.hidden = (state.dueDate === today);

    el.currentRefBadge.textContent = `संदर्भ क्र.: ${state.refNo}`;
    el.editingRecordPill.hidden = !state.activeRecordId;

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
      el.dueError.hidden = !hasAnyRawDue;
      el.dueError.textContent = hasAnyRawDue ? 'बकाया की राशि या वजन शून्य (0) से अधिक होना चाहिए।' : '';
      el.messageEmptyState.hidden = false;
      el.messageText.hidden = true;
      el.messageText.textContent = '';
      el.copyMessageBtn.disabled = true;
    }

    const phoneValid = phone.status === 'valid';
    const hasDue = dues.hasAny;

    setButtonEnabled(el.whatsappBtn, phoneValid && hasDue);
    setButtonEnabled(el.smsBtn, phoneValid && hasDue);
    setButtonEnabled(el.callBtn, phoneValid);
    setButtonEnabled(el.pdfBtn, hasDue);
    setButtonEnabled(el.saveHistoryBtn, hasDue);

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

  // =========================================================
  // ग्राहक इतिहास (सेव, खोज, फिल्टर, सारांश)
  // =========================================================
  function upsertCurrentRecord(remindedChannel) {
    const dues = getActiveDues();
    if (!dues.hasAny) return null;

    const nowIso = new Date().toISOString();
    let existing = state.activeRecordId
      ? historyRecords.find((r) => r.id === state.activeRecordId)
      : null;

    if (!existing) {
      // नया रिकॉर्ड बनाते समय संदर्भ संख्या पक्की करें (sequence बढ़ाएं)
      const isExistingRef = historyRecords.some((r) => r.refNo === state.refNo);
      if (!state.refNo || isExistingRef) {
        state.refNo = generateRefNo(state.dueDate, false);
      } else {
        // peek की गई संदर्भ संख्या को क्रम में लॉक करें
        const match = state.refNo.match(/^BR-(\d{8})-(\d+)$/);
        if (match) {
          const seqMap = readJson(STORAGE_KEYS.refSeq, {});
          const prev = Number(seqMap[match[1]]) || 0;
          const cur = Number(match[2]);
          if (cur > prev) {
            seqMap[match[1]] = cur;
            writeJson(STORAGE_KEYS.refSeq, seqMap);
          }
        }
      }
      state.activeRecordId = createRecordId();
      existing = {
        id: state.activeRecordId,
        refNo: state.refNo,
        status: 'pending',
        createdAt: nowIso,
        remindedAt: '',
        transactions: [{
          id: `tx-${Date.now()}`,
          type: 'add',
          gold: roundWeight(dues.gold),
          silver: roundWeight(dues.silver),
          cash: roundCash(dues.cash),
          date: state.dueDate || getTodayLocalISO(),
          note: 'शुरुआती बकाया',
          balanceAfter: {
            gold: roundWeight(dues.gold),
            silver: roundWeight(dues.silver),
            cash: roundCash(dues.cash)
          },
          createdAt: nowIso
        }]
      };
      historyRecords.unshift(existing);
    }

    existing.refNo = state.refNo;
    existing.shopName = state.shopName.trim();
    existing.customerName = state.customerName.trim();
    existing.customerAddress = state.customerAddress.trim();
    existing.mobileNumber = state.mobileNumber.trim();
    existing.dueType = state.dueType;
    existing.goldWeight = state.goldWeight;
    existing.silverWeight = state.silverWeight;
    existing.cashAmount = state.cashAmount;
    existing.dueDate = state.dueDate || getTodayLocalISO();
    existing.updatedAt = nowIso;
    if (remindedChannel) {
      existing.remindedAt = nowIso;
      existing.lastChannel = remindedChannel;
    }

    // यदि नाम खाली नहीं है तो हाल ही में अपडेट हुआ रिकॉर्ड सबसे ऊपर रखें
    historyRecords.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    saveDraft();
    saveHistoryLocal();
    updatePendingBadges();
    renderReminderTab();
    renderHistory();
    return existing;
  }

  function updatePendingBadges() {
    const pendingCount = historyRecords.filter((r) => r.status !== 'paid').length;
    [el.desktopPendingBadge, el.mobilePendingBadge].forEach((badge) => {
      if (!badge) return;
      badge.textContent = String(pendingCount);
      badge.hidden = pendingCount === 0;
    });
  }

  function renderHistory() {
    updatePendingBadges();

    // सारांश
    let pendingCount = 0;
    let totalCash = 0;
    let totalGold = 0;
    let totalSilver = 0;

    historyRecords.forEach((rec) => {
      if (rec.status === 'paid') return;
      pendingCount += 1;
      const d = getActiveDues(rec);
      totalCash += d.cash;
      totalGold += d.gold;
      totalSilver += d.silver;
    });

    el.summaryPendingCount.textContent = String(pendingCount);
    el.summaryPendingCash.textContent = `₹ ${formatCash(totalCash)}`;
    el.summaryPendingGold.textContent = `${formatWeight(totalGold)} ग्राम`;
    el.summaryPendingSilver.textContent = `${formatWeight(totalSilver)} ग्राम`;

    // फिल्टर और खोज
    const q = historySearchQuery.trim().toLowerCase();
    const filtered = historyRecords.filter((rec) => {
      if (historyFilter === 'pending' && rec.status === 'paid') return false;
      if (historyFilter === 'paid' && rec.status !== 'paid') return false;
      if (!q) return true;
      const hay = [
        rec.customerName,
        rec.mobileNumber,
        rec.customerAddress,
        rec.refNo,
        rec.shopName
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      el.historyList.innerHTML = '';
      el.historyEmptyState.hidden = false;
      if (historyRecords.length === 0) {
        el.historyEmptyText.textContent = 'अभी कोई ग्राहक सेव नहीं है। ऊपर "+ नया ग्राहक" दबाएं या रिमाइंडर भेजते ही यहाँ अपने आप जुड़ जाएगा।';
      } else {
        el.historyEmptyText.textContent = 'इस खोज या फिल्टर के लिए कोई ग्राहक नहीं मिला।';
      }
      return;
    }

    el.historyEmptyState.hidden = true;
    el.historyList.innerHTML = filtered.map((rec) => {
      const dues = getRecordBalance(rec);
      const isPaid = rec.status === 'paid' || !hasAnyBalance(dues);
      const title = rec.customerName ? escapeHtml(rec.customerName) : 'बिना नाम का ग्राहक';
      const phone = normalizePhone(rec.mobileNumber);
      const mobileText = phone.status === 'valid' ? phone.display : (rec.mobileNumber || '');
      const txCount = Array.isArray(rec.transactions) ? rec.transactions.length : 0;

      const metaParts = [];
      metaParts.push(`दिनांक: ${escapeHtml(formatDateDDMMYYYY(rec.dueDate))}`);
      if (mobileText) metaParts.push(`मोबाइल: ${escapeHtml(mobileText)}`);
      if (rec.customerAddress) metaParts.push(`पता: ${escapeHtml(rec.customerAddress)}`);
      if (rec.remindedAt) metaParts.push(`अंतिम रिमाइंडर: ${escapeHtml(formatDateDDMMYYYY(rec.remindedAt.slice(0, 10)))}`);
      if (txCount > 0) metaParts.push(`लेनदेन: ${txCount}`);

      const isConfirmingDelete = confirmDeleteId === rec.id;

      return `
        <article class="history-item ${isPaid ? 'is-paid' : ''}" data-id="${escapeHtml(rec.id)}">
          <div class="history-item-top">
            <div>
              <h3 class="history-customer-name">${title}</h3>
              <span class="history-ref-line">${escapeHtml(rec.refNo || 'संदर्भ उपलब्ध नहीं')}</span>
            </div>
            <span class="status-badge ${isPaid ? 'status-paid' : 'status-pending'}">
              ${isPaid ? 'जमा हो गया' : 'बाकी'}
            </span>
          </div>

          <div class="history-due-pills">${buildDuePillsHtml(dues.gold, dues.silver, dues.cash, 'पूरा जमा हो गया')}</div>

          <div class="history-meta">${metaParts.map((p) => `<span>${p}</span>`).join('')}</div>

          <div class="history-actions">
            <button type="button" class="h-btn h-btn-primary" data-action="manage-balance" data-id="${escapeHtml(rec.id)}">जोड़ें / जमा / अपडेट</button>
            <button type="button" class="h-btn h-btn-success" data-action="load" data-id="${escapeHtml(rec.id)}">रिमाइंडर खोलें</button>
            <button type="button" class="h-btn" data-action="edit-customer" data-id="${escapeHtml(rec.id)}">एडिट करें</button>
            ${isConfirmingDelete
              ? `<button type="button" class="h-btn h-btn-danger" data-action="confirm-delete" data-id="${escapeHtml(rec.id)}">हाँ, हटाएं</button>
                 <button type="button" class="h-btn" data-action="cancel-delete" data-id="${escapeHtml(rec.id)}">रद्द</button>`
              : `<button type="button" class="h-btn h-btn-danger" data-action="ask-delete" data-id="${escapeHtml(rec.id)}">हटाएं</button>`
            }
          </div>
        </article>
      `;
    }).join('');
  }

  function loadRecordIntoForm(recordId) {
    const rec = historyRecords.find((r) => r.id === recordId);
    if (!rec) return;
    state = {
      activeRecordId: rec.id,
      refNo: rec.refNo || generateRefNo(rec.dueDate, false),
      shopName: rec.shopName || shopProfile.name || '',
      customerName: rec.customerName || '',
      customerAddress: rec.customerAddress || '',
      mobileNumber: rec.mobileNumber || '',
      dueType: ['gold', 'silver', 'cash', 'mixed'].includes(rec.dueType) ? rec.dueType : 'gold',
      goldWeight: rec.goldWeight || '',
      silverWeight: rec.silverWeight || '',
      cashAmount: rec.cashAmount || '',
      dueDate: rec.dueDate || getTodayLocalISO()
    };
    syncInputsFromState();
    saveDraft();
    renderReminderTab();
    switchTab('reminder');
    showToast('ग्राहक का रिकॉर्ड फॉर्म में खुल गया है।');
  }

  function syncDraftIfActiveCustomer(rec) {
    if (!rec || state.activeRecordId !== rec.id) return;
    state.customerName = rec.customerName || '';
    state.customerAddress = rec.customerAddress || '';
    state.mobileNumber = rec.mobileNumber || '';
    state.dueType = rec.dueType || 'gold';
    state.goldWeight = rec.goldWeight || '';
    state.silverWeight = rec.silverWeight || '';
    state.cashAmount = rec.cashAmount || '';
    state.dueDate = rec.dueDate || getTodayLocalISO();
    syncInputsFromState();
    saveDraft();
    renderReminderTab();
  }

  // =========================================================
  // ग्राहक जोड़ें / एडिट करें मोडल
  // =========================================================
  function openCustomerEditModal(recordId) {
    editingCustomerId = recordId || null;
    const rec = editingCustomerId ? historyRecords.find((r) => r.id === editingCustomerId) : null;
    el.customerEditError.hidden = true;
    el.customerEditError.textContent = '';

    if (rec) {
      el.customerEditModalTitle.textContent = 'ग्राहक की जानकारी बदलें';
      el.customerEditModalSub.textContent = `संदर्भ क्र.: ${rec.refNo || '—'}`;
      el.saveCustomerEditBtn.textContent = 'बदलाव सेव करें';
      el.editCustomerName.value = rec.customerName || '';
      el.editCustomerMobile.value = rec.mobileNumber || '';
      el.editCustomerAddress.value = rec.customerAddress || '';
      el.initialBalanceBox.hidden = true;
    } else {
      el.customerEditModalTitle.textContent = 'नया ग्राहक जोड़ें';
      el.customerEditModalSub.textContent = 'ग्राहक का विवरण और चाहें तो शुरुआती बकाया भरें।';
      el.saveCustomerEditBtn.textContent = 'ग्राहक सेव करें';
      el.editCustomerName.value = '';
      el.editCustomerMobile.value = '';
      el.editCustomerAddress.value = '';
      el.initGoldInput.value = '';
      el.initSilverInput.value = '';
      el.initCashInput.value = '';
      el.initialBalanceBox.hidden = false;
    }

    el.customerEditModal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => el.editCustomerName.focus(), 50);
  }

  function closeCustomerEditModal() {
    el.customerEditModal.hidden = true;
    document.body.style.overflow = '';
    editingCustomerId = null;
  }

  function handleSaveCustomerEdit(e) {
    e.preventDefault();
    const name = el.editCustomerName.value.trim();
    const mobile = normalizeDigits(el.editCustomerMobile.value).trim();
    const address = el.editCustomerAddress.value.trim();

    if (!name && !mobile && !address) {
      el.customerEditError.textContent = 'कृपया कम से कम नाम, मोबाइल नंबर या पता दर्ज करें।';
      el.customerEditError.hidden = false;
      return;
    }

    if (mobile) {
      const check = normalizePhone(mobile);
      if (check.status === 'invalid') {
        el.customerEditError.textContent = 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।';
        el.customerEditError.hidden = false;
        return;
      }
    }

    const nowIso = new Date().toISOString();

    if (editingCustomerId) {
      const rec = historyRecords.find((r) => r.id === editingCustomerId);
      if (rec) {
        rec.customerName = name;
        rec.mobileNumber = mobile;
        rec.customerAddress = address;
        rec.updatedAt = nowIso;
        saveHistoryLocal();
        syncDraftIfActiveCustomer(rec);
        renderHistory();
        showToast('ग्राहक की जानकारी अपडेट हो गई है।');
      }
    } else {
      const gold = roundWeight(parsePositiveAmount(el.initGoldInput.value));
      const silver = roundWeight(parsePositiveAmount(el.initSilverInput.value));
      const cash = roundCash(parsePositiveAmount(el.initCashInput.value));
      const hasBal = gold > 0 || silver > 0 || cash > 0;
      const today = getTodayLocalISO();
      const refNo = generateRefNo(today, false);

      const newRec = {
        id: createRecordId(),
        refNo,
        shopName: shopProfile.name || state.shopName.trim() || '',
        customerName: name,
        customerAddress: address,
        mobileNumber: mobile,
        dueType: deriveDueType(gold, silver, cash, 'cash'),
        goldWeight: amountToInputStr(gold, 3),
        silverWeight: amountToInputStr(silver, 3),
        cashAmount: amountToInputStr(cash, 2),
        dueDate: today,
        status: hasBal ? 'pending' : 'paid',
        createdAt: nowIso,
        updatedAt: nowIso,
        remindedAt: '',
        transactions: hasBal ? [{
          id: `tx-${Date.now()}`,
          type: 'add',
          gold,
          silver,
          cash,
          date: today,
          note: 'शुरुआती बकाया',
          balanceAfter: { gold, silver, cash },
          createdAt: nowIso
        }] : []
      };
      historyRecords.unshift(newRec);
      saveHistoryLocal();
      renderHistory();
      showToast('नया ग्राहक सूची में जोड़ दिया गया है।');
    }

    closeCustomerEditModal();
  }

  // =========================================================
  // बकाया जोड़ें / जमा / अपडेट और लेनदेन इतिहास मोडल
  // =========================================================
  function openBalanceModal(recordId) {
    const rec = historyRecords.find((r) => r.id === recordId);
    if (!rec) return;
    balanceCustomerId = recordId;
    balanceMode = 'add';

    el.balanceModalTitle.textContent = rec.customerName || 'बिना नाम का ग्राहक';
    const phone = normalizePhone(rec.mobileNumber);
    const subParts = [rec.refNo || ''];
    if (phone.status === 'valid') subParts.push(phone.display);
    else if (rec.mobileNumber) subParts.push(rec.mobileNumber);
    el.balanceCustomerInfo.textContent = subParts.filter(Boolean).join(' • ') || 'बकाया प्रबंधन';

    el.balDateInput.value = getTodayLocalISO();
    el.balNoteInput.value = '';
    el.balanceError.hidden = true;
    el.balanceError.textContent = '';

    renderBalanceModalState();
    el.balanceModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBalanceModal() {
    el.balanceModal.hidden = true;
    document.body.style.overflow = '';
    balanceCustomerId = null;
  }

  function setBalanceMode(mode) {
    balanceMode = mode;
    el.balanceError.hidden = true;
    renderBalanceModalState();
  }

  function computeProjectedBalance(cur, goldIn, silverIn, cashIn) {
    if (balanceMode === 'add') {
      return {
        gold: roundWeight(cur.gold + goldIn),
        silver: roundWeight(cur.silver + silverIn),
        cash: roundCash(cur.cash + cashIn)
      };
    }
    if (balanceMode === 'deposit') {
      return {
        gold: roundWeight(cur.gold - goldIn),
        silver: roundWeight(cur.silver - silverIn),
        cash: roundCash(cur.cash - cashIn)
      };
    }
    return {
      gold: roundWeight(goldIn),
      silver: roundWeight(silverIn),
      cash: roundCash(cashIn)
    };
  }

  function updateBalancePreview() {
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;
    const cur = getRecordBalance(rec);
    const goldIn = parsePositiveAmount(el.balGoldInput.value);
    const silverIn = parsePositiveAmount(el.balSilverInput.value);
    const cashIn = parsePositiveAmount(el.balCashInput.value);
    const next = computeProjectedBalance(cur, goldIn, silverIn, cashIn);

    if (balanceMode === 'deposit' && (next.gold < 0 || next.silver < 0 || next.cash < 0)) {
      el.balancePreviewPills.innerHTML = '<span class="due-mini-pill" style="background:#FDEEEC;color:#A33128;">जमा राशि मौजूदा बकाया से अधिक है!</span>';
      return;
    }
    el.balancePreviewPills.innerHTML = buildDuePillsHtml(next.gold, next.silver, next.cash, 'पूरा जमा हो जाएगा (₹ 0)');
  }

  function renderBalanceModalState() {
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;
    const cur = getRecordBalance(rec);

    el.balanceCurrentPills.innerHTML = buildDuePillsHtml(cur.gold, cur.silver, cur.cash, 'कोई बकाया नहीं (₹ 0)');

    el.balModeBtns.forEach((btn) => {
      const active = btn.dataset.mode === balanceMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    el.balanceSubmitBtn.classList.remove('mode-add', 'mode-deposit');
    if (balanceMode === 'add') {
      el.balanceModeHint.textContent = 'मौजूदा बकाया में नया बकाया जोड़ें।';
      el.fillFullDueBtn.hidden = true;
      el.balGoldInput.value = '';
      el.balSilverInput.value = '';
      el.balCashInput.value = '';
      el.balanceSubmitBtn.textContent = 'बकाया जोड़ें';
      el.balanceSubmitBtn.classList.add('mode-add');
    } else if (balanceMode === 'deposit') {
      el.balanceModeHint.textContent = 'प्राप्त हुआ सोना, चांदी या नकद जमा दर्ज करें।';
      el.fillFullDueBtn.hidden = !hasAnyBalance(cur);
      el.balGoldInput.value = '';
      el.balSilverInput.value = '';
      el.balCashInput.value = '';
      el.balanceSubmitBtn.textContent = 'जमा दर्ज करें';
      el.balanceSubmitBtn.classList.add('mode-deposit');
    } else {
      el.balanceModeHint.textContent = 'नया कुल बकाया सीधे बदलकर सेव करें।';
      el.fillFullDueBtn.hidden = true;
      el.balGoldInput.value = amountToInputStr(cur.gold, 3);
      el.balSilverInput.value = amountToInputStr(cur.silver, 3);
      el.balCashInput.value = amountToInputStr(cur.cash, 2);
      el.balanceSubmitBtn.textContent = 'बकाया अपडेट करें';
    }

    updateBalancePreview();
    renderLedger(rec);
  }

  function renderLedger(rec) {
    const txs = Array.isArray(rec.transactions) ? rec.transactions : [];
    if (txs.length === 0) {
      el.ledgerList.innerHTML = '';
      el.ledgerEmpty.hidden = false;
      return;
    }
    el.ledgerEmpty.hidden = true;
    el.ledgerList.innerHTML = txs.map((tx) => {
      const typeLabel = tx.type === 'deposit' ? 'जमा' : (tx.type === 'update' ? 'अपडेट' : 'जोड़ा गया');
      const typeClass = tx.type === 'deposit' ? 'tx-deposit' : (tx.type === 'update' ? 'tx-update' : 'tx-add');
      const parts = [];
      if (tx.gold > 0) parts.push(`${formatWeight(tx.gold)} ग्राम सोना`);
      if (tx.silver > 0) parts.push(`${formatWeight(tx.silver)} ग्राम चांदी`);
      if (tx.cash > 0) parts.push(`₹ ${formatCash(tx.cash)} नकद`);
      const amountLine = parts.length ? parts.join(' • ') : '₹ 0 (सब जमा)';

      const afterParts = [];
      if (tx.balanceAfter) {
        if (tx.balanceAfter.gold > 0) afterParts.push(`${formatWeight(tx.balanceAfter.gold)} ग्राम सोना`);
        if (tx.balanceAfter.silver > 0) afterParts.push(`${formatWeight(tx.balanceAfter.silver)} ग्राम चांदी`);
        if (tx.balanceAfter.cash > 0) afterParts.push(`₹ ${formatCash(tx.balanceAfter.cash)}`);
      }

      return `
        <div class="ledger-row">
          <div class="ledger-row-top">
            <span class="tx-badge ${typeClass}">${typeLabel}</span>
            <span class="ledger-date">${escapeHtml(formatDateDDMMYYYY(tx.date))}</span>
          </div>
          <div class="ledger-amounts">${escapeHtml(amountLine)}</div>
          ${tx.note ? `<div class="ledger-note">टिप्पणी: ${escapeHtml(tx.note)}</div>` : ''}
          <div class="ledger-after">बाद में बाकी: ${afterParts.length ? escapeHtml(afterParts.join(' • ')) : '₹ 0 (जमा हो गया)'}</div>
        </div>
      `;
    }).join('');
  }

  function handleBalanceSubmit(e) {
    e.preventDefault();
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;

    const cur = getRecordBalance(rec);
    const goldIn = roundWeight(parsePositiveAmount(el.balGoldInput.value));
    const silverIn = roundWeight(parsePositiveAmount(el.balSilverInput.value));
    const cashIn = roundCash(parsePositiveAmount(el.balCashInput.value));
    const txDate = el.balDateInput.value || getTodayLocalISO();
    const note = el.balNoteInput.value.trim();

    if ((balanceMode === 'add' || balanceMode === 'deposit') && goldIn === 0 && silverIn === 0 && cashIn === 0) {
      el.balanceError.textContent = balanceMode === 'add'
        ? 'जोड़ने के लिए कम से कम एक राशि या वजन दर्ज करें।'
        : 'जमा करने के लिए कम से कम एक राशि या वजन दर्ज करें।';
      el.balanceError.hidden = false;
      return;
    }

    const next = computeProjectedBalance(cur, goldIn, silverIn, cashIn);
    if (balanceMode === 'deposit' && (next.gold < 0 || next.silver < 0 || next.cash < 0)) {
      el.balanceError.textContent = 'जमा राशि मौजूदा बकाया से अधिक नहीं हो सकती।';
      el.balanceError.hidden = false;
      return;
    }

    const nowIso = new Date().toISOString();
    rec.goldWeight = amountToInputStr(next.gold, 3);
    rec.silverWeight = amountToInputStr(next.silver, 3);
    rec.cashAmount = amountToInputStr(next.cash, 2);
    rec.dueType = deriveDueType(next.gold, next.silver, next.cash, rec.dueType);
    rec.dueDate = txDate;
    rec.status = hasAnyBalance(next) ? 'pending' : 'paid';
    rec.updatedAt = nowIso;

    if (!Array.isArray(rec.transactions)) rec.transactions = [];
    rec.transactions.unshift({
      id: `tx-${Date.now()}`,
      type: balanceMode,
      gold: balanceMode === 'update' ? next.gold : goldIn,
      silver: balanceMode === 'update' ? next.silver : silverIn,
      cash: balanceMode === 'update' ? next.cash : cashIn,
      date: txDate,
      note,
      balanceAfter: { gold: next.gold, silver: next.silver, cash: next.cash },
      createdAt: nowIso
    });

    historyRecords.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    saveHistoryLocal();
    syncDraftIfActiveCustomer(rec);
    renderHistory();

    el.balNoteInput.value = '';
    el.balanceError.hidden = true;
    renderBalanceModalState();

    if (balanceMode === 'add') {
      showToast('नया बकाया जोड़ दिया गया है।');
    } else if (balanceMode === 'deposit') {
      showToast(hasAnyBalance(next) ? 'जमा राशि दर्ज हो गई है।' : 'पूरा बकाया जमा हो गया!');
    } else {
      showToast('बकाया अपडेट हो गया है।');
    }
  }

  // =========================================================
  // 4–6 अंकों का PIN सुरक्षा लॉक (Salted SHA-256)
  // =========================================================
  function generateSaltHex() {
    const arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function hashPin(pin, salt) {
    const text = `${salt}:${pin}:bakaya-reminder-pin-v1`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(text);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    }
    // गैर-HTTPS लोकल परीक्षण के लिए सरल फॉलबैक हैश
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
  }

  function renderPinSettingsUI() {
    const enabled = Boolean(pinRecord && pinRecord.hash && pinRecord.salt);
    el.pinStatusBadge.textContent = enabled ? 'चालू' : 'बंद';
    el.pinStatusBadge.classList.toggle('is-active', enabled);
    el.currentPinGroup.hidden = !enabled;
    el.lockAppBtn.hidden = !enabled;
    el.removePinBtn.hidden = !enabled;
    el.lockNowHeaderBtn.hidden = !enabled;
  }

  function lockApp() {
    if (!pinRecord) return;
    isUnlocked = false;
    el.unlockPinInput.value = '';
    el.unlockPinError.hidden = true;
    el.pinLockOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => el.unlockPinInput.focus(), 60);
  }

  function unlockApp() {
    isUnlocked = true;
    el.pinLockOverlay.hidden = true;
    document.body.style.overflow = '';
  }

  // =========================================================
  // ऑनलाइन क्लाउड सिंक (Supabase एडाप्टर)
  // =========================================================
  function getCloudPayload() {
    return {
      shopProfile,
      records: historyRecords,
      pinHash: pinRecord ? `${pinRecord.salt}:${pinRecord.hash}` : null
    };
  }

  function renderCloudStatusUI() {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    const configured = window.BakayaCloudSync.isConfigured(cfg);
    const online = navigator.onLine;

    el.cloudUrlInput.value = cfg.url || '';
    el.cloudShopCodeInput.value = cfg.shopCode || '';
    el.cloudKeyInput.value = cfg.anonKey || '';

    el.pushCloudBtn.disabled = !configured;
    el.pullCloudBtn.disabled = !configured;
    el.disconnectCloudBtn.hidden = !configured;

    el.headerSyncPill.classList.remove('is-online', 'is-offline');

    if (!online) {
      el.headerSyncPill.classList.add('is-offline');
      el.headerSyncText.textContent = 'ऑफ़लाइन मोड';
    } else if (configured) {
      el.headerSyncPill.classList.add('is-online');
      el.headerSyncText.textContent = 'ऑनलाइन सिंक चालू';
    } else {
      el.headerSyncText.textContent = 'लोकल सेव';
    }

    if (configured) {
      el.cloudStatusBadge.textContent = online ? 'कनेक्टेड' : 'ऑफ़लाइन';
      el.cloudStatusBadge.classList.toggle('is-active', online);
      el.cloudInfoBanner.classList.add('is-connected');
      el.cloudInfoBanner.textContent = online
        ? `Supabase से जुड़ा है (दुकान कोड: ${cfg.shopCode})। बदलाव होने पर डेटा ऑनलाइन भी सिंक होता है।`
        : 'अभी इंटरनेट बंद है। डेटा डिवाइस में सुरक्षित सेव है — इंटरनेट आते ही सिंक कर सकते हैं।';
      el.footerPrivacyNote.textContent = 'बकाया रिमाइंडर • आपका डेटा लोकल और आपके जोड़े गए ऑनलाइन Supabase प्रोजेक्ट में सुरक्षित है।';
      el.cloudSyncMeta.textContent = cfg.lastSyncAt
        ? `अंतिम ऑनलाइन सिंक: ${formatTimeShort(cfg.lastSyncAt)}`
        : 'अभी तक पहला ऑनलाइन सिंक नहीं हुआ है।';
    } else {
      el.cloudStatusBadge.textContent = 'लोकल मोड';
      el.cloudStatusBadge.classList.remove('is-active');
      el.cloudInfoBanner.classList.remove('is-connected');
      el.cloudInfoBanner.innerHTML = 'अभी ऑनलाइन सिंक कनेक्ट नहीं है — आपका सारा डेटा केवल इसी डिवाइस में सुरक्षित सेव हो रहा है। सेटअप के चरण <strong>CLOUD_SETUP.md</strong> में दिए गए हैं।';
      el.footerPrivacyNote.textContent = 'बकाया रिमाइंडर • बिना ऑनलाइन सिंक जोड़े आपकी जानकारी केवल इसी डिवाइस में सुरक्षित रहती है।';
      el.cloudSyncMeta.textContent = '';
    }
  }

  function scheduleCloudPush() {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg) || !navigator.onLine) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      pushToCloud(true);
    }, 1500);
  }

  async function pushToCloud(silent) {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg)) {
      if (!silent) showToast('पहले Supabase URL, Key और दुकान कोड जोड़ें।');
      return;
    }
    try {
      el.cloudSyncMeta.textContent = 'ऑनलाइन अपलोड हो रहा है...';
      const res = await window.BakayaCloudSync.push(cfg, getCloudPayload());
      if (res.ok) {
        renderCloudStatusUI();
        if (!silent) showToast('डेटा ऑनलाइन सफलतापूर्वक सिंक हो गया।');
      } else if (!silent) {
        showToast(res.message || 'सिंक नहीं हो सका।');
      }
    } catch (_err) {
      el.cloudSyncMeta.textContent = 'ऑनलाइन सिंक में समस्या आई — कृपया URL, Key और टेबल जांचें।';
      if (!silent) showToast('ऑनलाइन सिंक असफल रहा। Supabase सेटअप जांचें।');
    }
  }

  async function pullFromCloud() {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg)) {
      showToast('पहले Supabase प्रोजेक्ट जोड़ें।');
      return;
    }
    try {
      el.cloudSyncMeta.textContent = 'ऑनलाइन डेटा लाया जा रहा है...';
      const res = await window.BakayaCloudSync.pull(cfg);
      if (!res.ok) {
        showToast(res.reason === 'offline' ? 'इंटरनेट बंद है।' : 'डेटा नहीं लाया जा सका।');
        return;
      }
      if (res.empty) {
        showToast('ऑनलाइन अभी इस दुकान कोड का कोई डेटा नहीं मिला।');
        renderCloudStatusUI();
        return;
      }
      if (res.shopProfile && typeof res.shopProfile === 'object') {
        shopProfile = {
          name: typeof res.shopProfile.name === 'string' ? res.shopProfile.name : shopProfile.name,
          phone: typeof res.shopProfile.phone === 'string' ? res.shopProfile.phone : shopProfile.phone,
          address: typeof res.shopProfile.address === 'string' ? res.shopProfile.address : shopProfile.address
        };
        writeJson(STORAGE_KEYS.shopProfile, shopProfile);
        if (!state.shopName && shopProfile.name) {
          state.shopName = shopProfile.name;
          el.shopName.value = state.shopName;
          saveDraft();
        }
        syncShopProfileInputs();
      }
      if (Array.isArray(res.records)) {
        mergeRecords(res.records);
        writeJson(STORAGE_KEYS.history, historyRecords);
        renderHistory();
      }
      const updatedCfg = Object.assign({}, cfg, { lastSyncAt: new Date().toISOString() });
      window.BakayaCloudSync.saveConfig(updatedCfg);
      renderCloudStatusUI();
      showToast('ऑनलाइन डेटा सफलतापूर्वक मिल गया।');
    } catch (_err) {
      el.cloudSyncMeta.textContent = 'डेटा लाने में समस्या आई — कृपया URL, Key और नीति जांचें।';
      showToast('ऑनलाइन डेटा लाने में समस्या आई।');
    }
  }

  function mergeRecords(incoming) {
    const byId = new Map();
    historyRecords.forEach((r) => {
      if (r && r.id) byId.set(r.id, r);
    });
    incoming.forEach((r) => {
      if (!r || !r.id) return;
      const existing = byId.get(r.id);
      if (!existing || String(r.updatedAt || '') >= String(existing.updatedAt || '')) {
        byId.set(r.id, r);
      }
    });
    historyRecords = Array.from(byId.values())
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  }

  // =========================================================
  // मुख्य बटन क्रियाएं (WhatsApp, SMS, Call, Copy)
  // =========================================================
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

  function handleWhatsApp() {
    const phone = normalizePhone(state.mobileNumber);
    const message = buildReminderMessage();
    if (phone.status !== 'valid' || !message) return;
    upsertCurrentRecord('whatsapp');
    const url = `https://wa.me/${phone.waNumber}?text=${encodeURIComponent(message)}`;
    triggerLink(url, true);
    showToast('WhatsApp खोला जा रहा है और रिकॉर्ड सेव हुआ।');
  }

  function handleSMS() {
    const phone = normalizePhone(state.mobileNumber);
    const message = buildReminderMessage();
    if (phone.status !== 'valid' || !message) return;
    upsertCurrentRecord('sms');
    const separator = isIOSDevice() ? '&' : '?';
    const url = `sms:${phone.smsNumber}${separator}body=${encodeURIComponent(message)}`;
    triggerLink(url, false);
    showToast('SMS ऐप खोला जा रहा है और रिकॉर्ड सेव हुआ।');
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
      setTimeout(() => { el.copyBtnText.textContent = 'कॉपी करें'; }, 1800);
    } catch (_err) {
      showToast('मैसेज कॉपी नहीं हो सका। कृपया हाथ से चुनकर कॉपी करें।');
    }
  }

  // =========================================================
  // हिंदी PDF निर्माण (दुकान का मोबाइल, पता और संदर्भ क्र. सहित)
  // =========================================================
  async function ensureHindiFontsLoaded() {
    if (!document.fonts || !document.fonts.load) return;
    try {
      const sample = 'बकाया रिमाइंडर श्री गणेश ज्वैलर्स दिनांक संदर्भ ग्राम सोना चांदी नकद ₹ 0123456789';
      await Promise.allSettled([
        document.fonts.load(`400 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`500 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`600 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`700 28px 'Noto Sans Devanagari'`, sample)
      ]);
      await document.fonts.ready;
    } catch (_err) {}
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
    const W = 1654;
    const H = 2339;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'top';

    ctx.fillStyle = '#FFFEFA';
    ctx.fillRect(0, 0, W, H);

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
    const shop = state.shopName.trim() || shopProfile.name.trim();
    const shopPhoneRaw = shopProfile.phone.trim();
    const shopPhoneNorm = normalizePhone(shopPhoneRaw);
    const shopPhoneDisplay = shopPhoneNorm.status === 'valid' ? shopPhoneNorm.display : shopPhoneRaw;
    const shopAddr = shopProfile.address.trim();

    const customer = state.customerName.trim();
    const address = state.customerAddress.trim();
    const phone = normalizePhone(state.mobileNumber);
    const mobileDisplay = phone.status === 'valid' ? phone.display : state.mobileNumber.trim();
    const formattedDate = formatDateDDMMYYYY(state.dueDate);
    const refNo = state.refNo || generateRefNo(state.dueDate, true);
    const dues = getActiveDues();

    // 1. ऊपरी डार्क ब्राउन हेडर (दुकान नाम, उपशीर्षक, दुकान मोबाइल व पता)
    const headerX = 78;
    const headerY = 78;
    const headerW = W - 156;

    ctx.font = `700 66px ${FONT_FAMILY}`;
    const mainTitle = shop || 'बकाया रिमाइंडर';
    const titleLines = wrapCanvasText(ctx, mainTitle, headerW - 180);
    const titleLineH = 84;

    ctx.font = `500 28px ${FONT_FAMILY}`;
    const shopMetaTextParts = [];
    if (shopAddr) shopMetaTextParts.push(shopAddr);
    if (shopPhoneDisplay) shopMetaTextParts.push(`मो.: ${shopPhoneDisplay}`);
    const shopMetaLine = shopMetaTextParts.join('  •  ');
    const shopMetaLines = shopMetaLine ? wrapCanvasText(ctx, shopMetaLine, headerW - 160) : [];

    const headerH = Math.max(
      300,
      176 + titleLines.length * titleLineH + (shopMetaLines.length ? shopMetaLines.length * 40 + 22 : 0)
    );

    const headerGrad = ctx.createLinearGradient(headerX, headerY, headerX + headerW, headerY + headerH);
    headerGrad.addColorStop(0, '#4A302A');
    headerGrad.addColorStop(1, '#2B1810');
    ctx.fillStyle = headerGrad;
    drawRoundedRect(ctx, headerX, headerY, headerW, headerH, 16);
    ctx.fill();

    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(headerX, headerY + headerH - 12, headerW, 12);

    // डायमंड प्रतीक
    const cx = W / 2;
    const cy = headerY + 60;
    ctx.fillStyle = 'rgba(243, 216, 139, 0.2)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 28);
    ctx.lineTo(cx + 14, cy - 2);
    ctx.lineTo(cx, cy + 30);
    ctx.lineTo(cx - 14, cy - 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#F3D88B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 28);
    ctx.lineTo(cx + 28, cy - 2);
    ctx.lineTo(cx, cy + 30);
    ctx.lineTo(cx - 28, cy - 2);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - 28, cy - 2);
    ctx.lineTo(cx + 28, cy - 2);
    ctx.stroke();

    ctx.fillStyle = '#FCEAB6';
    ctx.textAlign = 'center';
    ctx.font = `700 66px ${FONT_FAMILY}`;
    let curY = headerY + 112;
    titleLines.forEach((line) => {
      ctx.fillText(line, cx, curY);
      curY += titleLineH;
    });

    ctx.fillStyle = '#F2E4C8';
    ctx.font = `600 32px ${FONT_FAMILY}`;
    ctx.fillText(shop ? 'बकाया भुगतान रिमाइंडर' : 'भुगतान सूचना पत्र', cx, curY + 2);
    curY += 48;

    if (shopMetaLines.length) {
      ctx.fillStyle = '#E4D7C5';
      ctx.font = `500 27px ${FONT_FAMILY}`;
      shopMetaLines.forEach((line) => {
        ctx.fillText(line, cx, curY);
        curY += 40;
      });
    }

    // 2. संदर्भ संख्या व दिनांक पट्टी
    curY = headerY + headerH + 42;
    ctx.fillStyle = '#FBF3DF';
    ctx.strokeStyle = '#E5D09B';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, curY, contentW, 88, 14);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#5D4037';
    ctx.font = `700 31px ${FONT_FAMILY}`;
    ctx.fillText(`संदर्भ क्र.: ${refNo}`, marginX + 34, curY + 26);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#2C1810';
    ctx.font = `700 33px ${FONT_FAMILY}`;
    ctx.fillText(`दिनांक: ${formattedDate}`, marginX + contentW - 34, curY + 25);

    curY += 132;

    // 3. ग्राहक की जानकारी कार्ड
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
        boxInnerH += r.lines.length * 48 + (idx < preparedRows.length - 1 ? 24 : 0);
      });
      boxInnerH += 32;

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E6D6AE';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, marginX, curY, contentW, boxInnerH, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#C99A2E';
      ctx.fillRect(marginX, curY + 14, 12, boxInnerH - 28);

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
        rowY += 24;
      });

      curY += boxInnerH + 46;
    }

    // 4. बकाया तालिका
    ctx.textAlign = 'left';
    ctx.fillStyle = '#3E2723';
    ctx.font = `700 38px ${FONT_FAMILY}`;
    ctx.fillText('आपका बकाया:', marginX, curY);
    curY += 62;

    const dueRows = [];
    if (dues.gold > 0) dueRows.push({ label: 'सोना', value: `${formatWeight(dues.gold)} ग्राम`, accent: '#B48316', badgeBg: '#FDF3D2' });
    if (dues.silver > 0) dueRows.push({ label: 'चांदी', value: `${formatWeight(dues.silver)} ग्राम`, accent: '#5B6470', badgeBg: '#EEF1F4' });
    if (dues.cash > 0) dueRows.push({ label: 'नकद रुपये', value: `₹ ${formatCash(dues.cash)}`, accent: '#14633F', badgeBg: '#E7F5ED' });

    const tableHeaderH = 88;
    const rowH = 120;
    const tableH = tableHeaderH + dueRows.length * rowH;

    ctx.save();
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.clip();

    ctx.fillStyle = '#3E2723';
    ctx.fillRect(marginX, curY, contentW, tableHeaderH);

    ctx.fillStyle = '#FCEAB6';
    ctx.font = `700 32px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('बकाया का विवरण', marginX + 42, curY + 26);
    ctx.textAlign = 'right';
    ctx.fillText('मात्रा / राशि', marginX + contentW - 42, curY + 26);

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

      ctx.fillStyle = item.badgeBg;
      drawRoundedRect(ctx, marginX + 40, y + 35, 50, 50, 14);
      ctx.fill();

      ctx.fillStyle = item.accent;
      ctx.beginPath();
      ctx.arc(marginX + 65, y + 60, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#3E2723';
      ctx.font = `600 40px ${FONT_FAMILY}`;
      ctx.fillText(item.label, marginX + 114, y + 37);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#2C1810';
      ctx.font = `700 44px ${FONT_FAMILY}`;
      ctx.fillText(item.value, marginX + contentW - 42, y + 35);
    });
    ctx.restore();

    ctx.strokeStyle = '#C99A2E';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.stroke();

    curY += tableH + 58;

    // 5. विनम्र संदेश बॉक्स
    const noteBoxH = shop ? 248 : 204;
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
    const footerLineY = H - 176;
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
    ctx.fillText(`संदर्भ: ${refNo}`, marginX + contentW, footerLineY + 28);

    return canvas;
  }

  function makeSafePdfFilename() {
    const cleanRef = (state.refNo || 'BR').replace(/[^A-Za-z0-9-]/g, '-');
    return `bakaya-reminder-${cleanRef}.pdf`;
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

    // इतिहास में सेव/अपडेट करें ताकि संदर्भ संख्या पक्की रहे
    upsertCurrentRecord('pdf');

    const originalStrong = el.pdfBtn.querySelector('strong');
    const originalTitle = originalStrong ? originalStrong.textContent : '';
    el.pdfBtn.disabled = true;
    if (originalStrong) originalStrong.textContent = 'PDF बन रही है...';

    try {
      await ensureHindiFontsLoaded();
      const canvas = buildReceiptCanvas();
      const imgData = canvas.toDataURL('image/png');

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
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
      el.pdfPreviewImage.src = imgData;

      const shareSupported = canSharePdfFile(file);
      el.sharePdfBtn.hidden = !shareSupported;
      el.modalShareHint.hidden = shareSupported;

      if (shareSupported) {
        el.pdfModalStatus.textContent = 'नीचे प्रीव्यू देखें — WhatsApp पर भेजने के लिए "WhatsApp पर शेयर करें" दबाएं या डाउनलोड करें।';
      } else {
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
      const sharePayload = { files: [currentPdf.file], title: 'बकाया रिमाइंडर' };
      const message = buildReminderMessage();
      if (message) sharePayload.text = message;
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
  // JSON बैकअप और रीस्टोर
  // =========================================================
  function handleExportBackup() {
    const payload = {
      app: 'bakaya-reminder',
      version: 2,
      exportedAt: new Date().toISOString(),
      shopProfile,
      records: historyRecords
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bakaya-backup-${getTodayLocalISO()}.json`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('बैकअप फाइल डाउनलोड हो गई है।');
  }

  function handleImportBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.records)) {
          showToast('सही बैकअप JSON फाइल चुनें।');
          return;
        }
        if (parsed.shopProfile && typeof parsed.shopProfile === 'object') {
          shopProfile = {
            name: typeof parsed.shopProfile.name === 'string' ? parsed.shopProfile.name : shopProfile.name,
            phone: typeof parsed.shopProfile.phone === 'string' ? parsed.shopProfile.phone : shopProfile.phone,
            address: typeof parsed.shopProfile.address === 'string' ? parsed.shopProfile.address : shopProfile.address
          };
          saveShopProfileLocal(true);
        }
        mergeRecords(parsed.records);
        saveHistoryLocal();
        renderHistory();
        renderReminderTab();
        showToast(`${parsed.records.length} रिकॉर्ड बैकअप से जोड़े/अपडेट किए गए।`);
      } catch (_err) {
        showToast('बैकअप फाइल पढ़ी नहीं जा सकी।');
      } finally {
        el.importBackupInput.value = '';
      }
    };
    reader.readAsText(file);
  }

  // =========================================================
  // इवेंट लिसनर्स
  // =========================================================
  function bindEvents() {
    // टैब्स
    el.tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // मुख्य फॉर्म
    el.shopName.addEventListener('input', (e) => {
      state.shopName = e.target.value;
      saveDraft();
      renderReminderTab();
    });
    el.customerName.addEventListener('input', (e) => {
      state.customerName = e.target.value;
      saveDraft();
      renderReminderTab();
    });
    el.customerAddress.addEventListener('input', (e) => {
      state.customerAddress = e.target.value;
      saveDraft();
      renderReminderTab();
    });
    el.mobileNumber.addEventListener('input', (e) => {
      const normalized = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (normalized !== e.target.value) e.target.value = normalized;
      state.mobileNumber = normalized;
      saveDraft();
      renderReminderTab();
    });
    el.dueDate.addEventListener('input', (e) => {
      state.dueDate = e.target.value || getTodayLocalISO();
      if (!state.activeRecordId) {
        state.refNo = generateRefNo(state.dueDate, true);
      }
      saveDraft();
      renderReminderTab();
    });
    el.setTodayBtn.addEventListener('click', () => {
      state.dueDate = getTodayLocalISO();
      el.dueDate.value = state.dueDate;
      if (!state.activeRecordId) {
        state.refNo = generateRefNo(state.dueDate, true);
      }
      saveDraft();
      renderReminderTab();
    });
    el.dueTypeRadios.forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (e.target.checked) {
          state.dueType = e.target.value;
          saveDraft();
          renderReminderTab();
        }
      });
    });
    el.goldWeight.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 3);
      if (cleaned !== e.target.value) e.target.value = cleaned;
      state.goldWeight = cleaned;
      saveDraft();
      renderReminderTab();
    });
    el.silverWeight.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 3);
      if (cleaned !== e.target.value) e.target.value = cleaned;
      state.silverWeight = cleaned;
      saveDraft();
      renderReminderTab();
    });
    el.cashAmount.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 2);
      if (cleaned !== e.target.value) e.target.value = cleaned;
      state.cashAmount = cleaned;
      saveDraft();
      renderReminderTab();
    });

    // चार मुख्य बटन + कॉपी + इतिहास में सेव
    el.whatsappBtn.addEventListener('click', handleWhatsApp);
    el.smsBtn.addEventListener('click', handleSMS);
    el.callBtn.addEventListener('click', handleCall);
    el.pdfBtn.addEventListener('click', handleGeneratePdf);
    el.copyMessageBtn.addEventListener('click', handleCopyMessage);
    el.saveHistoryBtn.addEventListener('click', () => {
      const saved = upsertCurrentRecord(null);
      if (saved) showToast(`ग्राहक इतिहास में सेव हुआ (${saved.refNo})।`);
    });

    // रीसेट
    el.openResetConfirm.addEventListener('click', () => {
      el.resetConfirmBar.hidden = !el.resetConfirmBar.hidden;
    });
    el.cancelReset.addEventListener('click', () => {
      el.resetConfirmBar.hidden = true;
    });
    el.confirmClearCustomer.addEventListener('click', () => {
      const keptShop = state.shopName || shopProfile.name || '';
      state = createDefaultState();
      state.shopName = keptShop;
      syncInputsFromState();
      saveDraft();
      renderReminderTab();
      el.resetConfirmBar.hidden = true;
      showToast('नया ग्राहक फॉर्म तैयार है। दुकान का नाम सुरक्षित है।');
    });
    el.confirmClearAll.addEventListener('click', () => {
      state = createDefaultState();
      state.shopName = '';
      syncInputsFromState();
      saveDraft();
      renderReminderTab();
      el.resetConfirmBar.hidden = true;
      showToast('सारी जानकारी साफ कर दी गई है।');
    });

    // ग्राहक सूची, जोड़ें/एडिट, बकाया अपडेट/जमा
    el.openAddCustomerBtn.addEventListener('click', () => openCustomerEditModal(null));
    el.closeCustomerEditModal.addEventListener('click', closeCustomerEditModal);
    el.cancelCustomerEditBtn.addEventListener('click', closeCustomerEditModal);
    el.customerEditModal.addEventListener('click', (e) => {
      if (e.target === el.customerEditModal) closeCustomerEditModal();
    });
    el.editCustomerMobile.addEventListener('input', (e) => {
      const normalized = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (normalized !== e.target.value) e.target.value = normalized;
    });
    [el.initGoldInput, el.initSilverInput].forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const cleaned = sanitizeDecimalInput(e.target.value, 3);
        if (cleaned !== e.target.value) e.target.value = cleaned;
      });
    });
    el.initCashInput.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 2);
      if (cleaned !== e.target.value) e.target.value = cleaned;
    });
    el.customerEditForm.addEventListener('submit', handleSaveCustomerEdit);

    el.closeBalanceModal.addEventListener('click', closeBalanceModal);
    el.balanceModal.addEventListener('click', (e) => {
      if (e.target === el.balanceModal) closeBalanceModal();
    });
    el.balModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setBalanceMode(btn.dataset.mode));
    });
    el.fillFullDueBtn.addEventListener('click', () => {
      const rec = historyRecords.find((r) => r.id === balanceCustomerId);
      if (!rec) return;
      const cur = getRecordBalance(rec);
      el.balGoldInput.value = amountToInputStr(cur.gold, 3);
      el.balSilverInput.value = amountToInputStr(cur.silver, 3);
      el.balCashInput.value = amountToInputStr(cur.cash, 2);
      updateBalancePreview();
    });
    [el.balGoldInput, el.balSilverInput].forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const cleaned = sanitizeDecimalInput(e.target.value, 3);
        if (cleaned !== e.target.value) e.target.value = cleaned;
        updateBalancePreview();
      });
    });
    el.balCashInput.addEventListener('input', (e) => {
      const cleaned = sanitizeDecimalInput(e.target.value, 2);
      if (cleaned !== e.target.value) e.target.value = cleaned;
      updateBalancePreview();
    });
    el.balanceForm.addEventListener('submit', handleBalanceSubmit);

    // इतिहास खोज, फिल्टर और कार्ड एक्शन
    el.historySearch.addEventListener('input', (e) => {
      historySearchQuery = e.target.value;
      renderHistory();
    });
    el.filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        historyFilter = pill.dataset.filter;
        el.filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderHistory();
      });
    });
    el.historyList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      const rec = historyRecords.find((r) => r.id === id);
      if (!rec) return;

      if (action === 'manage-balance') {
        openBalanceModal(id);
      } else if (action === 'edit-customer') {
        openCustomerEditModal(id);
      } else if (action === 'load') {
        loadRecordIntoForm(id);
      } else if (action === 'ask-delete') {
        confirmDeleteId = id;
        renderHistory();
      } else if (action === 'cancel-delete') {
        confirmDeleteId = null;
        renderHistory();
      } else if (action === 'confirm-delete') {
        historyRecords = historyRecords.filter((r) => r.id !== id);
        if (state.activeRecordId === id) {
          state.activeRecordId = null;
          state.refNo = generateRefNo(state.dueDate, true);
          saveDraft();
          renderReminderTab();
        }
        confirmDeleteId = null;
        saveHistoryLocal();
        renderHistory();
        showToast('ग्राहक हटा दिया गया।');
      }
    });

    // दुकान प्रोफाइल देखें / एडिट / सेव
    el.profileShopPhone.addEventListener('input', (e) => {
      const normalized = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (normalized !== e.target.value) e.target.value = normalized;
    });
    const openShopEdit = () => {
      isEditingShopProfile = true;
      syncShopProfileInputs();
      setTimeout(() => el.profileShopName.focus(), 50);
    };
    el.editShopProfileBtn.addEventListener('click', openShopEdit);
    el.editShopProfileBigBtn.addEventListener('click', openShopEdit);
    el.cancelShopEditBtn.addEventListener('click', () => {
      isEditingShopProfile = false;
      syncShopProfileInputs();
    });
    el.saveShopProfileBtn.addEventListener('click', () => {
      shopProfile = {
        name: el.profileShopName.value.trim(),
        phone: el.profileShopPhone.value.trim(),
        address: el.profileShopAddress.value.trim()
      };
      isEditingShopProfile = false;
      saveShopProfileLocal(true);
      renderReminderTab();
      showToast('दुकान की जानकारी अपडेट हो गई — अब हर PDF में दिखेगी।');
    });

    // PIN लॉक सेटअप
    el.savePinBtn.addEventListener('click', async () => {
      const cur = normalizeDigits(el.currentPinInput.value).trim();
      const np = normalizeDigits(el.newPinInput.value).trim();
      const cp = normalizeDigits(el.confirmPinInput.value).trim();
      el.pinFeedback.classList.remove('is-error', 'is-valid');

      if (pinRecord) {
        const curHash = await hashPin(cur, pinRecord.salt);
        if (curHash !== pinRecord.hash) {
          el.pinFeedback.textContent = 'मौजूदा PIN गलत है।';
          el.pinFeedback.classList.add('is-error');
          return;
        }
      }
      if (!/^\d{4,6}$/.test(np)) {
        el.pinFeedback.textContent = 'कृपया 4 से 6 अंकों का केवल नंबर वाला PIN दर्ज करें।';
        el.pinFeedback.classList.add('is-error');
        return;
      }
      if (np !== cp) {
        el.pinFeedback.textContent = 'दोनों बार एक जैसा PIN दर्ज करें।';
        el.pinFeedback.classList.add('is-error');
        return;
      }
      const salt = generateSaltHex();
      const hash = await hashPin(np, salt);
      pinRecord = { salt, hash };
      writeJson(STORAGE_KEYS.pin, pinRecord);
      el.currentPinInput.value = '';
      el.newPinInput.value = '';
      el.confirmPinInput.value = '';
      el.pinFeedback.textContent = 'सुरक्षा PIN सफलतापूर्वक चालू हो गया है।';
      el.pinFeedback.classList.add('is-valid');
      renderPinSettingsUI();
      scheduleCloudPush();
      showToast('सुरक्षा PIN सेव हो गया।');
    });

    el.removePinBtn.addEventListener('click', async () => {
      if (!pinRecord) return;
      const cur = normalizeDigits(el.currentPinInput.value).trim();
      el.pinFeedback.classList.remove('is-error', 'is-valid');
      const curHash = await hashPin(cur, pinRecord.salt);
      if (curHash !== pinRecord.hash) {
        el.pinFeedback.textContent = 'PIN हटाने के लिए मौजूदा PIN सही दर्ज करें।';
        el.pinFeedback.classList.add('is-error');
        return;
      }
      pinRecord = null;
      try { window.localStorage.removeItem(STORAGE_KEYS.pin); } catch (_err) {}
      el.currentPinInput.value = '';
      el.pinFeedback.textContent = 'सुरक्षा PIN हटा दिया गया है।';
      el.pinFeedback.classList.add('is-valid');
      renderPinSettingsUI();
      scheduleCloudPush();
      showToast('PIN लॉक हटा दिया गया।');
    });

    el.lockAppBtn.addEventListener('click', lockApp);
    el.lockNowHeaderBtn.addEventListener('click', lockApp);

    el.unlockPinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!pinRecord) return unlockApp();
      const entered = normalizeDigits(el.unlockPinInput.value).trim();
      const hash = await hashPin(entered, pinRecord.salt);
      if (hash === pinRecord.hash) {
        unlockApp();
      } else {
        el.unlockPinError.textContent = 'गलत PIN — कृपया फिर से कोशिश करें।';
        el.unlockPinError.hidden = false;
        el.unlockPinInput.value = '';
        el.unlockPinInput.focus();
      }
    });

    // ऑनलाइन क्लाउड सिंक
    el.connectCloudBtn.addEventListener('click', async () => {
      if (!window.BakayaCloudSync) return;
      const url = el.cloudUrlInput.value.trim().replace(/\/+$/, '');
      const anonKey = el.cloudKeyInput.value.trim();
      const shopCode = el.cloudShopCodeInput.value.trim();

      if (!/^https:\/\/[a-z0-9.-]+/i.test(url) || anonKey.length <= 10 || shopCode.length < 2) {
        showToast('कृपया सही Supabase URL, Anon Key और दुकान कोड दर्ज करें।');
        return;
      }
      const cfg = { provider: 'supabase', url, anonKey, shopCode, lastSyncAt: '' };
      window.BakayaCloudSync.saveConfig(cfg);
      renderCloudStatusUI();
      await pushToCloud(false);
    });

    el.pushCloudBtn.addEventListener('click', () => pushToCloud(false));
    el.pullCloudBtn.addEventListener('click', pullFromCloud);
    el.disconnectCloudBtn.addEventListener('click', () => {
      if (!window.BakayaCloudSync) return;
      window.BakayaCloudSync.clearConfig();
      renderCloudStatusUI();
      showToast('ऑनलाइन कनेक्शन हटाया गया। लोकल डेटा सुरक्षित है।');
    });

    // ऑनलाइन / ऑफ़लाइन स्थिति
    window.addEventListener('online', () => {
      renderCloudStatusUI();
      scheduleCloudPush();
    });
    window.addEventListener('offline', renderCloudStatusUI);

    // JSON बैकअप और रीस्टोर
    el.exportBackupBtn.addEventListener('click', handleExportBackup);
    el.importBackupInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImportBackup(e.target.files[0]);
      }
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
      if (e.target === el.pdfModal) closePdfModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el.pdfModal.hidden) closePdfModal();
      else if (!el.customerEditModal.hidden) closeCustomerEditModal();
      else if (!el.balanceModal.hidden) closeBalanceModal();
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost') {
      return;
    }
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // शुरुआत
  loadAllLocalData();
  syncInputsFromState();
  syncShopProfileInputs();
  bindEvents();
  renderReminderTab();
  renderHistory();
  renderPinSettingsUI();
  renderCloudStatusUI();
  registerServiceWorker();

  if (pinRecord) {
    lockApp();
  }
})();
