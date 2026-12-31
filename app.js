(() => {
  'use strict';

  const STORAGE_KEYS = {
    draft: 'bakaya_reminder_state_v1',
    shopProfile: 'bakaya_reminder_shop_profile_v1',
    history: 'bakaya_reminder_history_v1',
    refSeq: 'bakaya_reminder_ref_seq_v1',
    pin: 'bakaya_reminder_pin_v1',
    activity: 'bakaya_reminder_activity_v1',
    snapshots: 'bakaya_reminder_auto_backups_v1',
    lastBackup: 'bakaya_reminder_last_backup_v1',
    deletedIds: 'bakaya_reminder_deleted_ids_v1',
    syncNoticeDismissed: 'bakaya_reminder_sync_notice_off_v1',
    syncManualOff: 'bakaya_reminder_sync_manual_off_v1',
    securityPrefs: 'bakaya_reminder_security_prefs_v1',
    installDismissed: 'bakaya_reminder_install_off_v1'
  };

  const DEVANAGARI_DIGITS = '०१२३४५६७८९';
  const TONE_CLOSING = {
    polite: 'कृपया जल्द से जल्द भुगतान करें।',
    normal: 'कृपया सुविधानुसार शीघ्र भुगतान करें।',
    overdue: 'आपका बकाया बहुत दिन से बाकी है कृपया जितना जल्दी हो सके भुगतान करे ।',
    final: 'यह अंतिम स्मरण है, कृपया जल्द भुगतान सुनिश्चित करें।'
  };

  const el = {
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

    // संदेश प्रीव्यू व बटन
    tonePills: Array.from(document.querySelectorAll('.tone-pill')),
    copyMessageBtn: document.getElementById('copyMessageBtn'),
    copyBtnText: document.getElementById('copyBtnText'),
    messageEmptyState: document.getElementById('messageEmptyState'),
    messageText: document.getElementById('messageText'),
    actionsStatusNote: document.getElementById('actionsStatusNote'),
    whatsappBtn: document.getElementById('whatsappBtn'),
    smsBtn: document.getElementById('smsBtn'),
    callBtn: document.getElementById('callBtn'),
    pdfBtn: document.getElementById('pdfBtn'),

    // ग्राहक सूची
    openAddCustomerBtn: document.getElementById('openAddCustomerBtn'),
    summaryPendingCount: document.getElementById('summaryPendingCount'),
    summaryPendingCash: document.getElementById('summaryPendingCash'),
    summaryPendingGold: document.getElementById('summaryPendingGold'),
    summaryPendingSilver: document.getElementById('summaryPendingSilver'),
    historySearch: document.getElementById('historySearch'),
    filterPills: Array.from(document.querySelectorAll('.filter-pill')),
    historyList: document.getElementById('historyList'),
    historyEmptyState: document.getElementById('historyEmptyState'),
    historyEmptyText: document.getElementById('historyEmptyText'),

    // आज का हिसाब व महीने की रिपोर्ट
    todayReportDateLabel: document.getElementById('todayReportDateLabel'),
    todayPayersBadge: document.getElementById('todayPayersBadge'),
    todayCashIn: document.getElementById('todayCashIn'),
    todayGoldIn: document.getElementById('todayGoldIn'),
    todaySilverIn: document.getElementById('todaySilverIn'),
    todayNewCash: document.getElementById('todayNewCash'),
    todayNewMetalLine: document.getElementById('todayNewMetalLine'),
    todayTxList: document.getElementById('todayTxList'),
    todayTxEmpty: document.getElementById('todayTxEmpty'),
    reportMonthInput: document.getElementById('reportMonthInput'),
    monthAddedPills: document.getElementById('monthAddedPills'),
    monthDepositedPills: document.getElementById('monthDepositedPills'),
    monthNetPendingPills: document.getElementById('monthNetPendingPills'),
    monthNetAdvancePills: document.getElementById('monthNetAdvancePills'),
    monthTxCountHint: document.getElementById('monthTxCountHint'),

    // दुकान प्रोफाइल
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

    // ग्राहक जोड़ें / एडिट करें मोडल + डुप्लीकेट चेतावनी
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
    duplicateCustomerAlert: document.getElementById('duplicateCustomerAlert'),
    duplicateAlertText: document.getElementById('duplicateAlertText'),
    openExistingDuplicateBtn: document.getElementById('openExistingDuplicateBtn'),
    proceedDuplicateSaveBtn: document.getElementById('proceedDuplicateSaveBtn'),
    customerEditError: document.getElementById('customerEditError'),
    saveCustomerEditBtn: document.getElementById('saveCustomerEditBtn'),
    cancelCustomerEditBtn: document.getElementById('cancelCustomerEditBtn'),

    // खाता बही / बकाया जोड़ें / जमा / एडवांस मोडल
    balanceModal: document.getElementById('balanceModal'),
    balanceModalTitle: document.getElementById('balanceModalTitle'),
    balanceCustomerInfo: document.getElementById('balanceCustomerInfo'),
    closeBalanceModal: document.getElementById('closeBalanceModal'),
    balanceStatusBadge: document.getElementById('balanceStatusBadge'),
    balanceCurrentPills: document.getElementById('balanceCurrentPills'),
    downloadLedgerPdfBtn: document.getElementById('downloadLedgerPdfBtn'),
    undoLastTxBtn: document.getElementById('undoLastTxBtn'),
    balModeBtns: Array.from(document.querySelectorAll('.bal-mode-btn')),
    balanceForm: document.getElementById('balanceForm'),
    balanceModeHint: document.getElementById('balanceModeHint'),
    fillFullDueBtn: document.getElementById('fillFullDueBtn'),
    balGoldInput: document.getElementById('balGoldInput'),
    balSilverInput: document.getElementById('balSilverInput'),
    balCashInput: document.getElementById('balCashInput'),
    balRateInput: document.getElementById('balRateInput'),
    balDateInput: document.getElementById('balDateInput'),
    balNoteInput: document.getElementById('balNoteInput'),
    balancePreviewPills: document.getElementById('balancePreviewPills'),
    balanceError: document.getElementById('balanceError'),
    balanceSubmitBtn: document.getElementById('balanceSubmitBtn'),
    lastReceiptBanner: document.getElementById('lastReceiptBanner'),
    openLastReceiptBtn: document.getElementById('openLastReceiptBtn'),
    ledgerList: document.getElementById('ledgerList'),
    ledgerEmpty: document.getElementById('ledgerEmpty'),

    // PIN लॉक
    pinStatusBadge: document.getElementById('pinStatusBadge'),
    currentPinGroup: document.getElementById('currentPinGroup'),
    currentPinInput: document.getElementById('currentPinInput'),
    newPinInput: document.getElementById('newPinInput'),
    confirmPinInput: document.getElementById('confirmPinInput'),
    autoLockTimeoutSelect: document.getElementById('autoLockTimeoutSelect'),
    lockOnReturnCheck: document.getElementById('lockOnReturnCheck'),
    pinFeedback: document.getElementById('pinFeedback'),
    savePinBtn: document.getElementById('savePinBtn'),
    lockAppBtn: document.getElementById('lockAppBtn'),
    removePinBtn: document.getElementById('removePinBtn'),
    pinLockOverlay: document.getElementById('pinLockOverlay'),
    unlockPinForm: document.getElementById('unlockPinForm'),
    unlockPinInput: document.getElementById('unlockPinInput'),
    unlockPinError: document.getElementById('unlockPinError'),

    // ऑनलाइन क्लाउड सिंक
    localSyncNoticeBar: document.getElementById('localSyncNoticeBar'),
    goToSyncSetupBtn: document.getElementById('goToSyncSetupBtn'),
    dismissSyncNoticeBtn: document.getElementById('dismissSyncNoticeBtn'),
    cloudStatusBadge: document.getElementById('cloudStatusBadge'),
    cloudInfoBanner: document.getElementById('cloudInfoBanner'),
    cloudShopCodeInput: document.getElementById('cloudShopCodeInput'),
    cloudSecretInput: document.getElementById('cloudSecretInput'),
    cloudSyncMeta: document.getElementById('cloudSyncMeta'),
    connectCloudBtn: document.getElementById('connectCloudBtn'),
    pushCloudBtn: document.getElementById('pushCloudBtn'),
    pullCloudBtn: document.getElementById('pullCloudBtn'),
    disconnectCloudBtn: document.getElementById('disconnectCloudBtn'),

    // बैकअप व गतिविधि लॉग
    backupStatusBar: document.getElementById('backupStatusBar'),
    lastBackupText: document.getElementById('lastBackupText'),
    backupCountsText: document.getElementById('backupCountsText'),
    exportBackupBtn: document.getElementById('exportBackupBtn'),
    shareBackupBtn: document.getElementById('shareBackupBtn'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    exportTxCsvBtn: document.getElementById('exportTxCsvBtn'),
    importBackupInput: document.getElementById('importBackupInput'),
    restorePreviewBox: document.getElementById('restorePreviewBox'),
    restorePreviewText: document.getElementById('restorePreviewText'),
    confirmRestoreMergeBtn: document.getElementById('confirmRestoreMergeBtn'),
    confirmRestoreReplaceBtn: document.getElementById('confirmRestoreReplaceBtn'),
    cancelRestoreBtn: document.getElementById('cancelRestoreBtn'),
    autoSnapshotsList: document.getElementById('autoSnapshotsList'),
    activityLogList: document.getElementById('activityLogList'),
    activityLogEmpty: document.getElementById('activityLogEmpty'),

    // होम स्क्रीन इंस्टॉल (iPhone / Android)
    installBanner: document.getElementById('installBanner'),
    bannerInstallBtn: document.getElementById('bannerInstallBtn'),
    dismissInstallBannerBtn: document.getElementById('dismissInstallBannerBtn'),
    installStatusBadge: document.getElementById('installStatusBadge'),
    openInstallGuideBtn: document.getElementById('openInstallGuideBtn'),
    showIosStepsBtn: document.getElementById('showIosStepsBtn'),
    iosInstallModal: document.getElementById('iosInstallModal'),
    closeIosInstallModal: document.getElementById('closeIosInstallModal'),
    doneIosInstallBtn: document.getElementById('doneIosInstallBtn'),

    // PDF मोडल व टोस्ट
    pdfModal: document.getElementById('pdfModal'),
    pdfModalTitle: document.getElementById('pdfModalTitle'),
    pdfModalStatus: document.getElementById('pdfModalStatus'),
    pdfPreviewImage: document.getElementById('pdfPreviewImage'),
    closePdfModal: document.getElementById('closePdfModal'),
    sharePdfBtn: document.getElementById('sharePdfBtn'),
    downloadPdfBtn: document.getElementById('downloadPdfBtn'),
    modalShareHint: document.getElementById('modalShareHint'),
    toast: document.getElementById('toast')
  };

  let serverSyncReady = null; // null = checking, true = Redis ready, false = not configured
  let shopProfile = { name: '', phone: '', address: '', updatedAt: '' };
  let deletedIdsMap = {};
  let isEditingShopProfile = false;
  let editingCustomerId = null;
  let pendingDuplicateId = null;
  let allowDuplicateSave = false;
  let balanceCustomerId = null;
  let balanceMode = 'add';
  let lastDepositTxId = null;
  let reminderTone = 'polite';
  let historyRecords = [];
  let activityLogs = [];
  let pendingRestorePayload = null;
  let historyFilter = 'all';
  let historySearchQuery = '';
  let confirmDeleteId = null;
  let pinRecord = null;
  let securityPrefs = { autoLockMinutes: 2, lockOnReturn: true };
  let idleTimer = null;
  let hiddenAtMs = 0;
  let deferredInstallPrompt = null;
  let state = createDefaultState();
  let currentPdf = null;
  let toastTimer = null;
  let saveFlashTimer = null;
  let cloudSyncTimer = null;

  // =========================================================
  // सामान्य व गणितीय हेल्पर्स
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
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function formatDateDDMMYYYY(isoDate) {
    const raw = (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) ? isoDate : getTodayLocalISO();
    const [y, m, d] = raw.split('-');
    return `${d}/${m}/${y}`;
  }

  function formatTimeShort(isoTs) {
    if (!isoTs) return '';
    try {
      const d = new Date(isoTs);
      if (Number.isNaN(d.getTime())) return '';
      const ds = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      const ts = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      return `${ds}, ${ts}`;
    } catch (_err) {
      return '';
    }
  }

  function roundWeight(n) {
    return Math.round((Number(n) || 0) * 1000) / 1000;
  }

  function roundCash(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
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

  function parseSignedAmount(raw) {
    const cleaned = normalizeDigits(raw).replace(/,/g, '').trim();
    if (!cleaned) return 0;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : 0;
  }

  function parsePositiveAmount(raw) {
    const n = parseSignedAmount(raw);
    return n > 0 ? n : 0;
  }

  function amountToInputStr(num, maxDecimals) {
    const val = maxDecimals === 2 ? roundCash(num) : roundWeight(num);
    if (!val) return '';
    if (Number.isInteger(val)) return String(val);
    return val.toFixed(maxDecimals).replace(/\.?0+$/, '');
  }

  function formatWeight(num) {
    const rounded = roundWeight(Math.abs(num));
    if (Number.isInteger(rounded)) return rounded.toLocaleString('en-IN');
    const fixed = rounded.toFixed(3).replace(/\.?0+$/, '');
    const parts = fixed.split('.');
    return parts[1] ? `${Number(parts[0]).toLocaleString('en-IN')}.${parts[1]}` : Number(parts[0]).toLocaleString('en-IN');
  }

  function formatCash(num) {
    const rounded = roundCash(Math.abs(num));
    if (Number.isInteger(rounded)) return rounded.toLocaleString('en-IN');
    return rounded.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function normalizePhone(rawPhone) {
    const input = normalizeDigits(rawPhone).trim();
    if (!input) return { status: 'empty', waNumber: '', telNumber: '', smsNumber: '', display: '', core10: '' };
    const hasPlus = input.startsWith('+');
    let digits = input.replace(/\D/g, '');
    if (!digits) return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '', core10: '' };
    if (hasPlus && !digits.startsWith('91')) {
      if (digits.length >= 8 && digits.length <= 15) {
        return { status: 'valid', waNumber: digits, telNumber: `+${digits}`, smsNumber: `+${digits}`, display: `+${digits}`, core10: digits };
      }
      return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '', core10: '' };
    }
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (/^[6-9]\d{9}$/.test(digits)) {
      return {
        status: 'valid',
        waNumber: `91${digits}`,
        telNumber: `+91${digits}`,
        smsNumber: `+91${digits}`,
        display: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
        core10: digits
      };
    }
    return { status: 'invalid', waNumber: '', telNumber: '', smsNumber: '', display: '', core10: '' };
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
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2900);
  }

  function createRecordId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return `rec-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  }

  function generateRefNo(dateIso, peekOnly, prefix) {
    const pfx = prefix || 'BR';
    const compact = (dateIso && /^\d{4}-\d{2}-\d{2}$/.test(dateIso))
      ? dateIso.replace(/-/g, '')
      : getTodayLocalISO().replace(/-/g, '');
    const seqMap = readJson(STORAGE_KEYS.refSeq, {});
    const key = `${pfx}-${compact}`;
    const nextNum = (Number(seqMap[key] || seqMap[compact]) || 0) + 1;
    if (!peekOnly) {
      seqMap[key] = nextNum;
      writeJson(STORAGE_KEYS.refSeq, seqMap);
    }
    return `${pfx}-${compact}-${String(nextNum).padStart(2, '0')}`;
  }

  // =========================================================
  // साइंड बैलेंस (Positive = बाकी, Negative = एडवांस जमा)
  // =========================================================
  function getRecordSignedBalance(rec) {
    const gold = roundWeight(parseSignedAmount(rec.goldWeight));
    const silver = roundWeight(parseSignedAmount(rec.silverWeight));
    const cash = roundCash(parseSignedAmount(rec.cashAmount));
    return { gold, silver, cash };
  }

  function getCustomerStatusInfo(rec) {
    const bal = getRecordSignedBalance(rec);
    const hasDue = bal.gold > 0 || bal.silver > 0 || bal.cash > 0;
    const hasAdv = bal.gold < 0 || bal.silver < 0 || bal.cash < 0;
    const hasDepositTx = Array.isArray(rec.transactions) && rec.transactions.some((t) => t.type === 'deposit' && !t.reversed);

    if (hasDue && hasDepositTx) return { code: 'partial', label: 'आंशिक बाकी', cls: 'status-pending' };
    if (hasDue) return { code: 'pending', label: 'बाकी', cls: 'status-pending' };
    if (hasAdv) return { code: 'advance', label: 'एडवांस जमा', cls: 'status-advance' };
    return { code: 'paid', label: 'जमा हो गया', cls: 'status-paid' };
  }

  function buildSignedBalancePillsHtml(bal, emptyLabel) {
    const pills = [];
    if (bal.gold > 0) pills.push(`<span class="due-mini-pill due-mini-gold">${escapeHtml(formatWeight(bal.gold))} ग्राम सोना</span>`);
    else if (bal.gold < 0) pills.push(`<span class="due-mini-pill due-mini-advance">${escapeHtml(formatWeight(bal.gold))} ग्राम सोना एडवांस</span>`);

    if (bal.silver > 0) pills.push(`<span class="due-mini-pill due-mini-silver">${escapeHtml(formatWeight(bal.silver))} ग्राम चांदी</span>`);
    else if (bal.silver < 0) pills.push(`<span class="due-mini-pill due-mini-advance">${escapeHtml(formatWeight(bal.silver))} ग्राम चांदी एडवांस</span>`);

    if (bal.cash > 0) pills.push(`<span class="due-mini-pill due-mini-cash">₹ ${escapeHtml(formatCash(bal.cash))} नकद</span>`);
    else if (bal.cash < 0) pills.push(`<span class="due-mini-pill due-mini-advance">₹ ${escapeHtml(formatCash(bal.cash))} एडवांस</span>`);

    if (!pills.length) return `<span class="due-mini-pill due-mini-cash">${escapeHtml(emptyLabel || '₹ 0 (पूरा जमा)')}</span>`;
    return pills.join('');
  }

  function formatBalancePlainText(bal) {
    const parts = [];
    if (bal.gold > 0) parts.push(`${formatWeight(bal.gold)} ग्राम सोना बाकी`);
    else if (bal.gold < 0) parts.push(`${formatWeight(bal.gold)} ग्राम सोना एडवांस`);
    if (bal.silver > 0) parts.push(`${formatWeight(bal.silver)} ग्राम चांदी बाकी`);
    else if (bal.silver < 0) parts.push(`${formatWeight(bal.silver)} ग्राम चांदी एडवांस`);
    if (bal.cash > 0) parts.push(`₹ ${formatCash(bal.cash)} नकद बाकी`);
    else if (bal.cash < 0) parts.push(`₹ ${formatCash(bal.cash)} एडवांस`);
    return parts.length ? parts.join(' • ') : '₹ 0 (पूरा जमा हो गया)';
  }

  function deriveDueType(gold, silver, cash, fallback) {
    const cnt = (gold !== 0 ? 1 : 0) + (silver !== 0 ? 1 : 0) + (cash !== 0 ? 1 : 0);
    if (cnt > 1) return 'mixed';
    if (gold !== 0) return 'gold';
    if (silver !== 0) return 'silver';
    if (cash !== 0) return 'cash';
    return fallback || 'cash';
  }

  function getActiveFormDues() {
    const t = state.dueType;
    const gold = (t === 'gold' || t === 'mixed') ? parsePositiveAmount(state.goldWeight) : 0;
    const silver = (t === 'silver' || t === 'mixed') ? parsePositiveAmount(state.silverWeight) : 0;
    const cash = (t === 'cash' || t === 'mixed') ? parsePositiveAmount(state.cashAmount) : 0;
    return { gold, silver, cash, hasAny: gold > 0 || silver > 0 || cash > 0 };
  }

  function buildReminderMessage() {
    const dues = getActiveFormDues();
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
    const dateLine = reminderTone === 'overdue'
      ? `दिनांक: ${formatDateDDMMYYYY(state.dueDate)} से`
      : `दिनांक: ${formatDateDDMMYYYY(state.dueDate)}`;
    lines.push(dateLine);
    lines.push(TONE_CLOSING[reminderTone] || TONE_CLOSING.polite);
    lines.push('धन्यवाद!');
    return lines.join('\n');
  }

  function getShopInfoForPdf() {
    const name = state.shopName.trim() || shopProfile.name.trim();
    const pn = normalizePhone(shopProfile.phone);
    return {
      name,
      phoneDisplay: pn.status === 'valid' ? pn.display : shopProfile.phone.trim(),
      address: shopProfile.address.trim()
    };
  }

  function createDefaultState() {
    const today = getTodayLocalISO();
    return {
      activeRecordId: null,
      refNo: generateRefNo(today, true, 'BR'),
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

  // =========================================================
  // गतिविधि लॉग (Activity Log) व ऑटो दैनिक बैकअप
  // =========================================================
  function logActivity(text) {
    activityLogs.unshift({
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      text,
      at: new Date().toISOString()
    });
    if (activityLogs.length > 60) activityLogs = activityLogs.slice(0, 60);
    writeJson(STORAGE_KEYS.activity, activityLogs);
    renderActivityLog();
  }

  function renderActivityLog() {
    if (!activityLogs.length) {
      el.activityLogList.innerHTML = '';
      el.activityLogEmpty.hidden = false;
      return;
    }
    el.activityLogEmpty.hidden = true;
    el.activityLogList.innerHTML = activityLogs.slice(0, 30).map((item) => `
      <div class="activity-row">
        <span class="activity-text">${escapeHtml(item.text)}</span>
        <span class="activity-time">${escapeHtml(formatTimeShort(item.at))}</span>
      </div>
    `).join('');
  }

  function countTotalTransactions(records) {
    return (Array.isArray(records) ? records : []).reduce(
      (sum, r) => sum + (Array.isArray(r.transactions) ? r.transactions.length : 0),
      0
    );
  }

  function renderBackupStatus() {
    const txCount = countTotalTransactions(historyRecords);
    el.backupCountsText.textContent = `${historyRecords.length} ग्राहक • ${txCount} लेनदेन`;

    const lastIso = readJson(STORAGE_KEYS.lastBackup, '');
    if (!lastIso) {
      el.backupStatusBar.classList.remove('is-fresh');
      el.lastBackupText.textContent = 'अंतिम बैकअप: अभी तक डाउनलोड नहीं हुआ';
      return;
    }

    const formatted = formatTimeShort(lastIso);
    const ageDays = (Date.now() - new Date(lastIso).getTime()) / (1000 * 60 * 60 * 24);
    if (ageDays <= 3) {
      el.backupStatusBar.classList.add('is-fresh');
      el.lastBackupText.textContent = `अंतिम बैकअप: ${formatted}`;
    } else {
      el.backupStatusBar.classList.remove('is-fresh');
      el.lastBackupText.textContent = `अंतिम बैकअप: ${formatted} (नया बैकअप लें)`;
    }
  }

  function saveAutoDailySnapshot() {
    if (!historyRecords.length && !shopProfile.name) return;
    const today = getTodayLocalISO();
    const list = readJson(STORAGE_KEYS.snapshots, []);
    const snapshots = Array.isArray(list) ? list : [];
    const entry = {
      date: today,
      savedAt: new Date().toISOString(),
      count: historyRecords.length,
      txCount: countTotalTransactions(historyRecords),
      shopProfile,
      records: historyRecords,
      refSeq: readJson(STORAGE_KEYS.refSeq, {})
    };
    const idx = snapshots.findIndex((s) => s.date === today);
    if (idx >= 0) snapshots[idx] = entry;
    else snapshots.unshift(entry);
    const trimmed = snapshots.slice(0, 7);
    writeJson(STORAGE_KEYS.snapshots, trimmed);
    renderAutoSnapshots();
    renderBackupStatus();
  }

  function renderAutoSnapshots() {
    const list = readJson(STORAGE_KEYS.snapshots, []);
    const snapshots = Array.isArray(list) ? list : [];
    if (!snapshots.length) {
      el.autoSnapshotsList.innerHTML = '<p class="field-hint">ग्राहक जुड़ने पर रोजाना का ऑटो बैकअप यहाँ दिखेगा।</p>';
      return;
    }
    el.autoSnapshotsList.innerHTML = snapshots.map((s) => `
      <div class="snapshot-row">
        <span><strong>${escapeHtml(formatDateDDMMYYYY(s.date))}</strong> • ${Number(s.count) || 0} ग्राहक • ${Number(s.txCount) || countTotalTransactions(s.records)} लेनदेन</span>
        <span class="snapshot-actions">
          <button type="button" class="btn-chip" data-download-snapshot="${escapeHtml(s.date)}">डाउनलोड</button>
          <button type="button" class="btn-chip btn-chip-danger" data-restore-date="${escapeHtml(s.date)}">रीस्टोर</button>
        </span>
      </div>
    `).join('');
  }

  // =========================================================
  // डेटा लोड व सेव
  // =========================================================
  function loadAllLocalData() {
    const sp = readJson(STORAGE_KEYS.shopProfile, null);
    if (sp && typeof sp === 'object') {
      shopProfile = {
        name: typeof sp.name === 'string' ? sp.name : '',
        phone: typeof sp.phone === 'string' ? sp.phone : '',
        address: typeof sp.address === 'string' ? sp.address : '',
        updatedAt: typeof sp.updatedAt === 'string' ? sp.updatedAt : ''
      };
    }

    const savedDeleted = readJson(STORAGE_KEYS.deletedIds, {});
    deletedIdsMap = (savedDeleted && typeof savedDeleted === 'object') ? savedDeleted : {};

    const savedHist = readJson(STORAGE_KEYS.history, []);
    historyRecords = Array.isArray(savedHist)
      ? savedHist.map((r) => Object.assign({}, r, {
          transactions: Array.isArray(r.transactions) ? r.transactions : []
        }))
      : [];

    const savedLogs = readJson(STORAGE_KEYS.activity, []);
    activityLogs = Array.isArray(savedLogs) ? savedLogs : [];

    const savedPin = readJson(STORAGE_KEYS.pin, null);
    pinRecord = (savedPin && savedPin.salt && savedPin.hash) ? savedPin : null;

    const savedSec = readJson(STORAGE_KEYS.securityPrefs, null);
    if (savedSec && typeof savedSec === 'object') {
      const mins = Number(savedSec.autoLockMinutes);
      securityPrefs = {
        autoLockMinutes: [0, 1, 2, 5, 10].includes(mins) ? mins : 2,
        lockOnReturn: savedSec.lockOnReturn !== false
      };
    }

    const draft = readJson(STORAGE_KEYS.draft, null);
    const validTypes = ['gold', 'silver', 'cash', 'mixed'];
    if (draft && typeof draft === 'object') {
      const dd = (typeof draft.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(draft.dueDate)) ? draft.dueDate : getTodayLocalISO();
      state = {
        activeRecordId: typeof draft.activeRecordId === 'string' ? draft.activeRecordId : null,
        refNo: typeof draft.refNo === 'string' && draft.refNo.trim() ? draft.refNo : generateRefNo(dd, true, 'BR'),
        shopName: typeof draft.shopName === 'string' ? draft.shopName : (shopProfile.name || ''),
        customerName: typeof draft.customerName === 'string' ? draft.customerName : '',
        customerAddress: typeof draft.customerAddress === 'string' ? draft.customerAddress : '',
        mobileNumber: typeof draft.mobileNumber === 'string' ? draft.mobileNumber : '',
        dueType: validTypes.includes(draft.dueType) ? draft.dueType : 'gold',
        goldWeight: typeof draft.goldWeight === 'string' ? draft.goldWeight : '',
        silverWeight: typeof draft.silverWeight === 'string' ? draft.silverWeight : '',
        cashAmount: typeof draft.cashAmount === 'string' ? draft.cashAmount : '',
        dueDate: dd
      };
      if (!shopProfile.name && state.shopName.trim()) {
        shopProfile.name = state.shopName.trim();
        writeJson(STORAGE_KEYS.shopProfile, shopProfile);
      }
    } else {
      state = createDefaultState();
    }

    el.reportMonthInput.value = getTodayLocalISO().slice(0, 7);
  }

  function saveDraft() {
    if (writeJson(STORAGE_KEYS.draft, state)) {
      el.saveIndicatorText.textContent = 'डेटा सेव हुआ';
      clearTimeout(saveFlashTimer);
      saveFlashTimer = setTimeout(() => { el.saveIndicatorText.textContent = 'डेटा सेव है'; }, 1200);
    } else {
      el.saveIndicatorText.textContent = 'अस्थायी मोड';
    }
  }

  function saveHistoryLocal() {
    writeJson(STORAGE_KEYS.history, historyRecords);
    saveAutoDailySnapshot();
    scheduleCloudPush();
  }

  function saveShopProfileLocal(syncDraftName) {
    shopProfile.updatedAt = new Date().toISOString();
    writeJson(STORAGE_KEYS.shopProfile, shopProfile);
    if (syncDraftName) {
      state.shopName = shopProfile.name;
      el.shopName.value = state.shopName;
      saveDraft();
    }
    syncShopProfileInputs();
    saveAutoDailySnapshot();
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
    el.dueTypeRadios.forEach((r) => { r.checked = r.value === state.dueType; });
  }

  function hasShopProfileData() {
    return Boolean(shopProfile.name.trim() || shopProfile.phone.trim() || shopProfile.address.trim());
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

    const pn = normalizePhone(shopProfile.phone);
    el.viewShopName.textContent = shopProfile.name.trim() || 'दर्ज नहीं है';
    el.viewShopPhone.textContent = pn.status === 'valid' ? pn.display : (shopProfile.phone.trim() || 'दर्ज नहीं है');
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
    if (tabName === 'history') renderHistory();
    else if (tabName === 'reports') renderReports();
    else if (tabName === 'settings') {
      syncShopProfileInputs();
      renderPinSettingsUI();
      renderCloudStatusUI();
      refreshServerSyncStatus();
      renderAutoSnapshots();
      renderBackupStatus();
      renderActivityLog();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================
  // रिमाइंडर टैब रेंडर
  // =========================================================
  function setButtonEnabled(btn, enabled) {
    btn.disabled = !enabled;
    btn.setAttribute('aria-disabled', enabled ? 'false' : 'true');
  }

  function renderReminderTab() {
    const t = state.dueType;
    el.goldFieldWrap.hidden = !(t === 'gold' || t === 'mixed');
    el.silverFieldWrap.hidden = !(t === 'silver' || t === 'mixed');
    el.cashFieldWrap.hidden = !(t === 'cash' || t === 'mixed');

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

    const dues = getActiveFormDues();
    const msg = buildReminderMessage();
    if (dues.hasAny) {
      el.dueError.hidden = true;
      el.messageEmptyState.hidden = true;
      el.messageText.hidden = false;
      el.messageText.textContent = msg;
      el.copyMessageBtn.disabled = false;
    } else {
      const hasRaw = Boolean(
        (t === 'gold' && state.goldWeight.trim()) ||
        (t === 'silver' && state.silverWeight.trim()) ||
        (t === 'cash' && state.cashAmount.trim()) ||
        (t === 'mixed' && (state.goldWeight.trim() || state.silverWeight.trim() || state.cashAmount.trim()))
      );
      el.dueError.hidden = !hasRaw;
      el.dueError.textContent = hasRaw ? 'बकाया की राशि या वजन शून्य (0) से अधिक होना चाहिए।' : '';
      el.messageEmptyState.hidden = false;
      el.messageText.hidden = true;
      el.messageText.textContent = '';
      el.copyMessageBtn.disabled = true;
    }

    const pv = phone.status === 'valid';
    setButtonEnabled(el.whatsappBtn, pv && dues.hasAny);
    setButtonEnabled(el.smsBtn, pv && dues.hasAny);
    setButtonEnabled(el.callBtn, pv);
    setButtonEnabled(el.pdfBtn, dues.hasAny);
    setButtonEnabled(el.saveHistoryBtn, dues.hasAny);

    el.actionsStatusNote.classList.remove('is-warning', 'is-ready');
    if (!dues.hasAny && !pv) {
      el.actionsStatusNote.textContent = 'बटन सक्रिय करने के लिए बकाया दर्ज करें। WhatsApp, SMS और कॉल के लिए मोबाइल नंबर भी जरूरी है।';
      el.actionsStatusNote.classList.add('is-warning');
    } else if (!dues.hasAny) {
      el.actionsStatusNote.textContent = 'WhatsApp, SMS और PDF के लिए कम से कम एक बकाया दर्ज करें। कॉल बटन सक्रिय है।';
      el.actionsStatusNote.classList.add('is-warning');
    } else if (!pv) {
      el.actionsStatusNote.textContent = 'PDF बटन सक्रिय है। WhatsApp, SMS और कॉल के लिए सही मोबाइल नंबर दर्ज करें।';
      el.actionsStatusNote.classList.add('is-warning');
    } else {
      el.actionsStatusNote.textContent = 'सभी चार विकल्प तैयार हैं — आप तुरंत रिमाइंडर भेज सकते हैं।';
      el.actionsStatusNote.classList.add('is-ready');
    }
  }

  // =========================================================
  // ग्राहक रिकॉर्ड सेव / सूची / खोज / पुराना बकाया ऊपर
  // =========================================================
  function findDuplicateByMobile(rawMobile, excludeId) {
    const pn = normalizePhone(rawMobile);
    if (pn.status !== 'valid') return null;
    return historyRecords.find((r) => {
      if (excludeId && r.id === excludeId) return false;
      const rn = normalizePhone(r.mobileNumber);
      return rn.status === 'valid' && rn.core10 === pn.core10;
    }) || null;
  }

  function upsertCurrentRecord(remindedChannel) {
    const dues = getActiveFormDues();
    if (!dues.hasAny) return null;
    const nowIso = new Date().toISOString();
    let rec = state.activeRecordId ? historyRecords.find((r) => r.id === state.activeRecordId) : null;
    let isNew = false;

    if (!rec) {
      isNew = true;
      const dupRef = historyRecords.some((r) => r.refNo === state.refNo);
      state.refNo = (!state.refNo || dupRef) ? generateRefNo(state.dueDate, false, 'BR') : state.refNo;
      if (!dupRef) {
        const m = state.refNo.match(/^BR-(\d{8})-(\d+)$/);
        if (m) {
          const seqMap = readJson(STORAGE_KEYS.refSeq, {});
          const k = `BR-${m[1]}`;
          if (Number(m[2]) > (Number(seqMap[k]) || 0)) {
            seqMap[k] = Number(m[2]);
            writeJson(STORAGE_KEYS.refSeq, seqMap);
          }
        }
      }
      state.activeRecordId = createRecordId();
      rec = {
        id: state.activeRecordId,
        refNo: state.refNo,
        createdAt: nowIso,
        remindedAt: '',
        transactions: [{
          id: `tx-${Date.now()}`,
          type: 'add',
          gold: roundWeight(dues.gold),
          silver: roundWeight(dues.silver),
          cash: roundCash(dues.cash),
          rateText: '',
          date: state.dueDate || getTodayLocalISO(),
          note: 'शुरुआती बकाया',
          balanceAfter: { gold: roundWeight(dues.gold), silver: roundWeight(dues.silver), cash: roundCash(dues.cash) },
          createdAt: nowIso
        }]
      };
      historyRecords.unshift(rec);
    }

    rec.refNo = state.refNo;
    rec.shopName = state.shopName.trim();
    rec.customerName = state.customerName.trim();
    rec.customerAddress = state.customerAddress.trim();
    rec.mobileNumber = state.mobileNumber.trim();
    rec.dueType = state.dueType;
    rec.goldWeight = amountToInputStr(dues.gold, 3);
    rec.silverWeight = amountToInputStr(dues.silver, 3);
    rec.cashAmount = amountToInputStr(dues.cash, 2);
    rec.dueDate = state.dueDate || getTodayLocalISO();
    rec.status = 'pending';
    rec.updatedAt = nowIso;
    if (remindedChannel) {
      rec.remindedAt = nowIso;
      rec.lastChannel = remindedChannel;
    }

    saveDraft();
    saveHistoryLocal();
    if (isNew) {
      logActivity(`नया ग्राहक/बकाया सेव: ${rec.customerName || 'बिना नाम'} (${rec.refNo})`);
    } else if (remindedChannel) {
      const chName = remindedChannel === 'whatsapp' ? 'WhatsApp' : (remindedChannel === 'sms' ? 'SMS' : 'PDF');
      logActivity(`${chName} रिमाइंडर तैयार: ${rec.customerName || 'बिना नाम'}`);
    }
    updatePendingBadges();
    renderReminderTab();
    renderHistory();
    return rec;
  }

  function updatePendingBadges() {
    const pendingCount = historyRecords.filter((r) => {
      const st = getCustomerStatusInfo(r).code;
      return st === 'pending' || st === 'partial';
    }).length;
    [el.desktopPendingBadge, el.mobilePendingBadge].forEach((b) => {
      if (!b) return;
      b.textContent = String(pendingCount);
      b.hidden = pendingCount === 0;
    });
  }

  function renderHistory() {
    updatePendingBadges();
    let pendingCount = 0;
    let totalCash = 0;
    let totalGold = 0;
    let totalSilver = 0;

    historyRecords.forEach((rec) => {
      const bal = getRecordSignedBalance(rec);
      const hasDue = bal.gold > 0 || bal.silver > 0 || bal.cash > 0;
      if (hasDue) {
        pendingCount += 1;
        if (bal.cash > 0) totalCash += bal.cash;
        if (bal.gold > 0) totalGold += bal.gold;
        if (bal.silver > 0) totalSilver += bal.silver;
      }
    });

    el.summaryPendingCount.textContent = String(pendingCount);
    el.summaryPendingCash.textContent = `₹ ${formatCash(totalCash)}`;
    el.summaryPendingGold.textContent = `${formatWeight(totalGold)} ग्राम`;
    el.summaryPendingSilver.textContent = `${formatWeight(totalSilver)} ग्राम`;

    const q = historySearchQuery.trim().toLowerCase();
    let filtered = historyRecords.filter((rec) => {
      const st = getCustomerStatusInfo(rec).code;
      if (historyFilter === 'pending' && !(st === 'pending' || st === 'partial')) return false;
      if (historyFilter === 'advance' && st !== 'advance') return false;
      if (historyFilter === 'paid' && st !== 'paid') return false;
      if (!q) return true;
      return [rec.customerName, rec.mobileNumber, rec.customerAddress, rec.refNo, rec.shopName].join(' ').toLowerCase().includes(q);
    });

    // बकाया फिल्टर में सबसे पुराना बकाया ऊपर दिखाएं
    if (historyFilter === 'pending') {
      filtered = filtered.slice().sort((a, b) => String(a.dueDate || '9999').localeCompare(String(b.dueDate || '9999')));
    } else {
      filtered = filtered.slice().sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    }

    if (!filtered.length) {
      el.historyList.innerHTML = '';
      el.historyEmptyState.hidden = false;
      el.historyEmptyText.textContent = historyRecords.length === 0
        ? 'अभी कोई ग्राहक सेव नहीं है। ऊपर "+ नया ग्राहक" दबाएं या रिमाइंडर भेजते ही यहाँ जुड़ जाएगा।'
        : 'इस खोज या फिल्टर के लिए कोई ग्राहक नहीं मिला।';
      return;
    }

    el.historyEmptyState.hidden = true;
    el.historyList.innerHTML = filtered.map((rec) => {
      const bal = getRecordSignedBalance(rec);
      const st = getCustomerStatusInfo(rec);
      const title = rec.customerName ? escapeHtml(rec.customerName) : 'बिना नाम का ग्राहक';
      const pn = normalizePhone(rec.mobileNumber);
      const mobileText = pn.status === 'valid' ? pn.display : (rec.mobileNumber || '');
      const txCount = Array.isArray(rec.transactions) ? rec.transactions.length : 0;

      const meta = [`दिनांक: ${escapeHtml(formatDateDDMMYYYY(rec.dueDate))}`];
      if (mobileText) meta.push(`मोबाइल: ${escapeHtml(mobileText)}`);
      if (rec.customerAddress) meta.push(`पता: ${escapeHtml(rec.customerAddress)}`);
      if (rec.remindedAt) meta.push(`अंतिम रिमाइंडर: ${escapeHtml(formatDateDDMMYYYY(rec.remindedAt.slice(0, 10)))}`);
      if (txCount > 0) meta.push(`लेनदेन: ${txCount}`);

      const isDel = confirmDeleteId === rec.id;

      return `
        <article class="history-item ${st.code === 'paid' ? 'is-paid' : ''}" data-id="${escapeHtml(rec.id)}">
          <div class="history-item-top">
            <div>
              <button type="button" class="customer-name-btn" data-action="manage-balance" data-id="${escapeHtml(rec.id)}">${title}</button>
              <span class="history-ref-line" style="display:block;">${escapeHtml(rec.refNo || '—')}</span>
            </div>
            <span class="status-badge ${st.cls}">${st.label}</span>
          </div>

          <div class="history-due-pills">${buildSignedBalancePillsHtml(bal, 'पूरा जमा हो गया')}</div>
          <div class="history-meta">${meta.map((m) => `<span>${m}</span>`).join('')}</div>

          <div class="history-actions">
            <button type="button" class="h-btn h-btn-primary" data-action="manage-balance" data-id="${escapeHtml(rec.id)}">खाता बही / जमा</button>
            <button type="button" class="h-btn h-btn-success" data-action="load" data-id="${escapeHtml(rec.id)}">रिमाइंडर खोलें</button>
            <button type="button" class="h-btn" data-action="edit-customer" data-id="${escapeHtml(rec.id)}">एडिट करें</button>
            ${isDel
              ? `<button type="button" class="h-btn h-btn-danger" data-action="confirm-delete" data-id="${escapeHtml(rec.id)}">हाँ, हटाएं</button>
                 <button type="button" class="h-btn" data-action="cancel-delete" data-id="${escapeHtml(rec.id)}">रद्द</button>`
              : `<button type="button" class="h-btn h-btn-danger" data-action="ask-delete" data-id="${escapeHtml(rec.id)}">हटाएं</button>`}
          </div>
        </article>
      `;
    }).join('');
  }

  function loadRecordIntoForm(recordId) {
    const rec = historyRecords.find((r) => r.id === recordId);
    if (!rec) return;
    const bal = getRecordSignedBalance(rec);
    const posG = bal.gold > 0 ? bal.gold : 0;
    const posS = bal.silver > 0 ? bal.silver : 0;
    const posC = bal.cash > 0 ? bal.cash : 0;
    state = {
      activeRecordId: rec.id,
      refNo: rec.refNo || generateRefNo(rec.dueDate, false, 'BR'),
      shopName: rec.shopName || shopProfile.name || '',
      customerName: rec.customerName || '',
      customerAddress: rec.customerAddress || '',
      mobileNumber: rec.mobileNumber || '',
      dueType: deriveDueType(posG, posS, posC, 'gold'),
      goldWeight: amountToInputStr(posG, 3),
      silverWeight: amountToInputStr(posS, 3),
      cashAmount: amountToInputStr(posC, 2),
      dueDate: rec.dueDate || getTodayLocalISO()
    };
    syncInputsFromState();
    saveDraft();
    renderReminderTab();
    switchTab('reminder');
    showToast('ग्राहक का रिकॉर्ड रिमाइंडर फॉर्म में खुल गया है।');
  }

  function syncDraftIfActiveCustomer(rec) {
    if (!rec || state.activeRecordId !== rec.id) return;
    const bal = getRecordSignedBalance(rec);
    const posG = bal.gold > 0 ? bal.gold : 0;
    const posS = bal.silver > 0 ? bal.silver : 0;
    const posC = bal.cash > 0 ? bal.cash : 0;
    state.customerName = rec.customerName || '';
    state.customerAddress = rec.customerAddress || '';
    state.mobileNumber = rec.mobileNumber || '';
    state.dueType = deriveDueType(posG, posS, posC, state.dueType);
    state.goldWeight = amountToInputStr(posG, 3);
    state.silverWeight = amountToInputStr(posS, 3);
    state.cashAmount = amountToInputStr(posC, 2);
    state.dueDate = rec.dueDate || getTodayLocalISO();
    syncInputsFromState();
    saveDraft();
    renderReminderTab();
  }

  // =========================================================
  // ग्राहक जोड़ें / एडिट करें मोडल (डुप्लीकेट चेतावनी सहित)
  // =========================================================
  function openCustomerEditModal(recordId) {
    editingCustomerId = recordId || null;
    pendingDuplicateId = null;
    allowDuplicateSave = false;
    el.duplicateCustomerAlert.hidden = true;
    el.customerEditError.hidden = true;

    const rec = editingCustomerId ? historyRecords.find((r) => r.id === editingCustomerId) : null;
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
    pendingDuplicateId = null;
    allowDuplicateSave = false;
  }

  function handleSaveCustomerEdit(e) {
    e.preventDefault();
    const name = el.editCustomerName.value.trim();
    const mobile = normalizeDigits(el.editCustomerMobile.value).trim();
    const address = el.editCustomerAddress.value.trim();
    el.customerEditError.hidden = true;

    if (!name && !mobile && !address) {
      el.customerEditError.textContent = 'कृपया कम से कम नाम, मोबाइल नंबर या पता दर्ज करें।';
      el.customerEditError.hidden = false;
      return;
    }
    if (mobile && normalizePhone(mobile).status === 'invalid') {
      el.customerEditError.textContent = 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।';
      el.customerEditError.hidden = false;
      return;
    }

    // डुप्लीकेट ग्राहक चेतावनी
    if (!editingCustomerId && !allowDuplicateSave && mobile) {
      const dup = findDuplicateByMobile(mobile, null);
      if (dup) {
        pendingDuplicateId = dup.id;
        el.duplicateAlertText.textContent = `इस मोबाइल नंबर से पहले से "${dup.customerName || 'बिना नाम का ग्राहक'}" (${dup.refNo}) मौजूद है — स्थिति: ${formatBalancePlainText(getRecordSignedBalance(dup))}।`;
        el.duplicateCustomerAlert.hidden = false;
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
        logActivity(`ग्राहक जानकारी बदली गई: ${name || 'बिना नाम'} (${rec.refNo})`);
        renderHistory();
        showToast('ग्राहक की जानकारी अपडेट हो गई है।');
      }
    } else {
      const gold = roundWeight(parsePositiveAmount(el.initGoldInput.value));
      const silver = roundWeight(parsePositiveAmount(el.initSilverInput.value));
      const cash = roundCash(parsePositiveAmount(el.initCashInput.value));
      const hasBal = gold > 0 || silver > 0 || cash > 0;
      const today = getTodayLocalISO();
      const refNo = generateRefNo(today, false, 'BR');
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
          rateText: '',
          date: today,
          note: 'शुरुआती बकाया',
          balanceAfter: { gold, silver, cash },
          createdAt: nowIso
        }] : []
      };
      historyRecords.unshift(newRec);
      saveHistoryLocal();
      logActivity(`नया ग्राहक जोड़ा गया: ${name || 'बिना नाम'} (${refNo})`);
      renderHistory();
      showToast('नया ग्राहक सूची में जुड़ गया।');
    }

    closeCustomerEditModal();
  }

  // =========================================================
  // खाता बही, बकाया जोड़ें / जमा / एडवांस / रिवर्स व रसीद
  // =========================================================
  function openBalanceModal(recordId) {
    const rec = historyRecords.find((r) => r.id === recordId);
    if (!rec) return;
    balanceCustomerId = recordId;
    balanceMode = 'add';
    lastDepositTxId = null;
    el.lastReceiptBanner.hidden = true;

    el.balanceModalTitle.textContent = rec.customerName || 'बिना नाम का ग्राहक';
    const pn = normalizePhone(rec.mobileNumber);
    const subParts = [rec.refNo || ''];
    if (pn.status === 'valid') subParts.push(pn.display);
    else if (rec.mobileNumber) subParts.push(rec.mobileNumber);
    el.balanceCustomerInfo.textContent = subParts.filter(Boolean).join(' • ') || 'खाता बही';

    el.balDateInput.value = getTodayLocalISO();
    el.balRateInput.value = '';
    el.balNoteInput.value = '';
    el.balanceError.hidden = true;

    renderBalanceModalState();
    el.balanceModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBalanceModal() {
    el.balanceModal.hidden = true;
    document.body.style.overflow = '';
    balanceCustomerId = null;
  }

  function computeProjectedBalance(cur, gIn, sIn, cIn) {
    if (balanceMode === 'add') {
      return {
        gold: roundWeight(cur.gold + gIn),
        silver: roundWeight(cur.silver + sIn),
        cash: roundCash(cur.cash + cIn)
      };
    }
    if (balanceMode === 'deposit') {
      // अब एडवांस भुगतान भी समर्थित है (नकारात्मक = एडवांस जमा)
      return {
        gold: roundWeight(cur.gold - gIn),
        silver: roundWeight(cur.silver - sIn),
        cash: roundCash(cur.cash - cIn)
      };
    }
    return { gold: roundWeight(gIn), silver: roundWeight(sIn), cash: roundCash(cIn) };
  }

  function updateBalancePreview() {
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;
    const cur = getRecordSignedBalance(rec);
    const gIn = parsePositiveAmount(el.balGoldInput.value);
    const sIn = parsePositiveAmount(el.balSilverInput.value);
    const cIn = parsePositiveAmount(el.balCashInput.value);
    const next = computeProjectedBalance(cur, gIn, sIn, cIn);
    el.balancePreviewPills.innerHTML = buildSignedBalancePillsHtml(next, 'पूरा जमा हो जाएगा (₹ 0)');
  }

  function renderBalanceModalState() {
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;
    const cur = getRecordSignedBalance(rec);
    const st = getCustomerStatusInfo(rec);

    el.balanceStatusBadge.textContent = st.label;
    el.balanceStatusBadge.className = `status-badge ${st.cls}`;
    el.balanceCurrentPills.innerHTML = buildSignedBalancePillsHtml(cur, '₹ 0 (पूरा जमा)');

    const lastReversible = (rec.transactions || []).find((t) => !t.reversed && t.type !== 'reverse');
    el.undoLastTxBtn.hidden = !lastReversible;

    el.balModeBtns.forEach((btn) => {
      const active = btn.dataset.mode === balanceMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    el.balanceSubmitBtn.classList.remove('mode-add', 'mode-deposit');
    if (balanceMode === 'add') {
      el.balanceModeHint.textContent = 'मौजूदा खाते में नया बकाया जोड़ें।';
      el.fillFullDueBtn.hidden = true;
      el.balGoldInput.value = '';
      el.balSilverInput.value = '';
      el.balCashInput.value = '';
      el.balanceSubmitBtn.textContent = 'बकाया जोड़ें';
      el.balanceSubmitBtn.classList.add('mode-add');
    } else if (balanceMode === 'deposit') {
      el.balanceModeHint.textContent = 'आंशिक, पूरा या एडवांस जमा दर्ज करें। (ज्यादा जमा होने पर एडवांस सेव होगा।)';
      el.fillFullDueBtn.hidden = !(cur.gold > 0 || cur.silver > 0 || cur.cash > 0);
      el.balGoldInput.value = '';
      el.balSilverInput.value = '';
      el.balCashInput.value = '';
      el.balanceSubmitBtn.textContent = 'जमा / एडवांस दर्ज करें';
      el.balanceSubmitBtn.classList.add('mode-deposit');
    } else {
      el.balanceModeHint.textContent = 'नया कुल बकाया सीधे बदलकर सेव करें।';
      el.fillFullDueBtn.hidden = true;
      el.balGoldInput.value = cur.gold > 0 ? amountToInputStr(cur.gold, 3) : '';
      el.balSilverInput.value = cur.silver > 0 ? amountToInputStr(cur.silver, 3) : '';
      el.balCashInput.value = cur.cash > 0 ? amountToInputStr(cur.cash, 2) : '';
      el.balanceSubmitBtn.textContent = 'बकाया अपडेट करें';
    }

    updateBalancePreview();
    renderLedger(rec);
  }

  function renderLedger(rec) {
    const txs = Array.isArray(rec.transactions) ? rec.transactions : [];
    if (!txs.length) {
      el.ledgerList.innerHTML = '';
      el.ledgerEmpty.hidden = false;
      return;
    }
    el.ledgerEmpty.hidden = true;
    el.ledgerList.innerHTML = txs.map((tx) => {
      let typeLabel = 'जोड़ा गया';
      let typeClass = 'tx-add';
      if (tx.type === 'deposit') {
        typeLabel = tx.isAdvance ? 'एडवांस जमा' : 'जमा प्राप्त';
        typeClass = 'tx-deposit';
      } else if (tx.type === 'update') {
        typeLabel = 'अपडेट';
        typeClass = 'tx-update';
      } else if (tx.type === 'reverse') {
        typeLabel = 'सुधार / रिवर्स';
        typeClass = 'tx-reverse';
      }

      const parts = [];
      if (tx.gold > 0) parts.push(`${formatWeight(tx.gold)} ग्राम सोना`);
      if (tx.silver > 0) parts.push(`${formatWeight(tx.silver)} ग्राम चांदी`);
      if (tx.cash > 0) parts.push(`₹ ${formatCash(tx.cash)} नकद`);
      const amountLine = parts.length ? parts.join(' • ') : '₹ 0';
      const afterText = tx.balanceAfter ? formatBalancePlainText(tx.balanceAfter) : '';

      return `
        <div class="ledger-row ${tx.reversed ? 'tx-reversed-row' : ''}">
          <div class="ledger-row-top">
            <span class="tx-badge ${typeClass}">${typeLabel}${tx.reversed ? ' (रिवर्स)' : ''}</span>
            <span class="ledger-date">${escapeHtml(formatDateDDMMYYYY(tx.date))}</span>
          </div>
          <div class="ledger-amounts">${escapeHtml(amountLine)}</div>
          ${tx.rateText ? `<div class="ledger-note">भाव / कीमत: ${escapeHtml(tx.rateText)}</div>` : ''}
          ${tx.note ? `<div class="ledger-note">टिप्पणी: ${escapeHtml(tx.note)}</div>` : ''}
          ${afterText ? `<div class="ledger-after">बाद में स्थिति: ${escapeHtml(afterText)}</div>` : ''}
          ${tx.type === 'deposit' && !tx.reversed ? `
            <div class="ledger-row-actions">
              <button type="button" class="btn-chip" data-receipt-tx="${escapeHtml(tx.id)}">जमा रसीद PDF</button>
            </div>` : ''}
        </div>
      `;
    }).join('');
  }

  function handleBalanceSubmit(e) {
    e.preventDefault();
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec) return;

    const cur = getRecordSignedBalance(rec);
    const gIn = roundWeight(parsePositiveAmount(el.balGoldInput.value));
    const sIn = roundWeight(parsePositiveAmount(el.balSilverInput.value));
    const cIn = roundCash(parsePositiveAmount(el.balCashInput.value));
    const rateText = el.balRateInput.value.trim();
    const txDate = el.balDateInput.value || getTodayLocalISO();
    const note = el.balNoteInput.value.trim();

    if ((balanceMode === 'add' || balanceMode === 'deposit') && gIn === 0 && sIn === 0 && cIn === 0) {
      el.balanceError.textContent = 'कृपया कम से कम एक राशि या वजन दर्ज करें।';
      el.balanceError.hidden = false;
      return;
    }

    const next = computeProjectedBalance(cur, gIn, sIn, cIn);
    const isAdvance = balanceMode === 'deposit' && (next.gold < 0 || next.silver < 0 || next.cash < 0);
    const nowIso = new Date().toISOString();
    const txId = `tx-${Date.now()}`;
    const receiptNo = balanceMode === 'deposit' ? generateRefNo(txDate, false, 'RC') : '';

    rec.goldWeight = amountToInputStr(next.gold, 3);
    rec.silverWeight = amountToInputStr(next.silver, 3);
    rec.cashAmount = amountToInputStr(next.cash, 2);
    rec.dueType = deriveDueType(next.gold, next.silver, next.cash, rec.dueType);
    rec.dueDate = txDate;
    rec.status = (next.gold > 0 || next.silver > 0 || next.cash > 0) ? 'pending' : ((next.gold < 0 || next.silver < 0 || next.cash < 0) ? 'advance' : 'paid');
    rec.updatedAt = nowIso;

    if (!Array.isArray(rec.transactions)) rec.transactions = [];
    rec.transactions.unshift({
      id: txId,
      receiptNo,
      type: balanceMode,
      isAdvance,
      gold: balanceMode === 'update' ? Math.abs(next.gold) : gIn,
      silver: balanceMode === 'update' ? Math.abs(next.silver) : sIn,
      cash: balanceMode === 'update' ? Math.abs(next.cash) : cIn,
      prevBalance: cur,
      rateText,
      date: txDate,
      note,
      balanceAfter: { gold: next.gold, silver: next.silver, cash: next.cash },
      createdAt: nowIso
    });

    saveHistoryLocal();
    syncDraftIfActiveCustomer(rec);
    renderHistory();

    const cname = rec.customerName || 'बिना नाम';
    if (balanceMode === 'add') {
      logActivity(`बकाया जोड़ा गया: ${cname} (${formatBalancePlainText({ gold: gIn, silver: sIn, cash: cIn })})`);
      el.lastReceiptBanner.hidden = true;
      showToast('नया बकाया जोड़ दिया गया।');
    } else if (balanceMode === 'deposit') {
      lastDepositTxId = txId;
      el.lastReceiptBanner.hidden = false;
      logActivity(`${isAdvance ? 'एडवांस जमा' : 'जमा प्राप्त'}: ${cname}`);
      showToast(isAdvance ? 'एडवांस जमा दर्ज हो गया!' : 'जमा राशि दर्ज हो गई।');
    } else {
      logActivity(`बकाया अपडेट किया गया: ${cname}`);
      el.lastReceiptBanner.hidden = true;
      showToast('बकाया अपडेट हो गया।');
    }

    el.balRateInput.value = '';
    el.balNoteInput.value = '';
    el.balanceError.hidden = true;
    renderBalanceModalState();
  }

  function handleUndoLastTransaction() {
    const rec = historyRecords.find((r) => r.id === balanceCustomerId);
    if (!rec || !Array.isArray(rec.transactions)) return;
    const targetTx = rec.transactions.find((t) => !t.reversed && t.type !== 'reverse');
    if (!targetTx) return;

    const cur = getRecordSignedBalance(rec);
    let restored;
    if (targetTx.prevBalance) {
      restored = {
        gold: roundWeight(targetTx.prevBalance.gold),
        silver: roundWeight(targetTx.prevBalance.silver),
        cash: roundCash(targetTx.prevBalance.cash)
      };
    } else if (targetTx.type === 'add') {
      restored = {
        gold: roundWeight(cur.gold - (targetTx.gold || 0)),
        silver: roundWeight(cur.silver - (targetTx.silver || 0)),
        cash: roundCash(cur.cash - (targetTx.cash || 0))
      };
    } else if (targetTx.type === 'deposit') {
      restored = {
        gold: roundWeight(cur.gold + (targetTx.gold || 0)),
        silver: roundWeight(cur.silver + (targetTx.silver || 0)),
        cash: roundCash(cur.cash + (targetTx.cash || 0))
      };
    } else {
      showToast('यह पुराना अपडेट स्वतः रिवर्स नहीं किया जा सकता।');
      return;
    }

    const nowIso = new Date().toISOString();
    targetTx.reversed = true;
    rec.goldWeight = amountToInputStr(restored.gold, 3);
    rec.silverWeight = amountToInputStr(restored.silver, 3);
    rec.cashAmount = amountToInputStr(restored.cash, 2);
    rec.dueType = deriveDueType(restored.gold, restored.silver, restored.cash, rec.dueType);
    rec.status = (restored.gold > 0 || restored.silver > 0 || restored.cash > 0) ? 'pending' : ((restored.gold < 0 || restored.silver < 0 || restored.cash < 0) ? 'advance' : 'paid');
    rec.updatedAt = nowIso;

    rec.transactions.unshift({
      id: `tx-rev-${Date.now()}`,
      type: 'reverse',
      reversesTxId: targetTx.id,
      gold: targetTx.gold || 0,
      silver: targetTx.silver || 0,
      cash: targetTx.cash || 0,
      date: getTodayLocalISO(),
      note: 'आखिरी लेनदेन रिवर्स किया गया',
      balanceAfter: restored,
      createdAt: nowIso
    });

    el.lastReceiptBanner.hidden = true;
    saveHistoryLocal();
    syncDraftIfActiveCustomer(rec);
    logActivity(`लेनदेन रिवर्स किया गया: ${rec.customerName || 'बिना नाम'}`);
    renderHistory();
    renderBalanceModalState();
    showToast('आखिरी लेनदेन सुरक्षित रूप से रिवर्स हो गया।');
  }

  // =========================================================
  // आज का हिसाब और महीने की रिपोर्ट
  // =========================================================
  function renderReports() {
    const today = getTodayLocalISO();
    el.todayReportDateLabel.textContent = `दिनांक: ${formatDateDDMMYYYY(today)}`;

    let todayCashIn = 0;
    let todayGoldIn = 0;
    let todaySilverIn = 0;
    let todayNewCash = 0;
    let todayNewGold = 0;
    let todayNewSilver = 0;
    const todayPayers = new Set();
    const todayTxs = [];

    const selectedMonth = el.reportMonthInput.value || today.slice(0, 7);
    let mAddG = 0;
    let mAddS = 0;
    let mAddC = 0;
    let mDepG = 0;
    let mDepS = 0;
    let mDepC = 0;
    let mTxCount = 0;

    let netPenG = 0;
    let netPenS = 0;
    let netPenC = 0;
    let netAdvG = 0;
    let netAdvS = 0;
    let netAdvC = 0;

    historyRecords.forEach((rec) => {
      const bal = getRecordSignedBalance(rec);
      if (bal.gold > 0) netPenG += bal.gold;
      else if (bal.gold < 0) netAdvG += Math.abs(bal.gold);
      if (bal.silver > 0) netPenS += bal.silver;
      else if (bal.silver < 0) netAdvS += Math.abs(bal.silver);
      if (bal.cash > 0) netPenC += bal.cash;
      else if (bal.cash < 0) netAdvC += Math.abs(bal.cash);

      (rec.transactions || []).forEach((tx) => {
        if (tx.reversed || tx.type === 'reverse') return;
        const d = tx.date || '';
        if (d === today) {
          if (tx.type === 'deposit') {
            todayPayers.add(rec.id);
            todayCashIn += tx.cash || 0;
            todayGoldIn += tx.gold || 0;
            todaySilverIn += tx.silver || 0;
          } else if (tx.type === 'add') {
            todayNewCash += tx.cash || 0;
            todayNewGold += tx.gold || 0;
            todayNewSilver += tx.silver || 0;
          }
          todayTxs.push({ rec, tx });
        }
        if (d.startsWith(selectedMonth)) {
          mTxCount += 1;
          if (tx.type === 'deposit') {
            mDepG += tx.gold || 0;
            mDepS += tx.silver || 0;
            mDepC += tx.cash || 0;
          } else if (tx.type === 'add') {
            mAddG += tx.gold || 0;
            mAddS += tx.silver || 0;
            mAddC += tx.cash || 0;
          }
        }
      });
    });

    el.todayPayersBadge.textContent = `${todayPayers.size} भुगतान`;
    el.todayCashIn.textContent = `₹ ${formatCash(todayCashIn)}`;
    el.todayGoldIn.textContent = `${formatWeight(todayGoldIn)} ग्राम`;
    el.todaySilverIn.textContent = `${formatWeight(todaySilverIn)} ग्राम`;
    el.todayNewCash.textContent = `₹ ${formatCash(todayNewCash)}`;
    el.todayNewMetalLine.textContent = `आज नया सोना: ${formatWeight(todayNewGold)} ग्राम  •  आज नई चांदी: ${formatWeight(todayNewSilver)} ग्राम`;

    todayTxs.sort((a, b) => String(b.tx.createdAt || '').localeCompare(String(a.tx.createdAt || '')));
    if (!todayTxs.length) {
      el.todayTxList.innerHTML = '';
      el.todayTxEmpty.hidden = false;
    } else {
      el.todayTxEmpty.hidden = true;
      el.todayTxList.innerHTML = todayTxs.map(({ rec, tx }) => {
        const label = tx.type === 'deposit' ? (tx.isAdvance ? 'एडवांस जमा' : 'जमा') : (tx.type === 'add' ? 'नया बकाया' : 'अपडेट');
        const cls = tx.type === 'deposit' ? 'tx-deposit' : (tx.type === 'add' ? 'tx-add' : 'tx-update');
        const parts = [];
        if (tx.gold > 0) parts.push(`${formatWeight(tx.gold)} ग्राम सोना`);
        if (tx.silver > 0) parts.push(`${formatWeight(tx.silver)} ग्राम चांदी`);
        if (tx.cash > 0) parts.push(`₹ ${formatCash(tx.cash)}`);
        return `
          <div class="ledger-row">
            <div class="ledger-row-top">
              <strong>${escapeHtml(rec.customerName || 'बिना नाम का ग्राहक')}</strong>
              <span class="tx-badge ${cls}">${label}</span>
            </div>
            <div class="ledger-amounts">${escapeHtml(parts.join(' • ') || '₹ 0')}</div>
            ${tx.note ? `<div class="ledger-note">${escapeHtml(tx.note)}</div>` : ''}
          </div>
        `;
      }).join('');
    }

    el.monthAddedPills.innerHTML = buildSignedBalancePillsHtml({ gold: mAddG, silver: mAddS, cash: mAddC }, 'कोई नया बकाया नहीं');
    el.monthDepositedPills.innerHTML = buildSignedBalancePillsHtml({ gold: mDepG, silver: mDepS, cash: mDepC }, 'कोई जमा नहीं');
    el.monthNetPendingPills.innerHTML = buildSignedBalancePillsHtml({ gold: netPenG, silver: netPenS, cash: netPenC }, 'कोई बकाया नहीं');
    el.monthNetAdvancePills.innerHTML = buildSignedBalancePillsHtml({ gold: -netAdvG, silver: -netAdvS, cash: -netAdvC }, 'कोई एडवांस नहीं');
    el.monthTxCountHint.textContent = `चुने हुए माह (${selectedMonth}) में कुल ${mTxCount} लेनदेन दर्ज हैं।`;
  }

  // =========================================================
  // PDF प्रीव्यू व शेयर (Reminder, Deposit Receipt, Ledger)
  // =========================================================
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
    try { return navigator.canShare({ files: [file] }); } catch (_err) { return false; }
  }

  function showPdfModal(pdfData, modalTitle) {
    currentPdf = pdfData;
    el.pdfModalTitle.textContent = modalTitle || 'हिंदी PDF तैयार है';
    el.pdfPreviewImage.src = pdfData.previewUrl;
    const shareOk = canSharePdfFile(pdfData.file);
    el.sharePdfBtn.hidden = !shareOk;
    el.modalShareHint.hidden = shareOk;
    if (shareOk) {
      el.pdfModalStatus.textContent = 'नीचे प्रीव्यू देखें — WhatsApp पर भेजने के लिए शेयर दबाएं या डाउनलोड करें।';
    } else {
      downloadPdfData(pdfData);
      el.pdfModalStatus.textContent = 'आपकी हिंदी PDF डाउनलोड हो गई है! नीचे उसका प्रीव्यू देखें।';
      showToast('हिंदी PDF डाउनलोड हो गई।');
    }
    el.pdfModal.hidden = false;
    document.body.style.overflow = 'hidden';
    el.closePdfModal.focus();
  }

  async function handleGenerateReminderPdf() {
    const dues = getActiveFormDues();
    if (!dues.hasAny || !window.BakayaPdf) return;
    upsertCurrentRecord('pdf');
    const dueRows = [];
    if (dues.gold > 0) dueRows.push({ label: 'सोना', value: `${formatWeight(dues.gold)} ग्राम`, accent: '#B48316', badgeBg: '#FDF3D2' });
    if (dues.silver > 0) dueRows.push({ label: 'चांदी', value: `${formatWeight(dues.silver)} ग्राम`, accent: '#5B6470', badgeBg: '#EEF1F4' });
    if (dues.cash > 0) dueRows.push({ label: 'नकद रुपये', value: `₹ ${formatCash(dues.cash)}`, accent: '#14633F', badgeBg: '#E7F5ED' });

    const pn = normalizePhone(state.mobileNumber);
    const pdfData = await window.BakayaPdf.generateReminderPdf({
      shop: getShopInfoForPdf(),
      customer: {
        name: state.customerName.trim(),
        mobileDisplay: pn.status === 'valid' ? pn.display : state.mobileNumber.trim(),
        address: state.customerAddress.trim()
      },
      refNo: state.refNo,
      dateStr: reminderTone === 'overdue' ? `${formatDateDDMMYYYY(state.dueDate)} से` : formatDateDDMMYYYY(state.dueDate),
      dueRows,
      closingLine: TONE_CLOSING[reminderTone] || TONE_CLOSING.polite,
      filename: `bakaya-reminder-${(state.refNo || 'BR').replace(/[^A-Za-z0-9-]/g, '-')}.pdf`
    });
    showPdfModal(pdfData, 'बकाया रिमाइंडर PDF तैयार है');
  }

  async function handleGenerateDepositReceipt(rec, tx) {
    if (!rec || !tx || !window.BakayaPdf) return;
    const rows = [];
    if (tx.gold > 0) rows.push({ label: 'सोना', value: `${formatWeight(tx.gold)} ग्राम` });
    if (tx.silver > 0) rows.push({ label: 'चांदी', value: `${formatWeight(tx.silver)} ग्राम` });
    if (tx.cash > 0) rows.push({ label: 'नकद रुपये', value: `₹ ${formatCash(tx.cash)}` });
    const pn = normalizePhone(rec.mobileNumber);
    const rNo = tx.receiptNo || generateRefNo(tx.date, true, 'RC');
    const balAfter = tx.balanceAfter || getRecordSignedBalance(rec);

    const pdfData = await window.BakayaPdf.generateDepositReceiptPdf({
      shop: getShopInfoForPdf(),
      customer: {
        name: rec.customerName || '',
        mobileDisplay: pn.status === 'valid' ? pn.display : (rec.mobileNumber || ''),
        address: rec.customerAddress || ''
      },
      receiptNo: rNo,
      isAdvance: Boolean(tx.isAdvance),
      dateStr: formatDateDDMMYYYY(tx.date),
      depositedRows: rows,
      rateText: tx.rateText || '',
      note: tx.note || '',
      balanceSummaryText: formatBalancePlainText(balAfter),
      filename: `jama-rasid-${rNo.replace(/[^A-Za-z0-9-]/g, '-')}.pdf`
    });
    showPdfModal(pdfData, tx.isAdvance ? 'एडवांस जमा रसीद PDF' : 'जमा रसीद PDF तैयार है');
  }

  async function handleGenerateLedgerPdf(rec) {
    if (!rec || !window.BakayaPdf) return;
    const pn = normalizePhone(rec.mobileNumber);
    const bal = getRecordSignedBalance(rec);
    const st = getCustomerStatusInfo(rec);
    const rows = (rec.transactions || []).slice().reverse().map((tx) => {
      const parts = [];
      if (tx.gold > 0) parts.push(`${formatWeight(tx.gold)} ग्रा. सोना`);
      if (tx.silver > 0) parts.push(`${formatWeight(tx.silver)} ग्रा. चांदी`);
      if (tx.cash > 0) parts.push(`₹ ${formatCash(tx.cash)}`);
      if (tx.rateText) parts.push(`(${tx.rateText})`);
      if (tx.note) parts.push(`- ${tx.note}`);
      return {
        dateStr: formatDateDDMMYYYY(tx.date),
        typeLabel: tx.type === 'deposit' ? (tx.isAdvance ? 'एडवांस' : 'जमा') : (tx.type === 'reverse' ? 'रिवर्स' : (tx.type === 'update' ? 'अपडेट' : 'बकाया')),
        typeColor: tx.type === 'deposit' ? '#145A39' : (tx.type === 'reverse' ? '#A33128' : '#8C630E'),
        detailText: parts.join(' ') || '₹ 0',
        afterText: tx.balanceAfter ? formatBalancePlainText(tx.balanceAfter) : '',
        reversed: Boolean(tx.reversed)
      };
    });

    const pdfData = await window.BakayaPdf.generateLedgerPdf({
      shop: getShopInfoForPdf(),
      customer: {
        name: rec.customerName || 'बिना नाम का ग्राहक',
        mobileDisplay: pn.status === 'valid' ? pn.display : (rec.mobileNumber || ''),
        address: rec.customerAddress || ''
      },
      refNo: rec.refNo || 'BR',
      dateStr: formatDateDDMMYYYY(getTodayLocalISO()),
      statusLabel: st.label,
      balanceSummaryText: formatBalancePlainText(bal),
      rows,
      filename: `khata-bahi-${(rec.refNo || 'BR').replace(/[^A-Za-z0-9-]/g, '-')}.pdf`
    });
    showPdfModal(pdfData, `खाता बही PDF (${pdfData.pageCount} पृष्ठ)`);
  }

  // =========================================================
  // PIN लॉक, क्लाउड सिंक व बैकअप (JSON + CSV)
  // =========================================================
  function generateSaltHex() {
    const arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function hashPin(pin, salt) {
    const text = `${salt}:${pin}:bakaya-reminder-pin-v1`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
  }

  function applySyncedPinHash(pinHashStr) {
    if (!pinHashStr || typeof pinHashStr !== 'string' || !pinHashStr.includes(':')) return;
    if (pinRecord && `${pinRecord.salt}:${pinRecord.hash}` === pinHashStr) return;
    const sep = pinHashStr.indexOf(':');
    const salt = pinHashStr.slice(0, sep);
    const hash = pinHashStr.slice(sep + 1);
    if (!salt || !hash) return;
    const hadNoPin = !pinRecord;
    pinRecord = { salt, hash };
    writeJson(STORAGE_KEYS.pin, pinRecord);
    renderPinSettingsUI();
    if (hadNoPin) {
      lockApp();
    }
  }

  function renderPinSettingsUI() {
    const on = Boolean(pinRecord && pinRecord.hash && pinRecord.salt);
    el.pinStatusBadge.textContent = on ? 'चालू' : 'बंद';
    el.pinStatusBadge.classList.toggle('is-active', on);
    el.currentPinGroup.hidden = !on;
    el.lockAppBtn.hidden = !on;
    el.removePinBtn.hidden = !on;
    el.lockNowHeaderBtn.hidden = !on;
    if (el.autoLockTimeoutSelect) {
      el.autoLockTimeoutSelect.value = String(securityPrefs.autoLockMinutes);
    }
    if (el.lockOnReturnCheck) {
      el.lockOnReturnCheck.checked = Boolean(securityPrefs.lockOnReturn);
    }
  }

  function resetInactivityTimer() {
    clearTimeout(idleTimer);
    if (!pinRecord || !el.pinLockOverlay.hidden) return;
    const mins = Number(securityPrefs.autoLockMinutes) || 0;
    if (mins <= 0) return;
    idleTimer = setTimeout(() => {
      if (pinRecord && el.pinLockOverlay.hidden) {
        lockApp('लंबे समय तक निष्क्रिय रहने के कारण ऐप लॉक हो गया।');
      }
    }, mins * 60 * 1000);
  }

  function lockApp(reasonText) {
    if (!pinRecord) return;
    clearTimeout(idleTimer);
    el.unlockPinInput.value = '';
    if (reasonText) {
      el.unlockPinError.textContent = reasonText;
      el.unlockPinError.hidden = false;
    } else {
      el.unlockPinError.hidden = true;
    }
    el.pinLockOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => el.unlockPinInput.focus(), 60);
  }

  function unlockApp() {
    el.pinLockOverlay.hidden = true;
    el.unlockPinError.hidden = true;
    document.body.style.overflow = '';
    resetInactivityTimer();
  }

  const DEFAULT_AUTO_SHOP_CODE = 'ramshop-main';

  async function refreshServerSyncStatus() {
    if (!window.BakayaCloudSync || !window.BakayaCloudSync.checkServerStatus) return;
    const status = await window.BakayaCloudSync.checkServerStatus();
    if (!status.offline) {
      serverSyncReady = Boolean(status.configured);
      // यदि Vercel Redis चालू है और यूजर ने खुद सिंक बंद नहीं किया है तो अपने आप जोड़ें
      const cfg = window.BakayaCloudSync.loadConfig();
      const manualOff = Boolean(readJson(STORAGE_KEYS.syncManualOff, false));
      if (serverSyncReady && !window.BakayaCloudSync.isConfigured(cfg) && !manualOff) {
        window.BakayaCloudSync.saveConfig({
          provider: 'vercel',
          shopCode: DEFAULT_AUTO_SHOP_CODE,
          secret: '',
          lastSyncAt: ''
        });
        renderCloudStatusUI();
        await pushToCloud(true);
        return;
      }
      renderCloudStatusUI();
    }
  }

  function renderCloudStatusUI() {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    const ok = window.BakayaCloudSync.isConfigured(cfg);
    const online = navigator.onLine;
    if (!el.cloudShopCodeInput.matches(':focus')) {
      el.cloudShopCodeInput.value = cfg.shopCode || el.cloudShopCodeInput.value || '';
    }
    if (!el.cloudSecretInput.matches(':focus')) {
      el.cloudSecretInput.value = cfg.secret || el.cloudSecretInput.value || '';
    }
    el.pushCloudBtn.disabled = !ok;
    el.pullCloudBtn.disabled = !ok;
    el.disconnectCloudBtn.hidden = !ok;

    const noticeDismissed = readJson(STORAGE_KEYS.syncNoticeDismissed, false);
    el.localSyncNoticeBar.hidden = ok || Boolean(noticeDismissed);

    el.headerSyncPill.classList.remove('is-online', 'is-offline');
    if (!online) {
      el.headerSyncPill.classList.add('is-offline');
      el.headerSyncText.textContent = 'ऑफ़लाइन';
    } else if (ok) {
      el.headerSyncPill.classList.add('is-online');
      el.headerSyncText.textContent = 'सिंक चालू';
    } else {
      el.headerSyncText.textContent = serverSyncReady ? 'सिंक तैयार' : 'लोकल';
    }
    el.cloudStatusBadge.textContent = ok ? (online ? 'Vercel सिंक' : 'ऑफ़लाइन') : (serverSyncReady ? 'Redis तैयार' : 'लोकल मोड');
    el.cloudStatusBadge.classList.toggle('is-active', (ok && online) || (!ok && serverSyncReady));
    el.cloudInfoBanner.classList.toggle('is-connected', ok || Boolean(serverSyncReady));
    if (ok) {
      el.cloudInfoBanner.textContent = online
        ? `Vercel Redis से जुड़ा है (दुकान कोड: ${cfg.shopCode})। फोन और लैपटॉप दोनों का डेटा अपने आप मर्ज व सिंक होता है।`
        : 'इंटरनेट बंद है। डेटा डिवाइस में सुरक्षित है — इंटरनेट आते ही सिंक हो जाएगा।';
      el.cloudSyncMeta.textContent = cfg.lastSyncAt ? `अंतिम ऑनलाइन सिंक: ${formatTimeShort(cfg.lastSyncAt)}` : 'अभी पहला ऑनलाइन सिंक बाकी है।';
    } else if (serverSyncReady) {
      el.cloudInfoBanner.innerHTML = '<strong>Vercel Redis तैयार है!</strong> नीचे बस अपना <strong>दुकान कोड</strong> लिखें (जैसे: <code>ramshop-8472</code>) और <strong>ऑनलाइन जोड़ें व सिंक करें</strong> दबाएं।';
      el.cloudSyncMeta.textContent = 'वही दुकान कोड लैपटॉप में डालने पर दोनों डिवाइस तुरंत जुड़ जाएंगे।';
    } else {
      el.cloudInfoBanner.innerHTML = 'अभी ऑनलाइन सिंक बंद है — डेटा केवल इसी डिवाइस में है। Vercel पर <strong>Redis</strong> जोड़कर दुकान कोड डालें।';
      el.cloudSyncMeta.textContent = '';
    }
  }

  function scheduleCloudPush() {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg) || !navigator.onLine) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => pushToCloud(true), 1200);
  }

  async function pushToCloud(silent) {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg)) return;
    try {
      el.cloudSyncMeta.textContent = 'Vercel क्लाउड से मर्ज व सिंक हो रहा है...';
      const res = await window.BakayaCloudSync.syncNow(cfg, {
        shopProfile,
        records: historyRecords,
        deletedIds: deletedIdsMap,
        pinHash: pinRecord ? `${pinRecord.salt}:${pinRecord.hash}` : null
      });
      if (res.ok) {
        if (Array.isArray(res.records)) {
          historyRecords = res.records;
          writeJson(STORAGE_KEYS.history, historyRecords);
        }
        if (res.pinHash) {
        applySyncedPinHash(res.pinHash);
      }
      if (res.deletedIds && typeof res.deletedIds === 'object') {
          deletedIdsMap = res.deletedIds;
          writeJson(STORAGE_KEYS.deletedIds, deletedIdsMap);
        }
        if (res.shopProfile && typeof res.shopProfile === 'object') {
          shopProfile = Object.assign({}, shopProfile, res.shopProfile);
          writeJson(STORAGE_KEYS.shopProfile, shopProfile);
          syncShopProfileInputs();
        }
        renderHistory();
        renderReports();
        renderBackupStatus();
        renderCloudStatusUI();
        if (!silent) showToast('फोन व लैपटॉप डेटा Vercel पर सिंक हो गया!');
      } else {
        el.cloudSyncMeta.textContent = res.message || 'सिंक नहीं हो सका।';
        if (!silent) showToast(res.message || 'सिंक नहीं हो सका।');
      }
    } catch (_err) {
      el.cloudSyncMeta.textContent = 'Vercel सिंक में समस्या आई — कृपया स्टोरेज कनेक्शन जांचें।';
      if (!silent) showToast('ऑनलाइन सिंक असफल रहा।');
    }
  }

  async function pullFromCloud(silent) {
    if (!window.BakayaCloudSync) return;
    const cfg = window.BakayaCloudSync.loadConfig();
    if (!window.BakayaCloudSync.isConfigured(cfg)) return;
    try {
      const res = await window.BakayaCloudSync.pull(cfg);
      if (!res.ok) {
        if (!silent) showToast(res.message || 'क्लाउड से डेटा नहीं लाया जा सका।');
        return;
      }
      if (res.empty) {
        if (!silent) showToast('क्लाउड में इस दुकान कोड का अभी कोई डेटा नहीं मिला।');
        return;
      }
      if (res.pinHash) {
        applySyncedPinHash(res.pinHash);
      }
      if (res.deletedIds && typeof res.deletedIds === 'object') {
        deletedIdsMap = window.BakayaCloudSync.mergeDeletedMap(deletedIdsMap, res.deletedIds);
        writeJson(STORAGE_KEYS.deletedIds, deletedIdsMap);
      }
      if (res.shopProfile && typeof res.shopProfile === 'object') {
        const lTs = String(shopProfile.updatedAt || '');
        const rTs = String(res.shopProfile.updatedAt || '');
        if (rTs >= lTs || !hasShopProfileData()) {
          shopProfile = Object.assign({}, shopProfile, res.shopProfile);
          writeJson(STORAGE_KEYS.shopProfile, shopProfile);
          if (!state.shopName && shopProfile.name) {
            state.shopName = shopProfile.name;
            el.shopName.value = state.shopName;
            saveDraft();
          }
          syncShopProfileInputs();
        }
      }
      if (Array.isArray(res.records)) {
        historyRecords = window.BakayaCloudSync.mergeRecordsConflictFree(historyRecords, res.records, deletedIdsMap);
        writeJson(STORAGE_KEYS.history, historyRecords);
        renderHistory();
        renderReports();
        renderBackupStatus();
      }
      const updatedCfg = Object.assign({}, cfg, { lastSyncAt: new Date().toISOString() });
      window.BakayaCloudSync.saveConfig(updatedCfg);
      renderCloudStatusUI();
      if (!silent) showToast('क्लाउड से ताज़ा डेटा आ गया!');
    } catch (_err) {
      if (!silent) showToast('क्लाउड से डेटा लाने में समस्या आई।');
    }
  }

  function mergeRecords(incoming) {
    const byId = new Map();
    historyRecords.forEach((r) => { if (r && r.id) byId.set(r.id, r); });
    incoming.forEach((r) => {
      if (!r || !r.id) return;
      const prev = byId.get(r.id);
      if (!prev || String(r.updatedAt || '') >= String(prev.updatedAt || '')) byId.set(r.id, r);
    });
    historyRecords = Array.from(byId.values());
  }

  function downloadFileBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function buildBackupObject() {
    return {
      app: 'bakaya-reminder-khata',
      version: 5,
      exportedAt: new Date().toISOString(),
      shopProfile,
      refSeq: readJson(STORAGE_KEYS.refSeq, {}),
      records: historyRecords,
      activityLogs
    };
  }

  function markBackupCompleted(channelLabel) {
    writeJson(STORAGE_KEYS.lastBackup, new Date().toISOString());
    renderBackupStatus();
    logActivity(`${channelLabel} लिया गया (${historyRecords.length} ग्राहक)`);
  }

  function handleExportJsonBackup() {
    const payload = buildBackupObject();
    const filename = `bakaya-khata-backup-${getTodayLocalISO()}.json`;
    downloadFileBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), filename);
    markBackupCompleted('JSON बैकअप डाउनलोड');
    showToast('JSON बैकअप डाउनलोड हो गया।');
  }

  async function handleShareJsonBackup() {
    const payload = buildBackupObject();
    const filename = `bakaya-khata-backup-${getTodayLocalISO()}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    let file = null;
    try {
      file = new File([blob], filename, { type: 'application/json' });
    } catch (_err) {
      file = null;
    }

    if (file && navigator.share && navigator.canShare) {
      try {
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'बकाया रिमाइंडर बैकअप',
            text: `बकाया रिमाइंडर बैकअप (${formatDateDDMMYYYY(getTodayLocalISO())}) — ${historyRecords.length} ग्राहक`
          });
          markBackupCompleted('WhatsApp/Drive बैकअप शेयर');
          showToast('बैकअप शेयर किया जा रहा है।');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // यदि ब्राउज़र फाइल शेयर सपोर्ट नहीं करता तो सीधे डाउनलोड करके बताएं
    downloadFileBlob(blob, filename);
    markBackupCompleted('JSON बैकअप डाउनलोड');
    showToast('बैकअप फाइल डाउनलोड हो गई — इसे WhatsApp या Google Drive में सेव करें।');
  }

  function csvCell(v) {
    const s = String(v === undefined || v === null ? '' : v).replace(/"/g, '""');
    return `"${s}"`;
  }

  function handleExportCsvBackup() {
    const headers = ['खाता क्र.', 'ग्राहक का नाम', 'मोबाइल नंबर', 'पता', 'स्थिति', 'सोना (ग्राम)', 'चांदी (ग्राम)', 'नकद (रुपये)', 'तारीख', 'लेनदेन संख्या'];
    const lines = [headers.map(csvCell).join(',')];
    historyRecords.forEach((r) => {
      const bal = getRecordSignedBalance(r);
      const st = getCustomerStatusInfo(r);
      lines.push([
        r.refNo || '',
        r.customerName || '',
        r.mobileNumber || '',
        r.customerAddress || '',
        st.label,
        bal.gold,
        bal.silver,
        bal.cash,
        formatDateDDMMYYYY(r.dueDate),
        Array.isArray(r.transactions) ? r.transactions.length : 0
      ].map(csvCell).join(','));
    });
    const bom = '\uFEFF';
    downloadFileBlob(new Blob([bom + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `bakaya-grahak-${getTodayLocalISO()}.csv`);
    logActivity('ग्राहक CSV (Excel) डाउनलोड की गई।');
    showToast('ग्राहक CSV फाइल डाउनलोड हो गई।');
  }

  function handleExportTransactionsCsv() {
    const headers = ['दिनांक', 'खाता क्र.', 'रसीद क्र.', 'ग्राहक का नाम', 'मोबाइल नंबर', 'प्रकार', 'सोना (ग्राम)', 'चांदी (ग्राम)', 'नकद (रुपये)', 'भाव / कीमत', 'टिप्पणी', 'स्थिति', 'बाद में शेष'];
    const lines = [headers.map(csvCell).join(',')];
    historyRecords.forEach((r) => {
      (r.transactions || []).forEach((tx) => {
        const typeLabel = tx.type === 'deposit'
          ? (tx.isAdvance ? 'एडवांस जमा' : 'जमा प्राप्त')
          : (tx.type === 'reverse' ? 'सुधार / रिवर्स' : (tx.type === 'update' ? 'अपडेट' : 'नया बकाया'));
        lines.push([
          formatDateDDMMYYYY(tx.date),
          r.refNo || '',
          tx.receiptNo || '',
          r.customerName || '',
          r.mobileNumber || '',
          typeLabel,
          tx.gold || 0,
          tx.silver || 0,
          tx.cash || 0,
          tx.rateText || '',
          tx.note || '',
          tx.reversed ? 'रिवर्स हो चुका' : 'सक्रिय',
          tx.balanceAfter ? formatBalancePlainText(tx.balanceAfter) : ''
        ].map(csvCell).join(','));
      });
    });
    const bom = '\uFEFF';
    downloadFileBlob(new Blob([bom + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `bakaya-len-den-${getTodayLocalISO()}.csv`);
    logActivity('सभी लेनदेन CSV डाउनलोड की गई।');
    showToast('सभी लेनदेन CSV डाउनलोड हो गई।');
  }

  function handleImportJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.records)) {
          showToast('सही बैकअप JSON फाइल चुनें।');
          return;
        }
        pendingRestorePayload = parsed;
        const txCount = countTotalTransactions(parsed.records);
        const dt = parsed.exportedAt ? formatTimeShort(parsed.exportedAt) : 'अज्ञात दिनांक';
        el.restorePreviewText.textContent = `फाइल मिली: ${parsed.records.length} ग्राहक • ${txCount} लेनदेन (बैकअप दिनांक: ${dt})। आप कैसे रीस्टोर करना चाहते हैं?`;
        el.restorePreviewBox.hidden = false;
      } catch (_err) {
        pendingRestorePayload = null;
        showToast('बैकअप फाइल पढ़ी नहीं जा सकी।');
      } finally {
        el.importBackupInput.value = '';
      }
    };
    reader.readAsText(file);
  }

  function applyRestorePayload(mode) {
    const parsed = pendingRestorePayload;
    if (!parsed || !Array.isArray(parsed.records)) return;

    const normalizedIncoming = parsed.records.map((r) => Object.assign({}, r, {
      transactions: Array.isArray(r.transactions) ? r.transactions : []
    }));

    if (mode === 'replace') {
      historyRecords = normalizedIncoming;
      if (parsed.shopProfile && typeof parsed.shopProfile === 'object') {
        shopProfile = {
          name: typeof parsed.shopProfile.name === 'string' ? parsed.shopProfile.name : '',
          phone: typeof parsed.shopProfile.phone === 'string' ? parsed.shopProfile.phone : '',
          address: typeof parsed.shopProfile.address === 'string' ? parsed.shopProfile.address : ''
        };
        saveShopProfileLocal(true);
      }
      if (parsed.refSeq && typeof parsed.refSeq === 'object') {
        writeJson(STORAGE_KEYS.refSeq, parsed.refSeq);
      }
      if (Array.isArray(parsed.activityLogs)) {
        activityLogs = parsed.activityLogs.slice(0, 60);
        writeJson(STORAGE_KEYS.activity, activityLogs);
      }
    } else {
      if (parsed.shopProfile && typeof parsed.shopProfile === 'object') {
        shopProfile = {
          name: shopProfile.name || (typeof parsed.shopProfile.name === 'string' ? parsed.shopProfile.name : ''),
          phone: shopProfile.phone || (typeof parsed.shopProfile.phone === 'string' ? parsed.shopProfile.phone : ''),
          address: shopProfile.address || (typeof parsed.shopProfile.address === 'string' ? parsed.shopProfile.address : '')
        };
        saveShopProfileLocal(true);
      }
      mergeRecords(normalizedIncoming);
      if (parsed.refSeq && typeof parsed.refSeq === 'object') {
        const curSeq = readJson(STORAGE_KEYS.refSeq, {});
        Object.keys(parsed.refSeq).forEach((k) => {
          curSeq[k] = Math.max(Number(curSeq[k]) || 0, Number(parsed.refSeq[k]) || 0);
        });
        writeJson(STORAGE_KEYS.refSeq, curSeq);
      }
      if (Array.isArray(parsed.activityLogs)) {
        const seen = new Set(activityLogs.map((l) => l.id));
        parsed.activityLogs.forEach((l) => {
          if (l && l.id && !seen.has(l.id)) activityLogs.push(l);
        });
        activityLogs.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
        activityLogs = activityLogs.slice(0, 60);
        writeJson(STORAGE_KEYS.activity, activityLogs);
      }
    }

    pendingRestorePayload = null;
    el.restorePreviewBox.hidden = true;
    saveHistoryLocal();
    logActivity(`बैकअप रीस्टोर (${mode === 'replace' ? 'पूरा बदलें' : 'मिलाकर जोड़ें'}): ${normalizedIncoming.length} ग्राहक`);
    renderHistory();
    renderReports();
    renderBackupStatus();
    renderActivityLog();
    showToast(mode === 'replace' ? 'पूरा डेटा बैकअप से बदल दिया गया।' : 'बैकअप का डेटा सुरक्षित रूप से मिलाया गया।');
  }

  // =========================================================
  // इवेंट लिसनर्स
  // =========================================================
  function triggerLink(href, newTab) {
    const a = document.createElement('a');
    a.href = href;
    if (newTab) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function bindEvents() {
    el.tabButtons.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

    el.shopName.addEventListener('input', (e) => { state.shopName = e.target.value; saveDraft(); renderReminderTab(); });
    el.customerName.addEventListener('input', (e) => { state.customerName = e.target.value; saveDraft(); renderReminderTab(); });
    el.customerAddress.addEventListener('input', (e) => { state.customerAddress = e.target.value; saveDraft(); renderReminderTab(); });
    el.mobileNumber.addEventListener('input', (e) => {
      const n = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (n !== e.target.value) e.target.value = n;
      state.mobileNumber = n;
      saveDraft();
      renderReminderTab();
    });
    el.dueDate.addEventListener('input', (e) => {
      state.dueDate = e.target.value || getTodayLocalISO();
      if (!state.activeRecordId) state.refNo = generateRefNo(state.dueDate, true, 'BR');
      saveDraft();
      renderReminderTab();
    });
    el.setTodayBtn.addEventListener('click', () => {
      state.dueDate = getTodayLocalISO();
      el.dueDate.value = state.dueDate;
      if (!state.activeRecordId) state.refNo = generateRefNo(state.dueDate, true, 'BR');
      saveDraft();
      renderReminderTab();
    });
    el.dueTypeRadios.forEach((r) => r.addEventListener('change', (e) => {
      if (e.target.checked) { state.dueType = e.target.value; saveDraft(); renderReminderTab(); }
    }));
    el.goldWeight.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 3); if (c !== e.target.value) e.target.value = c; state.goldWeight = c; saveDraft(); renderReminderTab(); });
    el.silverWeight.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 3); if (c !== e.target.value) e.target.value = c; state.silverWeight = c; saveDraft(); renderReminderTab(); });
    el.cashAmount.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 2); if (c !== e.target.value) e.target.value = c; state.cashAmount = c; saveDraft(); renderReminderTab(); });

    el.tonePills.forEach((p) => p.addEventListener('click', () => {
      reminderTone = p.dataset.tone;
      el.tonePills.forEach((x) => x.classList.toggle('is-active', x === p));
      renderReminderTab();
    }));

    el.whatsappBtn.addEventListener('click', () => {
      const pn = normalizePhone(state.mobileNumber);
      const msg = buildReminderMessage();
      if (pn.status !== 'valid' || !msg) return;
      upsertCurrentRecord('whatsapp');
      triggerLink(`https://wa.me/${pn.waNumber}?text=${encodeURIComponent(msg)}`, true);
      showToast('WhatsApp खोला जा रहा है।');
    });
    el.smsBtn.addEventListener('click', () => {
      const pn = normalizePhone(state.mobileNumber);
      const msg = buildReminderMessage();
      if (pn.status !== 'valid' || !msg) return;
      upsertCurrentRecord('sms');
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      triggerLink(`sms:${pn.smsNumber}${isIOS ? '&' : '?'}body=${encodeURIComponent(msg)}`, false);
      showToast('SMS ऐप खोला जा रहा है।');
    });
    el.callBtn.addEventListener('click', () => {
      const pn = normalizePhone(state.mobileNumber);
      if (pn.status !== 'valid') return;
      triggerLink(`tel:${pn.telNumber}`, false);
      showToast('फोन डायलर खोला जा रहा है...');
    });
    el.pdfBtn.addEventListener('click', handleGenerateReminderPdf);
    el.copyMessageBtn.addEventListener('click', async () => {
      const msg = buildReminderMessage();
      if (!msg) return;
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(msg);
        else {
          const ta = document.createElement('textarea');
          ta.value = msg;
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        }
        el.copyBtnText.textContent = 'कॉपी हो गया';
        showToast('मैसेज कॉपी हो गया।');
        setTimeout(() => { el.copyBtnText.textContent = 'कॉपी करें'; }, 1800);
      } catch (_err) { showToast('कॉपी नहीं हो सका।'); }
    });
    el.saveHistoryBtn.addEventListener('click', () => {
      const rec = upsertCurrentRecord(null);
      if (rec) showToast(`ग्राहक सूची में सेव हुआ (${rec.refNo})।`);
    });

    el.openResetConfirm.addEventListener('click', () => { el.resetConfirmBar.hidden = !el.resetConfirmBar.hidden; });
    el.cancelReset.addEventListener('click', () => { el.resetConfirmBar.hidden = true; });
    el.confirmClearCustomer.addEventListener('click', () => {
      const keptShop = state.shopName || shopProfile.name || '';
      state = createDefaultState(); state.shopName = keptShop;
      syncInputsFromState(); saveDraft(); renderReminderTab(); el.resetConfirmBar.hidden = true;
      showToast('नया ग्राहक फॉर्म तैयार है।');
    });
    el.confirmClearAll.addEventListener('click', () => {
      state = createDefaultState(); state.shopName = '';
      syncInputsFromState(); saveDraft(); renderReminderTab(); el.resetConfirmBar.hidden = true;
      showToast('सारी जानकारी साफ कर दी गई।');
    });

    // ग्राहक सूची व एडिट/डुप्लीकेट
    el.openAddCustomerBtn.addEventListener('click', () => openCustomerEditModal(null));
    el.closeCustomerEditModal.addEventListener('click', closeCustomerEditModal);
    el.cancelCustomerEditBtn.addEventListener('click', closeCustomerEditModal);
    el.customerEditModal.addEventListener('click', (e) => { if (e.target === el.customerEditModal) closeCustomerEditModal(); });
    el.editCustomerMobile.addEventListener('input', (e) => {
      const n = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, '');
      if (n !== e.target.value) e.target.value = n;
      el.duplicateCustomerAlert.hidden = true; allowDuplicateSave = false;
    });
    [el.initGoldInput, el.initSilverInput].forEach((i) => i.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 3); if (c !== e.target.value) e.target.value = c; }));
    el.initCashInput.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 2); if (c !== e.target.value) e.target.value = c; });
    el.openExistingDuplicateBtn.addEventListener('click', () => {
      const id = pendingDuplicateId;
      closeCustomerEditModal();
      if (id) openBalanceModal(id);
    });
    el.proceedDuplicateSaveBtn.addEventListener('click', () => {
      allowDuplicateSave = true;
      el.duplicateCustomerAlert.hidden = true;
      el.customerEditForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    el.customerEditForm.addEventListener('submit', handleSaveCustomerEdit);

    el.historySearch.addEventListener('input', (e) => { historySearchQuery = e.target.value; renderHistory(); });
    el.filterPills.forEach((pill) => pill.addEventListener('click', () => {
      historyFilter = pill.dataset.filter;
      el.filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      renderHistory();
    }));
    el.historyList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'manage-balance') openBalanceModal(id);
      else if (action === 'edit-customer') openCustomerEditModal(id);
      else if (action === 'load') loadRecordIntoForm(id);
      else if (action === 'ask-delete') { confirmDeleteId = id; renderHistory(); }
      else if (action === 'cancel-delete') { confirmDeleteId = null; renderHistory(); }
      else if (action === 'confirm-delete') {
        const deleted = historyRecords.find((r) => r.id === id);
        deletedIdsMap[id] = new Date().toISOString();
        writeJson(STORAGE_KEYS.deletedIds, deletedIdsMap);
        historyRecords = historyRecords.filter((r) => r.id !== id);
        if (state.activeRecordId === id) {
          state.activeRecordId = null; state.refNo = generateRefNo(state.dueDate, true, 'BR');
          saveDraft(); renderReminderTab();
        }
        confirmDeleteId = null;
        saveHistoryLocal();
        logActivity(`ग्राहक हटाया गया: ${(deleted && deleted.customerName) || 'बिना नाम'}`);
        renderHistory();
        showToast('ग्राहक हटा दिया गया।');
      }
    });

    // खाता बही / बकाया मोडल
    el.closeBalanceModal.addEventListener('click', closeBalanceModal);
    el.balanceModal.addEventListener('click', (e) => { if (e.target === el.balanceModal) closeBalanceModal(); });
    el.balModeBtns.forEach((b) => b.addEventListener('click', () => { balanceMode = b.dataset.mode; el.balanceError.hidden = true; renderBalanceModalState(); }));
    el.fillFullDueBtn.addEventListener('click', () => {
      const rec = historyRecords.find((r) => r.id === balanceCustomerId);
      if (!rec) return;
      const cur = getRecordSignedBalance(rec);
      el.balGoldInput.value = cur.gold > 0 ? amountToInputStr(cur.gold, 3) : '';
      el.balSilverInput.value = cur.silver > 0 ? amountToInputStr(cur.silver, 3) : '';
      el.balCashInput.value = cur.cash > 0 ? amountToInputStr(cur.cash, 2) : '';
      updateBalancePreview();
    });
    [el.balGoldInput, el.balSilverInput].forEach((i) => i.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 3); if (c !== e.target.value) e.target.value = c; updateBalancePreview(); }));
    el.balCashInput.addEventListener('input', (e) => { const c = sanitizeDecimalInput(e.target.value, 2); if (c !== e.target.value) e.target.value = c; updateBalancePreview(); });
    el.balanceForm.addEventListener('submit', handleBalanceSubmit);
    el.undoLastTxBtn.addEventListener('click', handleUndoLastTransaction);
    el.downloadLedgerPdfBtn.addEventListener('click', () => {
      const rec = historyRecords.find((r) => r.id === balanceCustomerId);
      if (rec) handleGenerateLedgerPdf(rec);
    });
    el.openLastReceiptBtn.addEventListener('click', () => {
      const rec = historyRecords.find((r) => r.id === balanceCustomerId);
      const tx = rec && (rec.transactions || []).find((t) => t.id === lastDepositTxId);
      if (rec && tx) handleGenerateDepositReceipt(rec, tx);
    });
    el.ledgerList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-receipt-tx]');
      if (!btn) return;
      const rec = historyRecords.find((r) => r.id === balanceCustomerId);
      const tx = rec && (rec.transactions || []).find((t) => t.id === btn.dataset.receiptTx);
      if (rec && tx) handleGenerateDepositReceipt(rec, tx);
    });

    // महीने की रिपोर्ट
    el.reportMonthInput.addEventListener('input', renderReports);

    // दुकान प्रोफाइल
    el.profileShopPhone.addEventListener('input', (e) => { const n = normalizeDigits(e.target.value).replace(/[^\d+\s-]/g, ''); if (n !== e.target.value) e.target.value = n; });
    const openShopEdit = () => { isEditingShopProfile = true; syncShopProfileInputs(); setTimeout(() => el.profileShopName.focus(), 50); };
    el.editShopProfileBtn.addEventListener('click', openShopEdit);
    el.editShopProfileBigBtn.addEventListener('click', openShopEdit);
    el.cancelShopEditBtn.addEventListener('click', () => { isEditingShopProfile = false; syncShopProfileInputs(); });
    el.saveShopProfileBtn.addEventListener('click', () => {
      shopProfile = { name: el.profileShopName.value.trim(), phone: el.profileShopPhone.value.trim(), address: el.profileShopAddress.value.trim() };
      isEditingShopProfile = false;
      saveShopProfileLocal(true);
      logActivity(`दुकान की जानकारी अपडेट हुई: ${shopProfile.name || '—'}`);
      renderReminderTab();
      showToast('दुकान की जानकारी अपडेट हो गई।');
    });

    // PIN लॉक
    el.savePinBtn.addEventListener('click', async () => {
      const cur = normalizeDigits(el.currentPinInput.value).trim();
      const np = normalizeDigits(el.newPinInput.value).trim();
      const cp = normalizeDigits(el.confirmPinInput.value).trim();
      el.pinFeedback.classList.remove('is-error', 'is-valid');
      if (pinRecord && (await hashPin(cur, pinRecord.salt)) !== pinRecord.hash) {
        el.pinFeedback.textContent = 'मौजूदा PIN गलत है।'; el.pinFeedback.classList.add('is-error'); return;
      }
      if (!/^\d{4,6}$/.test(np)) { el.pinFeedback.textContent = '4 से 6 अंकों का PIN दर्ज करें।'; el.pinFeedback.classList.add('is-error'); return; }
      if (np !== cp) { el.pinFeedback.textContent = 'दोनों बार एक जैसा PIN डालें।'; el.pinFeedback.classList.add('is-error'); return; }
      const salt = generateSaltHex();
      pinRecord = { salt, hash: await hashPin(np, salt) };
      writeJson(STORAGE_KEYS.pin, pinRecord);
      el.currentPinInput.value = ''; el.newPinInput.value = ''; el.confirmPinInput.value = '';
      el.pinFeedback.textContent = 'सुरक्षा PIN चालू हो गया है।'; el.pinFeedback.classList.add('is-valid');
      renderPinSettingsUI(); resetInactivityTimer(); logActivity('सुरक्षा PIN सेट/अपडेट किया गया।'); scheduleCloudPush(); showToast('PIN सेव हो गया।');
    });
    el.removePinBtn.addEventListener('click', async () => {
      if (!pinRecord) return;
      if ((await hashPin(normalizeDigits(el.currentPinInput.value).trim(), pinRecord.salt)) !== pinRecord.hash) {
        el.pinFeedback.textContent = 'मौजूदा PIN गलत है।'; el.pinFeedback.classList.add('is-error'); return;
      }
      pinRecord = null; try { window.localStorage.removeItem(STORAGE_KEYS.pin); } catch (_e) {}
      el.currentPinInput.value = ''; el.pinFeedback.textContent = 'सुरक्षा PIN हटा दिया गया।'; el.pinFeedback.classList.add('is-valid');
      renderPinSettingsUI(); clearTimeout(idleTimer); logActivity('सुरक्षा PIN हटाया गया।'); scheduleCloudPush(); showToast('PIN हटा दिया गया।');
    });
    el.autoLockTimeoutSelect.addEventListener('change', (e) => {
      securityPrefs.autoLockMinutes = Number(e.target.value) || 0;
      writeJson(STORAGE_KEYS.securityPrefs, securityPrefs);
      resetInactivityTimer();
      showToast(securityPrefs.autoLockMinutes > 0
        ? `${securityPrefs.autoLockMinutes} मिनट निष्क्रिय रहने पर ऐप लॉक होगा।`
        : 'ऑटो इनएक्टिविटी लॉक बंद किया गया।');
    });
    el.lockOnReturnCheck.addEventListener('change', (e) => {
      securityPrefs.lockOnReturn = Boolean(e.target.checked);
      writeJson(STORAGE_KEYS.securityPrefs, securityPrefs);
      showToast(securityPrefs.lockOnReturn
        ? 'बैकग्राउंड से लौटने पर PIN मांगा जाएगा।'
        : 'बैकग्राउंड लॉक बंद किया गया।');
    });
    el.lockAppBtn.addEventListener('click', () => lockApp());
    el.lockNowHeaderBtn.addEventListener('click', () => lockApp());
    el.unlockPinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!pinRecord) return unlockApp();
      const entered = normalizeDigits(el.unlockPinInput.value).trim();
      if ((await hashPin(entered, pinRecord.salt)) === pinRecord.hash) unlockApp();
      else { el.unlockPinError.textContent = 'गलत PIN — फिर कोशिश करें।'; el.unlockPinError.hidden = false; el.unlockPinInput.value = ''; el.unlockPinInput.focus(); }
    });

    // यूजर एक्टिविटी से इनएक्टिविटी लॉक टाइमर रीसेट करें
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((evt) => {
      document.addEventListener(evt, () => {
        if (pinRecord && el.pinLockOverlay.hidden) resetInactivityTimer();
      }, { passive: true });
    });

    // Vercel क्लाउड सिंक व नोटिस पट्टी
    el.goToSyncSetupBtn.addEventListener('click', () => {
      switchTab('settings');
      setTimeout(() => el.cloudShopCodeInput.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    });
    el.dismissSyncNoticeBtn.addEventListener('click', () => {
      writeJson(STORAGE_KEYS.syncNoticeDismissed, true);
      el.localSyncNoticeBar.hidden = true;
    });
    el.connectCloudBtn.addEventListener('click', async () => {
      if (!window.BakayaCloudSync) return;
      const shopCode = window.BakayaCloudSync.sanitizeShopCode(el.cloudShopCodeInput.value);
      const secret = el.cloudSecretInput.value.trim();
      if (shopCode.length < 3) {
        showToast('कृपया कम से कम 3 अक्षरों का दुकान कोड लिखें (जैसे: ramshop-8472)।');
        return;
      }
      writeJson(STORAGE_KEYS.syncManualOff, false);
      window.BakayaCloudSync.saveConfig({ provider: 'vercel', shopCode, secret, lastSyncAt: '' });
      el.cloudShopCodeInput.value = shopCode;
      renderCloudStatusUI();
      await pushToCloud(false);
    });
    el.pushCloudBtn.addEventListener('click', () => pushToCloud(false));
    el.pullCloudBtn.addEventListener('click', () => pullFromCloud(false));
    el.disconnectCloudBtn.addEventListener('click', () => {
      if (!window.BakayaCloudSync) return;
      writeJson(STORAGE_KEYS.syncManualOff, true);
      window.BakayaCloudSync.clearConfig();
      el.cloudShopCodeInput.value = '';
      el.cloudSecretInput.value = '';
      renderCloudStatusUI();
      showToast('ऑनलाइन सिंक बंद किया गया।');
    });
    window.addEventListener('online', () => { renderCloudStatusUI(); pushToCloud(true); });
    window.addEventListener('offline', renderCloudStatusUI);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        hiddenAtMs = Date.now();
        clearTimeout(idleTimer);
      } else if (document.visibilityState === 'visible') {
        const awayMs = hiddenAtMs ? (Date.now() - hiddenAtMs) : 0;
        const mins = Number(securityPrefs.autoLockMinutes) || 0;
        if (pinRecord && el.pinLockOverlay.hidden) {
          if (securityPrefs.lockOnReturn && awayMs >= 2000) {
            lockApp();
          } else if (mins > 0 && awayMs >= mins * 60 * 1000) {
            lockApp('लंबे समय बाद लौटने पर कृपया PIN दर्ज करें।');
          } else {
            resetInactivityTimer();
          }
        }
        pullFromCloud(true);
      }
    });

    // बैकअप (JSON, WhatsApp शेयर, दोनों CSV, रीस्टोर प्रीव्यू, ऑटो स्नैपशॉट)
    el.exportBackupBtn.addEventListener('click', handleExportJsonBackup);
    el.shareBackupBtn.addEventListener('click', handleShareJsonBackup);
    el.exportCsvBtn.addEventListener('click', handleExportCsvBackup);
    el.exportTxCsvBtn.addEventListener('click', handleExportTransactionsCsv);
    el.importBackupInput.addEventListener('change', (e) => { if (e.target.files && e.target.files[0]) handleImportJsonBackup(e.target.files[0]); });
    el.confirmRestoreMergeBtn.addEventListener('click', () => applyRestorePayload('merge'));
    el.confirmRestoreReplaceBtn.addEventListener('click', () => applyRestorePayload('replace'));
    el.cancelRestoreBtn.addEventListener('click', () => {
      pendingRestorePayload = null;
      el.restorePreviewBox.hidden = true;
    });
    el.autoSnapshotsList.addEventListener('click', (e) => {
      const dlBtn = e.target.closest('button[data-download-snapshot]');
      const rsBtn = e.target.closest('button[data-restore-date]');
      const list = readJson(STORAGE_KEYS.snapshots, []);
      if (dlBtn) {
        const snap = Array.isArray(list) ? list.find((s) => s.date === dlBtn.dataset.downloadSnapshot) : null;
        if (!snap) return;
        const payload = {
          app: 'bakaya-reminder-khata',
          version: 5,
          exportedAt: snap.savedAt || new Date().toISOString(),
          shopProfile: snap.shopProfile || shopProfile,
          refSeq: snap.refSeq || {},
          records: snap.records || [],
          activityLogs
        };
        downloadFileBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `bakaya-auto-${snap.date}.json`);
        markBackupCompleted(`ऑटो बैकअप डाउनलोड (${formatDateDDMMYYYY(snap.date)})`);
        showToast('ऑटो बैकअप फाइल डाउनलोड हो गई।');
        return;
      }
      if (!rsBtn) return;
      const snap = Array.isArray(list) ? list.find((s) => s.date === rsBtn.dataset.restoreDate) : null;
      if (!snap || !Array.isArray(snap.records)) return;
      pendingRestorePayload = {
        exportedAt: snap.savedAt || '',
        shopProfile: snap.shopProfile || {},
        refSeq: snap.refSeq || {},
        records: snap.records
      };
      const txCount = countTotalTransactions(snap.records);
      el.restorePreviewText.textContent = `ऑटो बैकअप (${formatDateDDMMYYYY(snap.date)}): ${snap.records.length} ग्राहक • ${txCount} लेनदेन। आप कैसे रीस्टोर करना चाहते हैं?`;
      el.restorePreviewBox.hidden = false;
      el.restorePreviewBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // होम स्क्रीन इंस्टॉल (iPhone / Android)
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      renderInstallUI();
    });
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      renderInstallUI();
      showToast('बकाया रिमाइंडर होम स्क्रीन पर जुड़ गया!');
    });
    el.bannerInstallBtn.addEventListener('click', triggerInstallFlow);
    el.openInstallGuideBtn.addEventListener('click', triggerInstallFlow);
    el.showIosStepsBtn.addEventListener('click', openIosInstallModal);
    el.dismissInstallBannerBtn.addEventListener('click', () => {
      writeJson(STORAGE_KEYS.installDismissed, true);
      el.installBanner.hidden = true;
    });
    el.closeIosInstallModal.addEventListener('click', closeIosInstallModal);
    el.doneIosInstallBtn.addEventListener('click', closeIosInstallModal);
    el.iosInstallModal.addEventListener('click', (e) => { if (e.target === el.iosInstallModal) closeIosInstallModal(); });

    // PDF मोडल
    el.closePdfModal.addEventListener('click', () => { el.pdfModal.hidden = true; document.body.style.overflow = ''; });
    el.downloadPdfBtn.addEventListener('click', () => { if (currentPdf) { downloadPdfData(currentPdf); showToast('PDF डाउनलोड शुरू हो गया।'); } });
    el.sharePdfBtn.addEventListener('click', async () => {
      if (!currentPdf || !currentPdf.file || !navigator.share) return;
      try { await navigator.share({ files: [currentPdf.file], title: 'बकाया रिमाइंडर' }); } catch (_e) {}
    });
    el.pdfModal.addEventListener('click', (e) => { if (e.target === el.pdfModal) { el.pdfModal.hidden = true; document.body.style.overflow = ''; } });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el.pdfModal.hidden) { el.pdfModal.hidden = true; document.body.style.overflow = ''; }
      else if (!el.iosInstallModal.hidden) closeIosInstallModal();
      else if (!el.customerEditModal.hidden) closeCustomerEditModal();
      else if (!el.balanceModal.hidden) closeBalanceModal();
    });
  }

  function isStandaloneApp() {
    return Boolean(
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  }

  function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function renderInstallUI() {
    const standalone = isStandaloneApp();
    if (el.installStatusBadge) {
      el.installStatusBadge.textContent = standalone ? 'इंस्टॉल है' : 'वेब मोड';
      el.installStatusBadge.classList.toggle('is-active', standalone);
    }
    const dismissed = Boolean(readJson(STORAGE_KEYS.installDismissed, false));
    if (el.installBanner) {
      const showMobileBanner = !standalone && !dismissed && (isIOSDevice() || Boolean(deferredInstallPrompt));
      el.installBanner.hidden = !showMobileBanner;
    }
  }

  function openIosInstallModal() {
    el.iosInstallModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeIosInstallModal() {
    el.iosInstallModal.hidden = true;
    document.body.style.overflow = '';
  }

  async function triggerInstallFlow() {
    if (isStandaloneApp()) {
      showToast('यह ऐप पहले से आपके होम स्क्रीन पर जुड़ा है।');
      return;
    }
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_err) {}
      deferredInstallPrompt = null;
      renderInstallUI();
      return;
    }
    openIosInstallModal();
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost') return;
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }

  loadAllLocalData();
  if (pinRecord) lockApp();
  syncInputsFromState();
  syncShopProfileInputs();
  bindEvents();
  renderReminderTab();
  renderHistory();
  renderReports();
  renderPinSettingsUI();
  renderCloudStatusUI();
  renderAutoSnapshots();
  renderBackupStatus();
  renderActivityLog();
  renderInstallUI();
  registerServiceWorker();
  refreshServerSyncStatus();
  if (pinRecord) {
    // लॉक रहते हुए टाइमर बंद रहेगा, अनलॉक पर शुरू होगा
  }
  // ऐप खुलते ही यदि क्लाउड सिंक कनेक्टेड हो तो ताज़ा डेटा और PIN लाएं
  if (navigator.onLine && window.BakayaCloudSync && window.BakayaCloudSync.isConfigured(window.BakayaCloudSync.loadConfig())) {
    pullFromCloud(true);
  }
})();
