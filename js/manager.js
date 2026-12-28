const gate = document.getElementById('manager-gate');
const managerLoading = document.getElementById('manager-loading');
const managerLoadingMessage = document.getElementById('manager-loading-message');
const managerLoadingRetry = document.getElementById('manager-loading-retry');
const dashboard = document.getElementById('manager-dashboard');
const ordersEl = document.getElementById('manager-orders');
const statsEl = document.getElementById('manager-stats');
const statusEl = document.getElementById('manager-status');
const managerHeader = document.getElementById('manager-header');
const managerHead = document.getElementById('manager-head');
const searchInput = document.getElementById('manager-search');
const documentViewer = document.getElementById('manager-document-viewer');
const documentViewerContent = document.getElementById('manager-document-viewer-content');
const managerPhoneForm = document.getElementById('manager-phone-form');
const managerCodeForm = document.getElementById('manager-code-form');
const managerPhoneInput = document.getElementById('manager-phone');
const managerCodeInput = document.getElementById('manager-code');
const managerLoginStatus = document.getElementById('manager-login-status');
const clearTestsButton = document.getElementById('manager-clear-tests');
const testBakaiButton = document.getElementById('manager-test-bakai');
const testTelegramButton = document.getElementById('manager-test-telegram');
const testSmsButton = document.getElementById('manager-test-sms');
const manualRentalOpenButton = document.getElementById('manager-manual-rental-open');
const manualRentalPanel = document.getElementById('manager-manual-rental-panel');
const manualRentalCloseButton = document.getElementById('manager-manual-rental-close');
const manualRentalForm = document.getElementById('manager-manual-rental-form');
const manualRentalLaptop = document.getElementById('manager-manual-rental-laptop');
const manualRentalAddLaptop = document.getElementById('manager-manual-rental-add-laptop');
const manualRentalItems = document.getElementById('manager-manual-rental-items');
const salesOpenButton = document.getElementById('manager-sales-open');
const sidebarSalesButton = document.getElementById('manager-sidebar-sales');
const salesPanel = document.getElementById('manager-sales-panel');
const salesCloseButton = document.getElementById('manager-sales-close');
const salesList = document.getElementById('manager-sales-list');
const clearTestOrdersButton = document.getElementById('manager-clear-test-orders');
const bakaiCheck = document.getElementById('manager-bakai-check');
const returnAlert = document.getElementById('manager-return-alert');
const catalogOpenButton = document.getElementById('manager-catalog-open');
const sidebarCatalogButton = document.getElementById('manager-sidebar-catalog');
const catalogPanel = document.getElementById('manager-catalog-panel');
const catalogCloseButton = document.getElementById('manager-catalog-close');
const catalogForm = document.getElementById('manager-catalog-form');
const catalogList = document.getElementById('manager-catalog-list');
const catalogResetButton = document.getElementById('manager-catalog-reset');
const promoPanel = document.getElementById('manager-promo-panel');
const promoOpenButton = document.querySelector('[data-open-promos]');
const promoCloseButton = document.getElementById('manager-promo-close');
const promoForm = document.getElementById('manager-promo-form');
const promoList = document.getElementById('manager-promo-list');
const b2bPanel = document.getElementById('manager-b2b-panel');
const b2bOpenButton = document.querySelector('[data-open-b2b]');
const b2bCloseButton = document.getElementById('manager-b2b-close');
const helpPanel = document.getElementById('manager-help-panel');
const archaGuideMarkup = `<section class="manager-archa-guide" data-archa-guide aria-labelledby="manager-archa-guide-title"><p class="cabinet-eyebrow">ARCHA POINT · ПОЛНАЯ ПАМЯТКА</p><h2 id="manager-archa-guide-title">Коды, выдача и возврат без путаницы</h2><div class="manager-archa-guide-grid"><article><h3>1. Три кода — три задачи</h3><dl><dt>Штрихкод отправления</dt><dd>6 цифр, придумывает менеджер. Нужен только курьеру для действия «Закладка». Вносится в ArchaPoint и Rentop. Не отправляется клиенту.</dd><dt>PIN / код открытия</dt><dd>Генерирует ArchaPoint во вкладке «Дополнительно». Для выдачи его вводит клиент, для возврата — клиент на экране «Оставить заказ».</dd><dt>Номер отправления</dt><dd>Служебный номер карточки ArchaPoint. Нужен для поиска и сверки, не открывает ячейку.</dd></dl></article><article><h3>2. Выдача клиенту</h3><ol><li>Подтвердить оплату, сверить комплект и точку.</li><li>Создать B2C «Интернет-магазин → Постамат»; сумма 0/пусто.</li><li>Добавить 1 место, придумать свободный штрихкод из 6 цифр и сохранить его в Rentop.</li><li>Курьер: авторизация → «Закладка» → штрихкод → комплект → закрыть ячейку.</li><li>Только после этого отметить закладку в Rentop. PIN клиенту — только после фактической закладки.</li></ol></article><article><h3>3. Возврат клиентом</h3><ol><li>Создать C2P «Терминал → Адрес» на Rentop. В «Места» — возвратный штрихкод из 6 цифр.</li><li>Во вкладке «Дополнительно» взять код открытия и отправить клиенту через Rentop.</li><li>Клиент загружает видео, выбирает «Оставить заказ», вводит именно PIN, кладёт комплект и подтверждает закладку в кабинете Rentop.</li><li>Аренда не завершается: менеджер принимает видео, забирает ноутбук, осматривает и только потом завершает.</li></ol></article><article><h3>4. Забор сторонним курьером</h3><p>Яндекс или другой курьер не получает PIN возврата и не входит в ARCHA POINT как Rentop. Сначала авторизованный сотрудник Rentop забирает комплект из ячейки; затем передаёт его стороннему курьеру. В Rentop сохраните номер заказа и данные курьера.</p><p><b>Если код или терминал не работает:</b> не создавайте дубль. Проверьте статус «Норма», карточку отправления, вкладку «Дополнительно» и синхронизацию ArchaPoint.</p></article></div></section>`;
if (helpPanel && !helpPanel.querySelector('[data-archa-guide]')) helpPanel.insertAdjacentHTML('beforeend', archaGuideMarkup);
const helpOpenButton = document.querySelector('[data-open-help]');
const helpCloseButton = document.getElementById('manager-help-close');
const financePanel = document.getElementById('manager-finance-panel');
const financeOpenButton = document.getElementById('manager-finance-open');
const financeCloseButton = document.getElementById('manager-finance-close');
const financeSummary = document.getElementById('manager-finance-summary');
const financeList = document.getElementById('manager-finance-list');
const financeCustomForm = document.getElementById('manager-finance-custom');
const financeFromInput = document.getElementById('manager-finance-from');
const financeToInput = document.getElementById('manager-finance-to');
const financeExportButton = document.getElementById('manager-finance-export');
const mobileNavToggle = document.getElementById('manager-mobile-nav-toggle');
const mobileNavClose = document.getElementById('manager-mobile-nav-close');
const mobileNavBackdrop = document.getElementById('manager-mobile-nav-backdrop');
const managerSidebar = document.getElementById('manager-sidebar');
const replacementPicker = document.getElementById('manager-replacement-picker');
const replacementPickerSearch = document.getElementById('manager-replacement-picker-search');
const replacementPickerFilters = document.getElementById('manager-replacement-picker-filters');
const replacementPickerFilterSelect = document.getElementById('manager-replacement-picker-filter-select');
const replacementPickerList = document.getElementById('manager-replacement-picker-list');
const replacementPickerConfirm = document.getElementById('manager-replacement-picker-confirm');
const b2bList = document.getElementById('manager-b2b-list');
const refreshButton = document.getElementById('manager-refresh');
let orders = [];
const archiveSelection = new Set();
let archiveSelectionMode = false;
let archiveRevision = 0;
const archiveEligibleStatuses = new Set(['draft', 'pending_review', 'awaiting_payment', 'cancelled', 'rejected']);
const isArchivedOrder = order => Boolean(order.manager_archived_at) && archiveEligibleStatuses.has(order.status) && !order.rental_started_at && !order.reservation_paid_at && !(order.payments || []).some(payment => payment.status === 'paid');
const canSelectForArchive = order => archiveEligibleStatuses.has(order.status) && !order.rental_started_at && !order.reservation_paid_at && !(order.payments || []).some(payment => payment.status === 'paid');
let rentableLaptops = [];
let catalogLaptops = [];
let managerPromos = [];
let b2bLeads = [];
let laptopSales = [];
// The queue opens on work that still needs attention. Historical orders stay
// available through “Все”, “Завершённые аренды” and “Отменённые”.
let filter = 'new';
let pendingManagerPhone = '';
let isChiefAdmin = false;
let mobileNavScrollY = 0;
let mobileOrderScrollY = 0;
let mobileOrderStartAtTop = false;
let activeLoad = null;
const transientOrderMessages = new Map();
let openOrderDetails = new Set();

function setManagerAccessUi(isAuthenticated) {
  document.body.classList.toggle('is-manager-authenticated', isAuthenticated);
  if (managerSidebar) managerSidebar.hidden = !isAuthenticated;
  if (managerHeader) managerHeader.hidden = !isAuthenticated;
  if (managerHead) managerHead.hidden = !isAuthenticated;
  if (!isAuthenticated) setMobileNav(false);
}

// Static HTML is deliberately restricted. Only a successful protected API
// response may reveal the navigation, search and working queue.
new MutationObserver(() => {
  if (!gate.hidden) setManagerAccessUi(false);
  else if (!dashboard.hidden) setManagerAccessUi(true);
  else setManagerAccessUi(false);
}).observe(gate, { attributes:true, attributeFilter:['hidden'] });
new MutationObserver(() => {
  if (!dashboard.hidden && gate.hidden) setManagerAccessUi(true);
}).observe(dashboard, { attributes:true, attributeFilter:['hidden'] });
let selectedOrderId = '';
const paymentDrafts = new Map();
const openPaymentForms = new Set();
const pendingPaymentOrders = new Set();
const managerCardUi = new Map();
const managerCardDetailsSelectors = ['details.manager-chief-tools:not([data-payment-accounting-correction])', 'details.manager-dossier-tools', 'details.manager-chief-critical:not(.manager-test-tools)', 'details.manager-test-tools'];

function rememberManagerCardUi() {
  ordersEl.querySelectorAll('.manager-order.is-selected').forEach(card => {
    const id = String(card.dataset.managerOrder || '');
    if (!id) return;
    const previous = managerCardUi.get(id) || {};
    const delivery = card.querySelector('[data-delivery-dispatch-mode]');
    const message = card.querySelector('[data-delivery-client-message]');
    const handoff = card.querySelector('[data-handoff-method]');
    const details = { ...(previous.details || {}) };
    managerCardDetailsSelectors.forEach(selector => { const node = card.querySelector(selector); if (node) details[selector] = node.open; });
    managerCardUi.set(id, { ...previous, deliveryMode:delivery?.value ?? previous.deliveryMode, deliveryMessage:message?.value ?? previous.deliveryMessage, handoffMethod:handoff?.value ?? previous.handoffMethod, details });
  });
}

function restoreManagerCardUi() {
  ordersEl.querySelectorAll('.manager-order.is-selected').forEach(card => {
    const state = managerCardUi.get(String(card.dataset.managerOrder || ''));
    if (!state) return;
    const delivery = card.querySelector('[data-delivery-dispatch-mode]');
    if (delivery && state.deliveryMode) delivery.value = state.deliveryMode;
    const message = card.querySelector('[data-delivery-client-message]');
    if (message && state.deliveryMessage != null) message.value = state.deliveryMessage;
    const handoff = card.querySelector('[data-handoff-method]');
    if (handoff && state.handoffMethod) handoff.value = state.handoffMethod;
    managerCardDetailsSelectors.forEach(selector => { const node = card.querySelector(selector); if (node && typeof state.details?.[selector] === 'boolean') node.open = state.details[selector]; });
  });
}
const registryDrafts = new Map();
const manualRentalStartDrafts = new Map();
const paymentCorrectionDrafts = new Map();
const replacementSelections = new Map();
let replacementPickerState = { orderId:'', filter:'all', query:'', selectedId:'' };
let financePeriod = 'month';
let financeFocus = 'all';
let financeView = 'payments';
let financeEntries = [];
let heldDepositEntries = [];
const financeCache = new Map();

const escape = value => String(value || '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[char]));
const date = value => value ? new Intl.DateTimeFormat('ru-RU', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }).format(new Date(value)) : '—';
function notificationLabel(eventType) {
  const type = String(eventType || '');
  if (type === 'customer_sms_documents_accepted') return 'Документы приняты';
  if (type === 'customer_sms_offer_confirmed') return 'Оферта подтверждена';
  if (type.startsWith('customer_sms_invoice_ready_')) return 'QR-счёт подготовлен';
  if (type.startsWith('customer_sms_payment_confirmed_')) return 'Оплата подтверждена';
  if (type.startsWith('customer_sms_extension_rejected_')) return 'Продление отклонено';
  if (type === 'customer_sms_rental_completed') return 'Аренда завершена';
  if (type === 'offer_sms_code_sent_from_cabinet') return 'Код подтверждения оферты';
  if (type === 'rental_exact_deadline_sms_sent_after_pickup') return 'Аренда началась: срок возврата';
  if (type.includes('pickup') && type.includes('code')) return 'Код получения через постамат';
  if (type.includes('return') && type.includes('code')) return 'Код возврата через постамат';
  if (type.includes('return_handoff')) return 'Инструкция по возврату';
  return 'SMS-уведомление клиенту';
}
function notificationHistoryPanel(order) {
  const notifications = (order.notifications || []).slice(0, 8);
  if (!notifications.length) return '';
  return `<details class="manager-section manager-notification-history"><summary><span>История уведомлений</span><small>${notifications.length} SMS</small></summary><div class="manager-notification-list">${notifications.map(event => `<div class="manager-notification-item"><div><strong>✓ ${escape(notificationLabel(event.event_type))}</strong><small>${escape(date(event.created_at))}</small></div><span>Отправлено</span></div>`).join('')}</div></details>`;
}
const calendarDate = value => value ? new Intl.DateTimeFormat('ru-RU', { day:'numeric', month:'short', year:'numeric' }).format(new Date(String(value).includes('T') ? value : `${value}T00:00:00Z`)) : '—';
const paymentBreakdown = payment => {
  const raw = payment?.bank_payload;
  let payload = raw;
  if (typeof raw === 'string') { try { payload = JSON.parse(raw); } catch { payload = {}; } }
  return payload?.breakdown && typeof payload.breakdown === 'object' ? payload.breakdown : {};
};
const rentalIncomeFromPayment = (payment, order) => {
  if (payment?.purpose === 'extension') return Math.max(0, Number(payment.amount || 0));
  const breakdown = paymentBreakdown(payment);
  const statedRental = Number(breakdown.rental_amount);
  if (Number.isFinite(statedRental) && statedRental >= 0) return statedRental;
  const amount = Number(payment?.amount || 0);
  const deposit = Number(breakdown.deposit_amount || 0);
  const delivery = Number(breakdown.delivery_fee || 0);
  return Math.max(0, amount ? amount - deposit - delivery : Number(order?.total_amount || 0));
};
const depositFromPayment = (payment, order) => {
  if (payment?.purpose === 'extension' || payment?.purpose === 'reservation') return 0;
  const statedDeposit = Number(paymentBreakdown(payment).deposit_amount);
  if (Number.isFinite(statedDeposit) && statedDeposit >= 0) return statedDeposit;
  return Number(order?.deposit_amount || 0);
};
const paymentIsInCurrentMonth = payment => {
  const paidAt = new Date(payment?.paid_at || payment?.updated_at || payment?.created_at || 0);
  const now = new Date();
  return !Number.isNaN(paidAt.getTime()) && paidAt.getFullYear() === now.getFullYear() && paidAt.getMonth() === now.getMonth();
};
const bishkekMoment = value => value ? new Intl.DateTimeFormat('ru-RU', { timeZone:'Asia/Bishkek', day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }).format(new Date(value)) : '—';
const rentalDays = order => {
  const stated = Number(order?.rental_days || 0);
  if (Number.isFinite(stated) && stated > 0) return stated;
  const start = Date.parse(`${order?.rental_start_date || ''}T00:00:00Z`);
  const end = Date.parse(`${order?.rental_end_date || ''}T00:00:00Z`);
  return Number.isFinite(start) && Number.isFinite(end) ? Math.max(1, Math.round((end - start) / 86_400_000)) : 0;
};
const pluralDays = count => `${count} ${count % 10 === 1 && count % 100 !== 11 ? 'день' : [2,3,4].includes(count % 10) && ![12,13,14].includes(count % 100) ? 'дня' : 'дней'}`;
const rentalPeriodLabel = order => `${calendarDate(order.rental_start_date)} → ${calendarDate(order.rental_end_date)}${rentalDays(order) ? ` · ${pluralDays(rentalDays(order))}` : ''}`;
const statusLabel = status => ({ draft:'Черновик — ждём документы', pending_review:'Проверка документов', awaiting_payment:'Ожидает оплаты', payment_review:'Проверка оплаты', reserved:'Забронировано · ждём доплату', confirmed:'Оплата подтверждена', awaiting_archa_reservation:'Резервируем ячейку', awaiting_locker_loading:'Ожидает закладки', awaiting_pickup:'Готово к получению', issued:'Ожидаем подтверждение', in_use:'Активна', return_requested:'Возврат', awaiting_return_reservation:'Резервируем возврат', awaiting_return_dropoff:'Ожидаем возврат в ячейку', awaiting_return_collection:'Ожидаем физический возврат', returned:'Проверка возврата', completed:'Завершена', cancelled:'Отменена', rejected:'Отклонена', incident:'Инцидент — требуется решение' }[status] || status || 'Новая');
// A draft remains visually new until a manager starts processing it. Time
// must not silently make an unhandled customer request look less important.
const isFreshOrder = order => order?.status === 'pending_review';
const docLabel = kind => ({ identity:'Документ', identity_front:'Документ — лицевая сторона', identity_back:'Документ — обратная сторона', selfie:'Селфи', supporting:'Подтверждение', issue_video:'Видео до получения', return_video:'Видео возврата', archa_return_qr:'QR-код возврата ARCHA POINT', benefit_proof:'Льготный документ', payment_receipt:'Чек резервной оплаты' }[kind] || 'Документ');
const benefitLabel = kind => ({ student:'Студент', pensioner:'Пенсионер', disability:'Инвалидность / ОВЗ' }[kind] || kind);
const archaLocations = ['Bishkek Park — Киевская улица, 148, этаж B2','Гипермаркет «Азия» — ул. Максима Горького, 1/2а','ТЦ DK — ул. Нуркамала Жетикашкаевой, 29','ТРЦ Tommi Mall — ул. Аалы Токомбаева, 17/2'];
const deliveryLabel = order => order.delivery_type === 'arca_locker' ? 'ARCHA POINT 24/7' : order.delivery_type === 'delivery' ? 'Доставка курьером' : order.delivery_type === 'pickup' ? 'Самовывоз по согласованию' : 'Уточняется';
const nextAction = order => {
  if (order.status === 'pending_review') return { next:'awaiting_payment', label:'Подтвердить сверку и перейти к выставлению оплаты' };
  return null;
};

function bishkekIsoDate(value = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Bishkek', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(value);
  const map = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}
function moveIsoDate(value, { days = 0, months = 0 } = {}) {
  const dateValue = new Date(`${value}T00:00:00Z`);
  if (months) dateValue.setUTCMonth(dateValue.getUTCMonth() + months);
  if (days) dateValue.setUTCDate(dateValue.getUTCDate() + days);
  return dateValue.toISOString().slice(0, 10);
}
function periodRange(period) {
  const today = bishkekIsoDate();
  const current = new Date(`${today}T00:00:00Z`);
  const monthStart = `${current.getUTCFullYear()}-${String(current.getUTCMonth() + 1).padStart(2, '0')}-01`;
  if (period === 'week') return { from:moveIsoDate(today, { days:-6 }), to:today };
  if (period === 'previous_month') { const previous = moveIsoDate(monthStart, { months:-1 }); return { from:previous.slice(0, 8) + '01', to:moveIsoDate(monthStart, { days:-1 }) }; }
  if (period === 'quarter') { const quarterMonth = Math.floor(current.getUTCMonth() / 3) * 3; return { from:`${current.getUTCFullYear()}-${String(quarterMonth + 1).padStart(2, '0')}-01`, to:today }; }
  if (period === 'half_year') return { from:moveIsoDate(monthStart, { months:-5 }), to:today };
  if (period === 'year') return { from:`${current.getUTCFullYear()}-01-01`, to:today };
  return { from:monthStart, to:today };
}
async function financeApi(from, to) {
  const response = await fetch(`/api/manager?finance=1&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&refresh=${Date.now()}`, { credentials:'same-origin', cache:'no-store' });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || 'Не удалось подготовить финансовый отчёт.');
  return data;
}
function renderFinanceReport(entries = financeEntries, period = financePeriod, focus = financeFocus) {
  if (financeView === 'held_deposits') { renderHeldDepositsReport(); return; }
  financePeriod = period;
  financeFocus = focus;
  const selected = focus === 'revenue' ? entries.filter(entry => Number(entry.rental_amount || 0) > 0) : focus === 'deposits' ? entries.filter(entry => Number(entry.deposit_amount || 0) > 0) : entries;
  const revenue = selected.reduce((sum, entry) => sum + Number(entry.rental_amount || 0), 0);
  const deposits = selected.reduce((sum, entry) => sum + Number(entry.deposit_amount || 0), 0);
  const title = focus === 'revenue' ? 'Поступления от аренды' : focus === 'deposits' ? 'Поступления залогов' : 'Все подтверждённые поступления';
  const titleEl = document.getElementById('manager-finance-title');
  if (titleEl) titleEl.textContent = title;
  financePanel?.querySelectorAll('[data-finance-period]').forEach(button => button.classList.toggle('is-active', button.dataset.financePeriod === period));
  if (financeSummary) financeSummary.innerHTML = `<article><span>Операций</span><strong>${selected.length}</strong></article><article><span>Выручка от аренды</span><strong>${revenue.toLocaleString('ru-RU')} сом</strong></article><article><span>Залоговые средства</span><strong>${deposits.toLocaleString('ru-RU')} сом</strong></article>`;
  if (financeList) financeList.innerHTML = selected.length ? selected.map(entry => {
    const details = [`Аренда ${Number(entry.rental_amount || 0).toLocaleString('ru-RU')} сом`, Number(entry.deposit_amount || 0) ? `залог ${Number(entry.deposit_amount).toLocaleString('ru-RU')} сом` : '', Number(entry.delivery_amount || 0) ? `доставка ${Number(entry.delivery_amount).toLocaleString('ru-RU')} сом` : '', bishkekMoment(entry.paid_at)].filter(Boolean).join(' · ');
    return `<article class="manager-finance-row"><div><strong>${escape(entry.laptop_title || 'Ноутбук Rentop')} · заявка ${escape(entry.order_reference || '')}</strong><span>${escape(entry.customer_name || 'Клиент')} · ${escape(entry.customer_phone || 'номер не указан')}<br>${escape(details)}</span></div><b>${Number(entry.amount || 0).toLocaleString('ru-RU')} сом</b></article>`;
  }).join('') : '<p class="manager-empty">Подтверждённых поступлений за этот период нет.</p>';
}
function renderHeldDepositsReport() {
  const total = heldDepositEntries.reduce((sum, entry) => sum + Number(entry.deposit_amount || 0), 0);
  const titleEl = document.getElementById('manager-finance-title');
  if (titleEl) titleEl.textContent = 'Залоговые средства на удержании';
  financePanel?.querySelectorAll('[data-finance-period]').forEach(button => button.classList.remove('is-active'));
  if (financeCustomForm) financeCustomForm.hidden = true;
  if (financeSummary) financeSummary.innerHTML = `<article><span>Активных залогов</span><strong>${heldDepositEntries.length}</strong></article><article><span>Удерживается сейчас</span><strong>${total.toLocaleString('ru-RU')} сом</strong></article><article><span>Возврат</span><strong>после приёмки</strong></article>`;
  if (financeList) financeList.innerHTML = heldDepositEntries.length ? heldDepositEntries.map(entry => `<article class="manager-finance-row"><div><strong>${escape(entry.laptop_title)} · заявка ${escape(entry.order_reference)}</strong><span>${escape(entry.customer_name)} · ${escape(entry.customer_phone || 'номер не указан')}<br>Залог внесён ${escape(bishkekMoment(entry.paid_at))} · статус: ${escape(statusLabel(entry.order_status))}${entry.rental_end_date ? ` · возврат по плану ${escape(calendarDate(entry.rental_end_date))}` : ''}</span></div><b>${Number(entry.deposit_amount || 0).toLocaleString('ru-RU')} сом</b></article>`).join('') : '<p class="manager-empty">Сейчас нет активных аренд с удерживаемым денежным залогом.</p>';
}
async function loadFinanceReport(period = financePeriod, focus = financeFocus, customRange = null) {
  const range = customRange || periodRange(period);
  const cacheKey = `${range.from}:${range.to}`;
  const cached = financeCache.get(cacheKey);
  if (cached && Date.now() - cached.at < 45_000) {
    financeEntries = cached.entries;
    if (financeFromInput) financeFromInput.value = range.from;
    if (financeToInput) financeToInput.value = range.to;
    renderFinanceReport(financeEntries, period, focus);
    return;
  }
  if (financeList) financeList.innerHTML = '<p class="manager-empty">Готовим финансовый отчёт…</p>';
  try {
    const report = await financeApi(range.from, range.to);
    financeEntries = Array.isArray(report.entries) ? report.entries : [];
    financeCache.set(cacheKey, { at:Date.now(), entries:financeEntries });
    if (financeFromInput) financeFromInput.value = report.from || range.from;
    if (financeToInput) financeToInput.value = report.to || range.to;
    renderFinanceReport(financeEntries, period, focus);
  } catch (error) {
    if (financeList) financeList.innerHTML = `<p class="manager-empty">${escape(error.message)}</p>`;
  }
}
function downloadFinanceCsv() {
  if (!financeEntries.length) { statusEl.textContent = 'За выбранный период нет подтверждённых поступлений для выгрузки.'; return; }
  const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const rows = [['Дата оплаты','Тип платежа','Заявка','Клиент','Телефон','Ноутбук','Начало аренды','Возврат','Аренда, сом','Залог, сом','Доставка, сом','Всего оплачено, сом'], ...financeEntries.map(entry => [bishkekMoment(entry.paid_at), entry.payment_purpose === 'extension' ? 'Продление' : entry.payment_purpose === 'balance' ? 'Доплата' : 'Аренда', entry.order_reference, entry.customer_name, entry.customer_phone, entry.laptop_title, entry.rental_start_date, entry.rental_end_date, entry.rental_amount, entry.deposit_amount, entry.delivery_amount, entry.amount])];
  const blob = new Blob([`\uFEFF${rows.map(row => row.map(csvCell).join(';')).join('\r\n')}`], { type:'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `rentop-finance-${financeFromInput?.value || 'report'}-${financeToInput?.value || 'report'}.csv`;
  document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(link.href);
}
async function openFinanceReport(focus = 'all') {
  financeView = 'payments';
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = true;
  if (helpPanel) helpPanel.hidden = true;
  if (financePanel) financePanel.hidden = false;
  if (financeCustomForm) financeCustomForm.hidden = financePeriod !== 'custom';
  await loadFinanceReport(financePeriod, focus);
}
function openHeldDepositsReport() {
  financeView = 'held_deposits';
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = true;
  if (helpPanel) helpPanel.hidden = true;
  if (financePanel) financePanel.hidden = false;
  renderHeldDepositsReport();
}

function isCompactManagerViewport() {
  return window.matchMedia('(max-width: 760px)').matches;
}

function setMobileOrderView(open) {
  const body = document.body;
  const root = document.documentElement;
  if (open && isCompactManagerViewport()) {
    if (body.classList.contains('manager-mobile-order-open')) return;
    mobileOrderScrollY = window.scrollY;
    body.classList.add('manager-mobile-order-open');
    root.classList.add('manager-mobile-order-open');
    return;
  }
  if (!body.classList.contains('manager-mobile-order-open') && !root.classList.contains('manager-mobile-order-open')) return;
  body.classList.remove('manager-mobile-order-open');
  root.classList.remove('manager-mobile-order-open');
  body.style.position = '';
  body.style.top = '';
  body.style.width = '';
  body.style.overflow = '';
  window.scrollTo({ top:mobileOrderScrollY, behavior:'auto' });
}

window.addEventListener('resize', () => {
  if (!isCompactManagerViewport()) setMobileOrderView(false);
}, { passive:true });

function closeDocumentViewer() { if (!documentViewer) return; documentViewer.hidden = true; if (documentViewerContent) documentViewerContent.innerHTML = ''; document.body.style.overflow = ''; }
function openDocumentViewer(url, name = 'Документ', contentType = '') { if (!documentViewer || !documentViewerContent || !url) return; const isPdf = contentType === 'application/pdf' || /\.pdf(?:[?#]|$)/i.test(name); const isVideo = contentType.startsWith('video/') || /\.(?:mp4|mov)(?:[?#]|$)/i.test(name); documentViewerContent.innerHTML = isVideo ? `<video controls preload="metadata" src="${escape(url)}">Ваш браузер не поддерживает просмотр видео.</video>` : isPdf ? `<iframe src="${escape(url)}" title="${escape(name)}"></iframe>` : `<img src="${escape(url)}" alt="${escape(name)}">`; documentViewer.hidden = false; document.body.style.overflow = 'hidden'; }
async function api(method = 'GET', payload, include = '') {
  // A CDN or a just-woken function can very occasionally return a successful
  // response before the full dashboard payload is ready. Never treat that as
  // a real empty queue: make one fresh request before changing the screen.
  const attempts = method === 'GET' ? 2 : 1;
  let incompleteResponse = false;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const extra = include ? `&include=${encodeURIComponent(include)}` : '';
    const url = method === 'GET' ? `/api/manager?refresh=${Date.now()}&snapshot=${attempt + 1}${extra}` : '/api/manager';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18_000);
    try {
      const response = await fetch(url, { method, credentials:'same-origin', cache:'no-store', signal:controller.signal, headers:payload ? { 'content-type':'application/json' } : {}, body:payload ? JSON.stringify(payload) : undefined });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const error = new Error(data?.error || 'Не удалось загрузить панель.');
        error.status = response.status;
        throw error;
      }
      if (method !== 'GET' || Array.isArray(data?.orders)) {
        if (method === 'GET' && Array.isArray(data?.heldDeposits)) heldDepositEntries = data.heldDeposits;
        return data;
      }
      incompleteResponse = true;
      if (attempt + 1 < attempts) await new Promise(resolve => window.setTimeout(resolve, 350));
    } catch (error) {
      if (error.name === 'AbortError') throw new Error('Панель не ответила за 18 секунд. Очередь сохранена на экране — повторите обновление позже.');
      if (method === 'GET' && attempt + 1 < attempts && /failed to fetch|networkerror|network request failed/i.test(String(error.message || error))) {
        await new Promise(resolve => window.setTimeout(resolve, 650));
        continue;
      }
      throw error;
    } finally {
      window.clearTimeout(timeout);
    }
  }
  if (incompleteResponse) throw new Error('Сервер вернул ответ без очереди дважды. Ничего не удалено — попробуйте ещё раз через несколько секунд.');
  throw new Error('Не удалось загрузить панель.');
}
async function accountApi(payload) { const response = await fetch('/api/account', { method:'POST', credentials:'same-origin', headers:{ 'content-type':'application/json' }, body:JSON.stringify(payload) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Не удалось выполнить вход.'); return data; }
async function catalogApi(method = 'GET', payload) {
  const response = await fetch(method === 'GET' ? `/api/manager?catalog=1&refresh=${Date.now()}` : '/api/manager', {
    method, credentials:'same-origin', cache:'no-store', headers:payload ? { 'content-type':'application/json' } : {}, body:payload ? JSON.stringify(payload) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Не удалось обновить каталог.');
  return data;
}
function phoneDigits(value) { let digits = String(value || '').replace(/\D/g, ''); if (digits.startsWith('996')) digits = digits.slice(3); if (digits.startsWith('0')) digits = digits.slice(1); return digits.slice(0, 9); }
function normalizePhone(value) { const digits = phoneDigits(value); return digits.length === 9 ? `+996${digits}` : ''; }
function formatPhone(value) { const digits = phoneDigits(value); return `+996${digits ? ` (${digits.slice(0, 3)}${digits.length > 3 ? ')' : ''}${digits.length > 3 ? ` ${digits.slice(3, 5)}` : ''}${digits.length > 5 ? `-${digits.slice(5, 7)}` : ''}${digits.length > 7 ? `-${digits.slice(7, 9)}` : ''}` : ' '}`; }
function loginMessage(text = '', type = '') { if (!managerLoginStatus) return; managerLoginStatus.textContent = text; managerLoginStatus.className = `cabinet-status${type ? ` is-${type}` : ''}`; }
function bakaiMessage(text = '', type = '') { if (!bakaiCheck) return; bakaiCheck.textContent = text; bakaiCheck.className = `manager-bakai-check${type ? ` is-${type}` : ''}`; bakaiCheck.hidden = !text; }

const b2bStatusLabel = status => ({ new:'Новая', contacted:'Связались', proposal_sent:'Предложение отправлено', contract:'Договор / подготовка', closed:'Сделка завершена', lost:'Не состоялась' }[status] || status);
const b2bProfileLabel = profile => ({ office:'Офис и обучение', development:'Разработка', design:'Дизайн / монтаж', mixed:'Разные задачи', other:'Нужна консультация' }[profile] || '—');
function renderB2BManager() {
  if (!b2bList) return;
  if (!b2bLeads.length) { b2bList.innerHTML = '<p class="manager-empty">Корпоративных заявок пока нет.</p>'; return; }
  b2bList.innerHTML = b2bLeads.map(lead => `<article class="manager-b2b-lead"><div class="manager-b2b-top"><div><span>${escape(b2bStatusLabel(lead.status))}</span><h3>${escape(lead.company_name)}</h3><p>${escape(lead.contact_name)} · <a href="https://wa.me/${escape(String(lead.phone || '').replace(/\D/g, ''))}" target="_blank" rel="noopener">${escape(lead.phone)}</a>${lead.email ? ` · ${escape(lead.email)}` : ''}</p></div><strong>${Number(lead.quantity || 0)} шт.</strong></div><div class="manager-b2b-meta"><span>Срок: ${lead.term_months ? `${Number(lead.term_months)} мес.` : 'обсудить'}</span><span>Задачи: ${escape(b2bProfileLabel(lead.device_profile))}</span><span>Получение: ${lead.delivery_preference === 'delivery' ? 'доставка в офис' : lead.delivery_preference === 'pickup' ? 'самовывоз / выдача' : 'обсудить'}</span></div>${lead.comment ? `<p class="manager-b2b-comment">${escape(lead.comment)}</p>` : ''}<label>Статус<select data-b2b-status="${escape(lead.id)}">${['new','contacted','proposal_sent','contract','closed','lost'].map(status => `<option value="${status}" ${lead.status === status ? 'selected' : ''}>${escape(b2bStatusLabel(status))}</option>`).join('')}</select></label><label>Заметка менеджера<textarea data-b2b-note="${escape(lead.id)}" maxlength="2000" placeholder="Цена, наличие, договорённости, дата передачи">${escape(lead.manager_note || '')}</textarea></label><button class="secondary" type="button" data-save-b2b="${escape(lead.id)}">Сохранить B2B-заявку</button><small>Поступила ${escape(date(lead.created_at))}</small></article>`).join('');
}

function catalogField(laptop, ...keys) { for (const key of keys) if (laptop?.[key] !== undefined && laptop?.[key] !== null) return laptop[key]; return ''; }
function catalogPrice(laptop) { return catalogField(laptop, 'price_text', 'priceText') || (laptop.category === 'rent' ? `От ${Number(catalogField(laptop, 'daily_rate', 'dailyRate') || 0).toLocaleString('ru-RU')} сом / день` : 'Цена уточняется'); }
function resetCatalogForm() {
  if (!catalogForm) return;
  catalogForm.reset();
  catalogForm.elements.laptopId.value = '';
  catalogForm.elements.category.value = 'rent';
  catalogForm.elements.badge.value = 'АРЕНДА';
  catalogForm.elements.isVisible.checked = true;
  catalogForm.elements.sortOrder.value = '0';
}
function renderCatalogManager() {
  if (!catalogList) return;
  if (!catalogLaptops.length) { catalogList.innerHTML = '<p class="manager-empty">В каталоге пока нет моделей.</p>'; return; }
  catalogList.innerHTML = catalogLaptops.map(laptop => {
    const visible = laptop.is_visible !== false;
    const image = catalogField(laptop, 'image_url', 'image') || '/assets/catalog-placeholder.svg';
    return `<article class="manager-catalog-item ${visible ? '' : 'is-hidden'}"><img src="${escape(image)}" alt="${escape(laptop.title || 'Ноутбук')}"><div><span>${escape(laptop.category === 'sale' ? 'ПРОДАЖА' : 'АРЕНДА')} · ${visible ? 'видна на сайте' : 'скрыта'}</span><h3>${escape(laptop.title || 'Без названия')}</h3><p>${escape(catalogPrice(laptop))} · ${escape(catalogField(laptop, 'cpu') || '—')} · ${escape(catalogField(laptop, 'ram') || '—')}</p></div><div class="manager-catalog-item-actions"><button type="button" class="secondary" data-catalog-edit="${escape(laptop.id)}">Изменить</button><button type="button" class="${visible ? 'danger' : 'secondary'}" data-catalog-visibility="${escape(laptop.id)}" data-visible="${visible ? '0' : '1'}">${visible ? 'Скрыть' : 'Показать'}</button></div></article>`;
  }).join('');
}
async function loadCatalogManager() {
  const data = await catalogApi();
  catalogLaptops = data.catalog || [];
  renderCatalogManager();
}
function editCatalogLaptop(id) {
  const laptop = catalogLaptops.find(item => String(item.id) === String(id));
  if (!laptop || !catalogForm) return;
  catalogForm.elements.laptopId.value = laptop.id;
  catalogForm.elements.title.value = laptop.title || '';
  catalogForm.elements.category.value = laptop.category || 'rent';
  catalogForm.elements.badge.value = laptop.badge || (laptop.category === 'sale' ? 'ПРОДАЖА' : 'АРЕНДА');
  catalogForm.elements.cpu.value = laptop.cpu || '';
  catalogForm.elements.ram.value = laptop.ram || '';
  catalogForm.elements.storage.value = laptop.storage || '';
  catalogForm.elements.dailyRate.value = catalogField(laptop, 'daily_rate', 'dailyRate') || '';
  catalogForm.elements.priceText.value = catalogField(laptop, 'price_text', 'priceText') || '';
  catalogForm.elements.sortOrder.value = laptop.sort_order || 0;
  catalogForm.elements.description.value = laptop.description || '';
  catalogForm.elements.useCases.value = laptop.use_cases || '';
  catalogForm.elements.isVisible.checked = laptop.is_visible !== false;
  catalogForm.scrollIntoView({ behavior:'smooth', block:'start' });
}

function promoState(promo) {
  if (promo.status === 'redeemed') return 'использован';
  if (promo.status === 'revoked') return 'отозван';
  if (promo.status === 'expired' || new Date(promo.expires_at).getTime() <= Date.now()) return 'истёк';
  return 'активен';
}
function renderPromoManager() {
  if (!promoList) return;
  if (!managerPromos.length) { promoList.innerHTML = '<p class="manager-empty">Пока нет выданных промокодов.</p>'; return; }
  promoList.innerHTML = managerPromos.map(promo => {
    const usable = promo.status === 'issued' && new Date(promo.expires_at).getTime() > Date.now();
    return `<article class="manager-promo-item"><div><strong>${escape(promo.code)}</strong><p>−${Number(promo.discount_percent || 0)}% · ${escape(promo.recipient_phone || 'номер не указан')} · <small>${escape(promoState(promo))}</small></p><p>Выдан ${date(promo.created_at)} · действует до ${date(promo.expires_at)}${promo.redeemed_at ? ` · использован ${date(promo.redeemed_at)}` : ''}</p></div>${usable ? `<button type="button" data-revoke-promo="${escape(promo.id)}">Отозвать</button>` : ''}</article>`;
  }).join('');
}

function renderSalesManager() {
  if (!salesList) return;
  if (!laptopSales.length) { salesList.innerHTML = '<p class="manager-empty">Продаж пока нет. После фиксации выкупа запись появится здесь, а не в истории аренд.</p>'; return; }
  salesList.innerHTML = laptopSales.map(sale => `<article class="manager-promo-item manager-sale-item"><div><strong>${escape(sale.laptop_title || 'Ноутбук Rentop')}</strong><p><b>${Number(sale.sale_amount || 0).toLocaleString('ru-RU')} сом</b> · ${escape(sale.customer_name || 'Клиент')}${sale.customer_phone ? ` · <a href="tel:${escape(sale.customer_phone)}">${escape(sale.customer_phone)}</a>` : ''}</p><p>Продан ${escape(date(sale.sold_at || sale.created_at))} · оплата: ${escape(sale.payment_reference || 'не указана')} · исходная аренда ${escape(String(sale.order_id || '').slice(0, 8).toUpperCase() || '—')}</p>${sale.note ? `<p>${escape(sale.note)}</p>` : ''}</div></article>`).join('');
}

function visibleOrders() {
  const query = String(searchInput?.value || '').trim().toLowerCase();
  const filtered = orders.filter(order => {
    if (order.closing_reason === 'buyout') return false;
    if (query && !`${order.id} ${order.customer_name} ${order.customer_phone} ${order.laptop_title}`.toLowerCase().includes(query)) return false;
    if (filter === 'archive') return isArchivedOrder(order);
    if (isArchivedOrder(order)) return false;
    if (filter === 'new') return ['pending_review','awaiting_payment','payment_review','reserved','confirmed','awaiting_archa_reservation','awaiting_locker_loading','awaiting_pickup'].includes(order.status);
    if (filter === 'drafts') return order.status === 'draft';
    if (filter === 'documents') return !['cancelled','rejected','completed'].includes(order.status) && order.documents.some(document => document.status === 'pending_review');
    if (filter === 'extensions') return order.requests.some(request => ['extension','replacement'].includes(request.kind) && ['open','in_progress'].includes(request.status));
    if (filter === 'loyalty') return order.documents.some(document => document.kind === 'benefit_proof' && document.status === 'pending_review') || order.benefits?.some(benefit => benefit.status === 'pending_review');
    if (filter === 'active') return ['in_use','incident'].includes(order.status);
    if (filter === 'returns') return ['return_requested','awaiting_return_reservation','awaiting_return_dropoff','awaiting_return_collection','returned'].includes(order.status);
    if (filter === 'completed') return order.status === 'completed' && order.closing_reason !== 'buyout';
    if (filter === 'closed') return ['cancelled','rejected'].includes(order.status);
    return true;
  });
  const priority = (order) => {
    if (['pending_review','awaiting_payment','payment_review','reserved','confirmed','awaiting_archa_reservation','awaiting_locker_loading','awaiting_pickup'].includes(order.status)) return 0;
    if (order.status === 'draft') return 3;
    if (['in_use','incident','return_requested','awaiting_return_reservation','awaiting_return_dropoff','awaiting_return_collection','returned'].includes(order.status)) return 1;
    if (order.status === 'completed') return 2;
    if (['cancelled','rejected'].includes(order.status)) return 3;
    return 1;
  };
  return filtered.sort((a, b) => priority(a) - priority(b) || new Date(b.created_at || 0) - new Date(a.created_at || 0));
}

function documentCard(document, orderId) {
  const documentType = document.kind === 'supporting' && document.file_name ? ` · ${escape(document.file_name)}` : '';
  const reviewNote = document.reviewer_note ? ` · ${escape(document.reviewer_note)}` : '';
  const acceptLabel = document.kind === 'benefit_proof' ? 'Подтвердить льготу — 10%' : 'Принять';
  return `<div class="manager-doc"><span>${docLabel(document.kind)}${documentType} · ${document.status === 'pending_review' ? 'на проверке' : document.status}${reviewNote}</span><button class="manager-doc-view" type="button" data-document-view="${document.id}" data-order="${escape(orderId)}" data-document-name="${escape(document.file_name || docLabel(document.kind))}" data-document-type="${escape(document.content_type || '')}">Открыть</button>${document.status === 'pending_review' ? `<button class="accept" data-document="${document.id}" data-status="accepted">${acceptLabel}</button><button class="reject" data-document="${document.id}" data-status="rejected">Отклонить</button>` : ''}</div>`;
}
function lockerInstruction(order) {
  if (order.delivery_type !== 'arca_locker') return '';
  const location = order.locker_address || 'локация не выбрана';
  return `<details class="manager-section manager-notification-history manager-locker-disclosure"><summary><span>Выдача через ARCHA POINT</span><small>4 шага</small></summary><section class="manager-section manager-locker-instruction"><div class="manager-locker-instruction-head"><div><h3>Выдача через ARCHA POINT</h3><p>${escape(location)}</p></div><span>4 шага</span></div><p class="manager-locker-instruction-lead">Rentop фиксирует этапы, но отправление и закладку вы выполняете в ArchaPoint.</p><details class="manager-archa-step" open><summary><span>1</span><div><b>Создайте отправление</b><small>B2C «Интернет-магазин → Постамат»</small></div></summary><p>Контрагент — Rentop. Получатель, телефон и терминал — из заявки. Сумма: 0 или пусто; e-mail и перевозчик — только если нужны.</p></details><details class="manager-archa-step"><summary><span>2</span><div><b>Добавьте место и штрихкод</b><small>Одна сумка/коробка · 6 цифр</small></div></summary><p>Добавьте ноутбук с зарядкой, вес и габариты. Ячейку не выбирайте вручную. Придумайте свободный 6-значный штрихкод и сохраните его в ArchaPoint и Rentop.</p></details><details class="manager-archa-step"><summary><span>3</span><div><b>Курьер делает закладку</b><small>«Закладка» → штрихкод → закрыть ячейку</small></div></summary><p>Курьер авторизуется на терминале, вводит штрихкод, кладёт комплект и подтверждает операцию. Только затем отметьте закладку в Rentop.</p></details><details class="manager-archa-step"><summary><span>4</span><div><b>Передайте клиенту PIN</b><small>Не путать со штрихкодом</small></div></summary><p>PIN/код открытия берите в «Дополнительно» карточки ArchaPoint, если SMS не пришло. Штрихкод — служебный код курьера, клиенту его не отправляют.</p></details><div class="manager-archa-code-note"><strong>Быстрая памятка по кодам</strong><span><b>Штрихкод</b> — 6 цифр для курьера · <b>PIN</b> — код клиенту · <b>Номер отправления</b> — для поиска карточки.</span></div><p class="manager-locker-instruction-warning"><strong>Если что-то не работает:</strong> не создавайте дубль. Проверьте статус терминала, карточку отправления и «Дополнительно».</p></section></details>`;
}
function archaControls(order) {
  const isArchaIssue = order.delivery_type === 'arca_locker';
  const isArchaReturn = ['arca_locker','arca_courier'].includes(order.return_method);
  if (isArchaIssue && order.status === 'confirmed') return `<button class="secondary" data-prepare-archa="${order.id}">Оформить отправление ARCHA POINT</button>`;
  if (isArchaIssue && order.status === 'awaiting_archa_reservation') return `<div class="manager-payment-create"><p class="manager-action-note"><b>Сейчас оформляется выдача.</b> В ArchaPoint: B2C «Интернет-магазин → Постамат»; контрагент Rentop; получатель, телефон и терминал — из заявки; сумма пусто/0. Добавьте одно место, ячейку вручную не выбирайте.</p><p class="manager-action-note"><b>Штрихкод уже подготовлен Rentop.</b> Вставьте его в ArchaPoint. Он служебный — только для курьера при «Закладке», не для клиента.</p><label>Штрихкод отправления ARCHA POINT<input data-archa-loading-code inputmode="numeric" pattern="[0-9]{6}" maxlength="6" value="${escape(order.locker_loading_code || '')}" readonly></label><label>Номер отправления ARCHA POINT / заметка<input data-archa-reference type="text" maxlength="200" placeholder="Скопируйте номер созданного отправления"></label><button class="secondary" data-record-archa-reservation="${order.id}">Отправление создано — перейти к закладке</button></div>`;
  if (isArchaIssue && order.status === 'awaiting_locker_loading') return `<div class="manager-request">На терминале войдите как курьер → «Закладка» → введите сохранённый штрихкод. Система сама откроет подходящую ячейку. После помещения ноутбука, закрытия дверцы и подтверждения закладки нажмите кнопку ниже.</div><button class="secondary" data-mark-locker-loaded="${order.id}">Закладка в постамат подтверждена</button>`;
  if (isArchaIssue && order.status === 'awaiting_pickup') return order.locker_status === 'access_sent'
    ? `<div class="manager-request">✓ Клиент сам подтвердил в кабинете получение кода ARCHA POINT. Теперь он забирает ноутбук, загружает видео и подтверждает получение.</div><div class="manager-actions"><button class="secondary" data-manual-pickup-code="${order.id}">Повторно отправить код вручную</button></div>`
    : `<div class="manager-request">Закладка подтверждена. ARCHA POINT обычно отправляет код клиенту по SMS. Если SMS не поступило, возьмите код открытия во вкладке «Дополнительно» созданного отправления и отправьте его клиенту через кнопку ниже.</div><div class="manager-actions"><button class="secondary" data-manual-pickup-code="${order.id}">Отправить код вручную при сбое</button></div>`;
  if (isArchaReturn && order.status === 'awaiting_return_reservation') {
    const returnAddress = order.return_destination_address || '';
    const addressFields = order.return_method === 'arca_locker' ? `<div class="manager-payment-create"><label>Адрес Rentop для возврата C2P<textarea data-return-destination-address maxlength="500" placeholder="Куда ArchaPoint должен передать ноутбук">${escape(returnAddress)}</textarea></label><label>Ориентир / контакт для ArchaPoint <span>необязательно</span><textarea data-return-destination-note maxlength="1000" placeholder="Например: имя сотрудника, телефон, время приёма">${escape(order.return_destination_note || '')}</textarea></label><button class="secondary" data-save-return-handoff="${order.id}">Сохранить адрес Rentop</button></div>` : '';
    const ready = order.return_method !== 'arca_locker' || returnAddress.trim().length >= 8;
    const returnVideoUploaded = order.documents?.some(document => document.kind === 'return_video' && document.status !== 'rejected');
    if (!returnVideoUploaded) return `${addressFields}<div class="manager-request"><strong>Ждём обязательное видео возврата.</strong> Код постамата пока не создавайте и не отправляйте: клиент сначала должен снять и загрузить видео ноутбука и комплекта в личном кабинете.</div>`;
    const returnQr = order.documents?.find(document => document.kind === 'archa_return_qr' && document.status !== 'rejected');
    const qrUpload = `<div class="manager-payment-create manager-archa-return-qr"><label>QR-код возврата из ARCHA POINT <span>JPG или PNG, до 8 МБ</span><input data-archa-return-qr-file type="file" accept="image/jpeg,image/png"></label><button class="secondary" data-upload-archa-return-qr="${order.id}">${returnQr ? 'Заменить прикреплённый QR-код' : 'Прикрепить QR-код клиенту'}</button>${returnQr ? `<button class="manager-doc-view" type="button" data-document-view="${returnQr.id}" data-order="${escape(order.id)}" data-document-name="${escape(returnQr.file_name || 'QR-код возврата ARCHA POINT')}" data-document-type="${escape(returnQr.content_type || 'image/png')}">Открыть QR</button>` : ''}<small>QR увидит только клиент этой заявки после отправки кода возврата.</small></div>`;
    return `${addressFields}${ready ? (order.returnHandoffPrepared
      ? `<div class="manager-request">Памятка C2P подготовлена. Создайте отправление, возьмите <b>код открытия</b> в «Дополнительно» и только его отправьте клиенту. Штрихкод — служебный код, клиенту его не передавать.</div><div class="manager-actions"><button class="secondary" data-prepare-archa-return="${order.id}">Показать и скопировать памятку</button><button class="secondary" data-manual-return-code="${order.id}">${order.return_method === 'arca_courier' ? 'Отправить код назначенному курьеру' : 'Отправить код возврата клиенту'}</button></div>`
      : `<div class="manager-actions"><button class="secondary" data-prepare-archa-return="${order.id}">Подготовить памятку C2P возврата</button></div>`) : '<p class="manager-action-note">Сначала сохраните адрес Rentop: без него C2P-возврат нельзя оформить корректно.</p>'}${qrUpload}`;
  }
  if (isArchaReturn && order.status === 'awaiting_return_dropoff') {
    const videoUploaded = order.documents?.some(document => document.kind === 'return_video' && document.status !== 'rejected');
    if (order.return_method === 'arca_courier') return `<div class="manager-request">Код возврата направлен назначенному курьеру. ${videoUploaded ? 'Видео возврата загружено. После подтверждения курьера, что ноутбук помещён в ячейку, отметьте это ниже; итоговую проверку проведите после получения техники.' : 'Ожидаем видео состояния от клиента; физический возврат ещё не произошёл.'}</div><div class="manager-actions"><button class="secondary" data-confirm-courier-return-dropoff="${order.id}" ${videoUploaded ? '' : 'disabled'}>Курьер подтвердил помещение в ячейку</button></div>`;
    return `<div class="manager-request"><strong>Сейчас клиент возвращает ноутбук.</strong> Код возврата уже отправлен. Клиент в кабинете: 1) прикрепляет видео состояния, 2) на терминале нажимает «Оставить заказ», вводит <b>PIN возврата</b>, 3) кладёт комплект и закрывает ячейку, 4) нажимает в Rentop «Ноутбук помещён в ячейку». Не просите его вводить штрихкод: штрихкод — только служебный код создания отправления. После отметки клиента заявка перейдёт в «Ожидаем физический возврат».</div><div class="manager-return-step manager-return-no-video"><b>Ноутбук уже забран, а клиент не нажал финальную кнопку?</b><small>Используйте только после фактического забора из ячейки. Далее откроется осмотр и завершение аренды; действие останется в журнале.</small><button class="secondary" data-confirm-archa-locker-retrieval="${order.id}">Ноутбук уже забран из ячейки</button></div>`;
  }
  if (order.status === 'awaiting_return_collection') {
    const videoAccepted = order.documents?.some(document => document.kind === 'return_video' && document.status === 'accepted');
    if (order.return_method === 'arca_locker') {
      const readiness = videoAccepted ? '✓ Видео возврата принято. Заберите комплект из ячейки и осмотрите его.' : 'Сначала откройте и примите видео возврата клиента в разделе «Документы». До этого завершать аренду нельзя.';
      const noVideoException = !videoAccepted ? `<div class="manager-return-step manager-return-no-video"><b>Исключение: ноутбук уже принят без видео клиента</b><small>Только если видео действительно отсутствует. Причина сохранится в журнале, а аренда будет завершена после фиксации осмотра.</small><label>Состояние после осмотра <span>обязательно</span><textarea data-return-no-video-condition maxlength="2000" placeholder="Например: корпус и экран без повреждений; зарядка и сумка на месте."></textarea></label><label>Почему нет видео <span>обязательно</span><textarea data-return-no-video-reason maxlength="1000" placeholder="Например: клиент не нажал финальную кнопку после закладки."></textarea></label><button class="danger" data-complete-return-without-video="${order.id}">Подтвердить личный приём и завершить аренду</button></div>` : '';
      return `<details class="manager-return-handoff"><summary><span><b>Возврат через ARCHA POINT</b><small>${videoAccepted ? 'Видео принято — можно провести осмотр' : 'Нужно принять видео или оформить исключение'}</small></span><em>Открыть</em></summary><div class="manager-return-handoff-body"><p>Клиент отметил, что ноутбук помещён в ячейку. Аренда завершится только после физического осмотра.</p><div class="manager-return-step ${videoAccepted ? 'is-ready' : ''}"><b>${readiness}</b></div><div class="manager-request"><strong>Если забор выполняет Яндекс или другой сторонний курьер</strong><ol><li>Не передавайте стороннему курьеру PIN возврата или доступ курьера ARCHA POINT.</li><li>Авторизованный сотрудник Rentop забирает комплект из ячейки и только затем передаёт его стороннему курьеру.</li><li>Зафиксируйте номер заказа, имя курьера и маршрут в поле ниже.</li><li>После доставки в Rentop осмотрите ноутбук, зарядку и комплектность.</li></ol></div><label>Кто забрал ноутбук<select data-archa-return-collector><option value="rentop_courier">Курьер Rentop</option><option value="third_party_courier">Сторонний курьер (Яндекс и др.)</option></select></label><label>Детали забора <span>обязательно для стороннего курьера</span><textarea data-archa-return-collector-note maxlength="1000" placeholder="Например: Яндекс Go, заказ №…, имя курьера…"></textarea></label><label>Состояние после осмотра <span>обязательно</span><textarea data-archa-return-condition maxlength="2000" placeholder="Корпус, экран, зарядка, сумка и замечания"></textarea></label><div class="manager-actions"><button class="secondary" data-complete-archa-locker-return="${order.id}" ${videoAccepted ? '' : 'disabled'}>Ноутбук забран и проверен — завершить аренду</button></div>${noVideoException}</div></details>`;
    }
    const needsDestination = ['customer_courier', 'self_delivery'].includes(order.return_method);
    const destinationReady = !needsDestination || String(order.return_destination_address || '').trim().length >= 8;
    const method = ({ rentop_courier:'Курьер Rentop — платно', customer_courier:'Курьерская служба клиента — платно', self_delivery:'Самопривоз по согласованию' })[order.return_method] || '—';
    const details = order.return_method === 'rentop_courier'
      ? `Забрать по адресу: ${escape(order.return_collection_address || '—')}<br>Контакт: ${escape(order.return_contact_name || '—')} · ${escape(order.return_contact_phone || '—')}<br>Время: ${escape(order.return_preferred_time || 'по согласованию')}`
      : `Контакт: ${escape(order.return_contact_name || '—')} · ${escape(order.return_contact_phone || '—')}<br>Время: ${escape(order.return_preferred_time || 'по согласованию')}`;
    const destinationStatus = destinationReady
      ? `<div class="manager-return-step is-ready"><b>✓ 1. Адрес отправлен клиенту</b><span>${escape(order.return_destination_address || '')}</span><small>Клиент получил SMS и видит этот адрес в личном кабинете.</small></div>`
      : `<div class="manager-return-step"><b>1. Укажите адрес приёма</b><small>Только после этого клиент сможет вызвать курьера или приехать сам.</small></div>`;
    const destinationFields = `<label>Адрес, куда клиент передаст ноутбук</label><textarea data-return-destination-address maxlength="500" placeholder="Адрес Rentop или согласованной точки приёма">${escape(order.return_destination_address || '')}</textarea><label>Инструкция для клиента <span>(необязательно)</span></label><textarea data-return-destination-note maxlength="1000" placeholder="Контакт, ориентир, согласованное время">${escape(order.return_destination_note || '')}</textarea><button class="secondary" data-save-return-handoff="${order.id}">${destinationReady ? 'Сохранить изменения и отправить повторно' : 'Отправить адрес клиенту'}</button>`;
    const destinationForm = needsDestination ? (destinationReady
      ? `<details class="manager-handoff-destination"><summary>Изменить адрес или инструкцию для клиента</summary><div class="manager-handoff-destination-fields">${destinationFields}</div></details>`
      : `<div class="manager-handoff-destination">${destinationFields}</div>`) : '';
    const videoStatus = videoAccepted
      ? `<div class="manager-return-step is-ready"><b>✓ 2. Видео возврата принято</b><small>Можно принять ноутбук только после фактической передачи.</small></div>`
      : `<div class="manager-return-step"><b>2. Примите видео возврата</b><small>Откройте видео клиента в разделе документов и проверьте комплект.</small></div>`;
    const normalCompletion = videoAccepted && destinationReady;
    const finalStatus = !destinationReady ? 'Сначала отправьте клиенту адрес.' : normalCompletion ? '3. Получите ноутбук лично и нажмите кнопку ниже.' : 'Видео не загружено. Если ноутбук уже получен и проверен лично, используйте исключение ниже с обязательной фиксацией причины.';
    const noVideoException = !videoAccepted && destinationReady
      ? `<div class="manager-return-step manager-return-no-video"><b>Исключение: ноутбук уже принят без видео клиента</b><small>Только для личной приёмки сотрудником Rentop. Действие сразу завершит аренду и освободит ноутбук, а запись останется в журнале.</small><label>Состояние после осмотра <span>обязательно</span><textarea data-return-no-video-condition maxlength="2000" placeholder="Например: отлично; зарядка и комплект на месте."></textarea></label><label>Почему нет видео <span>обязательно</span><textarea data-return-no-video-reason maxlength="1000" placeholder="Например: Rentop забрал ноутбук лично."></textarea></label><button class="danger" data-complete-return-without-video="${order.id}">Подтвердить личный приём и завершить аренду</button></div>`
      : '';
    return `<details class="manager-return-handoff"><summary><span><b>Возврат: передача ноутбука</b><small>${normalCompletion ? 'Всё готово к физической приёмке' : 'Есть незавершённые шаги'}</small></span><em>Открыть</em></summary><div class="manager-return-handoff-body"><p><strong>Способ:</strong> ${escape(method)}. ${details}</p>${destinationStatus}${destinationForm}${videoStatus}<div class="manager-return-step"><b>${finalStatus}</b></div><div class="manager-actions"><button class="secondary" data-confirm-return-collected="${order.id}" ${normalCompletion ? '' : 'disabled'}>Ноутбук получен физически</button></div>${noVideoException}</div></details>`;
  }
  return '';
}
function deliveryControls(order) {
  if (order.delivery_type !== 'delivery') return '';
  if (order.status === 'confirmed') return `<section class="manager-section manager-locker-instruction"><h3>Доставка клиенту</h3><p><strong>Адрес:</strong> ${escape(order.delivery_address || 'не указан')}<br><strong>Желаемое время:</strong> ${escape(order.delivery_preferred_time || 'не указано')}<br><strong>Контакт:</strong> ${escape(order.delivery_contact_name || order.customer_name || '—')} · ${escape(order.delivery_contact_phone || order.customer_phone || '—')}</p><p>Перед отправкой подтвердите с клиентом детали. Курьер или менеджер звонит для уточнения, а примерно за 10 минут до приезда предупреждает клиента.</p><label>Способ доставки<select data-delivery-dispatch-mode><option value="rentop_courier">Курьер Rentop</option><option value="third_party_courier">Сторонний курьер (Яндекс и др.)</option></select></label><div class="manager-actions"><button class="secondary" data-mark-delivery-dispatched="${order.id}">Ноутбук в пути к клиенту</button></div><div class="manager-request manager-delivery-message"><strong>Сообщение клиенту о доставке</strong><p>Оно появится прямо в личном кабинете клиента в переписке по заявке.</p><textarea data-delivery-client-message maxlength="1500" placeholder="Например: Сегодня доставка Rentop недоступна — свободных окон нет. Можем отправить сторонним курьером. Напишите, пожалуйста, удобно ли вам."></textarea><div class="manager-actions"><button class="secondary" data-send-delivery-message="${order.id}">Отправить клиенту</button></div></div></section>`;
  if (order.status === 'awaiting_pickup' && order.locker_status === 'delivery_dispatched') {
    const courier = order.delivery_dispatch_mode === 'third_party_courier' ? 'Ноутбук передан сторонней курьерской службе.' : 'Ноутбук передан курьеру Rentop.';
    const issueVideoAccepted = order.documents.some(document => document.kind === 'issue_video' && document.status === 'accepted');
    const startDraft = manualRentalStartDrafts.get(String(order.id)) || {};
    return `<section class="manager-request"><strong>Ноутбук в пути / выдан</strong><br>${courier}<br>Обычно клиент прикрепляет видео и сам подтверждает получение. Если ноутбук уже передан лично, а клиент забыл нажать кнопку, менеджер может начать аренду ниже — только после принятого видео выдачи.<div class="manager-manual-rental-start"><label>Фактическое время передачи <span>обязательно</span><input data-manager-rental-start-at type="datetime-local" required value="${escape(startDraft.startedAt || '')}"></label><label>Причина ручного запуска <span>обязательно</span><textarea data-manager-rental-start-reason maxlength="700" placeholder="Например: ноутбук передан лично, клиент загрузил видео, но не подтвердил получение.">${escape(startDraft.reason || '')}</textarea></label><button class="secondary" data-manager-start-rental="${order.id}" ${issueVideoAccepted ? '' : 'disabled'}>Начать аренду вручную</button>${!issueVideoAccepted && isChiefAdmin ? `<button class="danger" data-chief-start-rental-no-video="${order.id}">Запустить без видео выдачи</button>` : ''}<small>${issueVideoAccepted ? 'Время и причина сохранятся в журнале; клиент получит уведомление.' : isChiefAdmin ? 'Обычный запуск доступен после принятого видео. Аварийный запуск без видео требует подробной причины и останется в журнале.' : 'Сначала откройте и примите видео выдачи клиента в разделе «Документы».'}</small></div></section>`;
  }
  return '';
}

function archaIssueHandoffPanel(order) {
  const preparedReturnText = transientOrderMessages.get(order.id);
  if (order.status === 'awaiting_return_reservation' && preparedReturnText) return `<section class="manager-section manager-handoff-primary"><h3>Сообщение о возврате для ARCHA POINT</h3><p>Это только подготовленный текст: отправьте его в рабочую группу вручную. Сайт не может подтвердить, что сообщение доставлено ARCHA POINT.</p><textarea class="manager-handoff-copy" data-handoff-text="${order.id}" readonly>${escape(preparedReturnText)}</textarea><div class="manager-actions"><button class="secondary" type="button" data-copy-handoff="${order.id}">Скопировать текст для ARCHA POINT</button></div></section>`;
  if (order.delivery_type !== 'arca_locker' || !['confirmed', 'awaiting_archa_reservation'].includes(order.status)) return '';
  const reference = String(order.id || '').slice(0, 8).toUpperCase();
  const asset = [order.laptop_title || '—', order.laptop_serial_number ? `S/N ${order.laptop_serial_number}` : '', order.laptop_inventory_code ? `Инв. ${order.laptop_inventory_code}` : ''].filter(Boolean).join(' · ');
  const text = `ОФОРМЛЕНИЕ ОТПРАВЛЕНИЯ ARCHA POINT\nЗаявка Rentop: ${reference}\nНоутбук: ${asset}\nСрок аренды: ${order.rental_start_date || '—'} — ${order.rental_end_date || '—'}\n\nПОЛЯ В ARCHA POINT\nТип: B2C «Интернет-магазин → Постамат»\nКонтрагент: Rentop\nПолучатель: ${order.customer_name || '—'}\nТелефон получателя: ${order.customer_phone || '—'}\nТерминал получения: ${order.locker_address || '—'}\nСумма: 0 или пусто — аренда уже оплачена Rentop\nE-mail и организация-перевозчик: пусто, если не нужны\nДополнительно: для обычной выдачи ничего не заполнять\n\nМЕСТА\n• Добавьте 1 место: сумка/коробка, ноутбук, зарядка и согласованная комплектация.\n• Укажите вес и габариты.\n• Ячейку вручную не выбирайте: терминал назначит её при закладке.\n• Штрихкод для этой отправки: ${order.locker_loading_code || 'будет сгенерирован Rentop'}. Вставьте его в ArchaPoint. Это СЛУЖЕБНЫЙ код курьера.\n\nТРИ РАЗНЫХ КОДА\n1. Штрихкод — 6 цифр, вводит только курьер на «Закладке». Клиенту НЕ отправлять.\n2. Код открытия / PIN — появляется в «Дополнительно» после физической закладки. Его получает клиент.\n3. Номер отправления — только для поиска карточки ArchaPoint; сохраните его в заметке Rentop.\n\nЗАКЛАДКА КУРЬЕРОМ\nАвторизация курьера → «Закладка» → служебный штрихкод → поместить комплект → закрыть ячейку → подтвердить операцию.\n\nПОСЛЕ ЗАКЛАДКИ\nТолько после физической закладки отметьте её в Rentop. Если SMS с PIN не пришло, возьмите «Код открытия» во вкладке «Дополнительно» и отправьте клиенту. Не создавайте дубль, если терминал или код не сработал.`;
  const title = order.status === 'confirmed' ? 'Следующий обязательный шаг — создать отправление ARCHA POINT' : 'Памятка создания отправления ARCHA POINT';
  const hint = order.status === 'confirmed'
    ? 'Это памятка для менеджера: сайт не создаёт отправление в ARCHA POINT автоматически. Сначала создайте его в кабинете ArchaPoint, затем сохраните штрихкод ниже.'
    : 'Сверьте данные в кабинете ArchaPoint. После сохранения отправления внесите в Rentop только его 6-значный штрихкод и, при необходимости, номер отправления.';
  return `<section class="manager-section manager-handoff-primary"><h3>${title}</h3><p>${hint}</p><textarea class="manager-handoff-copy" data-handoff-text="${order.id}" readonly>${escape(text)}</textarea><div class="manager-actions"><button class="secondary" type="button" data-copy-handoff="${order.id}">Скопировать памятку</button></div></section>`;
}

function replacementGroup(laptop) {
  const tags = String(laptop.use_cases || laptop.useCases || laptop.description || '').toLowerCase();
  if (/(игр|3d|vfx|blender|гейм)/.test(tags)) return 'Игры и 3D';
  if (/(монтаж|график|дизайн|video|видео)/.test(tags)) return 'Монтаж и графика';
  if (/(офис|уч[её]б|word|excel|экзамен|toefl|ielts|браузер)/.test(tags)) return 'Офис и учёба';
  return 'Универсальные';
}

function replacementOptions(laptops) {
  const groups = new Map([['Офис и учёба', []], ['Монтаж и графика', []], ['Игры и 3D', []], ['Универсальные', []], ['Ставка не задана', []]]);
  laptops.forEach(laptop => {
    const rate = Number(laptop.daily_rate || laptop.dailyRate || 0);
    const label = `${laptop.title} · ${rate > 0 ? `${rate.toLocaleString('ru-RU')} сом/день` : 'ставка не задана'}`;
    groups.get(rate > 0 ? replacementGroup(laptop) : 'Ставка не задана').push({ laptop, label, rate });
  });
  return [...groups.entries()].filter(([, items]) => items.length).map(([group, items]) => `<optgroup label="${escape(group)}">${items.map(({ laptop, label, rate }) => `<option value="${Number(laptop.id)}" ${rate > 0 ? '' : 'disabled'}>${escape(label)}</option>`).join('')}</optgroup>`).join('');
}

function replacementPickerCategory(laptop) {
  const group = replacementGroup(laptop);
  return group === 'Офис и учёба' ? 'office' : group === 'Монтаж и графика' ? 'creative' : group === 'Игры и 3D' ? 'gaming' : 'all';
}

function closeReplacementPicker() {
  if (!replacementPicker) return;
  replacementPicker.hidden = true;
  document.body.style.overflow = document.body.classList.contains('manager-mobile-order-open') ? 'hidden' : '';
}

function renderReplacementPicker() {
  if (!replacementPickerList) return;
  const order = orders.find(item => String(item.id) === String(replacementPickerState.orderId));
  const query = replacementPickerState.query.trim().toLowerCase();
  const originalRate = Number(order?.daily_rate || 0);
  const originalCategory = replacementPickerCategory(rentableLaptops.find(item => String(item.id) === String(order?.laptop_id)) || {});
  const items = rentableLaptops
    .filter(laptop => String(laptop.id) !== String(order?.laptop_id))
    .filter(laptop => Number(laptop.daily_rate || laptop.dailyRate || 0) > 0)
    .filter(laptop => replacementPickerState.filter === 'all' || replacementPickerCategory(laptop) === replacementPickerState.filter)
    .filter(laptop => !query || `${laptop.title || ''} ${laptop.cpu || ''} ${laptop.use_cases || laptop.useCases || ''} ${laptop.description || ''}`.toLowerCase().includes(query))
    .sort((left, right) => {
      const leftSamePurpose = replacementPickerCategory(left) === originalCategory ? 0 : 1;
      const rightSamePurpose = replacementPickerCategory(right) === originalCategory ? 0 : 1;
      return leftSamePurpose - rightSamePurpose || Math.abs(Number(left.daily_rate || 0) - originalRate) - Math.abs(Number(right.daily_rate || 0) - originalRate) || Number(left.daily_rate || 0) - Number(right.daily_rate || 0);
    });
  replacementPickerList.innerHTML = items.length ? items.map(laptop => {
    const rate = Number(laptop.daily_rate || laptop.dailyRate || 0);
    const group = replacementGroup(laptop);
    const selected = String(laptop.id) === String(replacementPickerState.selectedId);
    const specs = [laptop.cpu, laptop.ram, laptop.storage].filter(Boolean).join(' · ');
    return `<button type="button" class="manager-replacement-option ${selected ? 'is-selected' : ''}" data-replacement-option="${Number(laptop.id)}"><span class="manager-replacement-option-top"><strong>${escape(laptop.title)}</strong><b>${rate.toLocaleString('ru-RU')} сом/день</b></span><span>${escape(group)}${specs ? ` · ${escape(specs)}` : ''}</span></button>`;
  }).join('') : '<p class="manager-replacement-empty">Подходящих моделей не найдено. Измените поиск или категорию.</p>';
  replacementPickerFilters?.querySelectorAll('[data-replacement-filter]').forEach(button => button.classList.toggle('is-active', button.dataset.replacementFilter === replacementPickerState.filter));
  if (replacementPickerFilterSelect) replacementPickerFilterSelect.value = replacementPickerState.filter;
  if (replacementPickerConfirm) replacementPickerConfirm.disabled = !replacementPickerState.selectedId;
}

function openReplacementPicker(orderId) {
  const current = replacementSelections.get(String(orderId));
  const order = orders.find(item => String(item.id) === String(orderId));
  const original = rentableLaptops.find(item => String(item.id) === String(order?.laptop_id));
  const suggestedFilter = replacementPickerCategory(original || {});
  replacementPickerState = { orderId:String(orderId), filter:suggestedFilter, query:'', selectedId:current ? String(current) : '' };
  if (replacementPickerSearch) replacementPickerSearch.value = '';
  renderReplacementPicker();
  if (!replacementPicker) return;
  replacementPicker.hidden = false;
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => replacementPickerSearch?.focus(), 0);
}

function render() {
  rememberManagerCardUi();
  if (clearTestOrdersButton) clearTestOrdersButton.hidden = !isChiefAdmin;
  // Refreshing a queue must not throw the manager to the beginning of a long
  // card while they review a return or a document.
  const scrollPosition = window.scrollY;
  const selectedOrderBeforeRender = String(selectedOrderId || '');
  const selectedOrderScrollTop = ordersEl.querySelector('.manager-order.is-selected')?.scrollTop || 0;
  const resetSelectedOrderScroll = mobileOrderStartAtTop;
  openOrderDetails = new Set([...ordersEl.querySelectorAll('.manager-order-details[open]')].map(item => item.closest('[data-manager-order]')?.dataset.managerOrder).filter(Boolean));
  const list = visibleOrders();
  const compactMobileQueue = window.matchMedia('(max-width: 760px)').matches;
  if (!list.some(order => String(order.id) === String(selectedOrderId))) selectedOrderId = compactMobileQueue ? '' : (list[0]?.id || '');
  if (compactMobileQueue && selectedOrderId) setMobileOrderView(true);
  else setMobileOrderView(false);
  const rentalOrders = orders.filter(order => order.closing_reason !== 'buyout' && !isArchivedOrder(order));
  const pendingDocs = rentalOrders.reduce((total, order) => total + (['cancelled','rejected','completed'].includes(order.status) ? 0 : order.documents.filter(document => document.status === 'pending_review').length), 0);
  const active = rentalOrders.filter(order => ['in_use','incident'].includes(order.status)).length;
  const returns = rentalOrders.filter(order => ['return_requested','awaiting_return_reservation','awaiting_return_dropoff','awaiting_return_collection','returned'].includes(order.status));
  const fresh = rentalOrders.filter(order => ['pending_review','awaiting_payment','payment_review','reserved','confirmed','awaiting_archa_reservation','awaiting_locker_loading','awaiting_pickup'].includes(order.status)).length;
  // Test applications can deliberately go through a payment scenario, but
  // that is not income. Keep them visible to the founder for cleanup while
  // excluding them from the financial KPI immediately after marking.
  const paidInvoices = new Map();
  orders.filter(order => !order.is_test).forEach(order => (order.payments || []).forEach(payment => {
    if (payment?.status !== 'paid' || !['rental','balance','extension'].includes(payment?.purpose || 'rental') || !paymentIsInCurrentMonth(payment)) return;
    const key = String(payment.id || payment.operation_id || `${order.id}:${payment.purpose}:${payment.amount}`);
    if (!paidInvoices.has(key)) paidInvoices.set(key, { payment, order });
  }));
  const revenue = [...paidInvoices.values()].reduce((sum, { payment, order }) => sum + rentalIncomeFromPayment(payment, order), 0);
  const heldDeposits = heldDepositEntries.reduce((sum, entry) => sum + Number(entry.deposit_amount || 0), 0);
  const stats = [[rentalOrders.length,'Загружено заявок','all',''],[fresh,'В работе','new',''],[pendingDocs,'Документы на проверке','documents',''],[active,'Активные аренды','active',''],[`${revenue.toLocaleString('ru-RU')} сом`,'Выручка (месяц)','all','revenue'],[`${heldDeposits.toLocaleString('ru-RU')} сом`,'Залоговые средства сейчас','all','held-deposits']];
  statsEl.innerHTML = stats.map(([value,label,key,financeFocus]) => `<button class="manager-stat ${filter === key && !financeFocus ? 'is-active' : ''}" type="button" data-filter="${key}"${financeFocus ? ` data-finance-focus="${financeFocus}"` : ''}><span>${label}</span><strong>${value}</strong></button>`).join('');
  if (returnAlert) {
    const newest = returns[0];
    returnAlert.hidden = !newest;
    returnAlert.innerHTML = newest ? `<strong>↩ ${returns.length} возврат${returns.length === 1 ? '' : returns.length < 5 ? 'а' : 'ов'} требует действий</strong><span>Заявка ${escape(String(newest.id).slice(0,8).toUpperCase())} · ${escape(newest.customer_name || 'Клиент')} · ${escape(statusLabel(newest.status))}. Открыть возвраты →</span>` : '';
  }
  ordersEl.innerHTML = list.length ? list.map(order => {
    const latestDocuments = new Map();
    order.documents.forEach(document => { if (!latestDocuments.has(document.kind)) latestDocuments.set(document.kind, document); });
    const identityAccepted = latestDocuments.get('identity_front')?.status === 'accepted' || latestDocuments.get('identity')?.status === 'accepted';
    const documentsReadyForPayment = identityAccepted && ['identity_back','selfie','supporting'].every(kind => latestDocuments.get(kind)?.status === 'accepted');
    const benefitPendingForPayment = latestDocuments.get('benefit_proof')?.status === 'pending_review';
    const registryReadyForPayment = String(order.residence_address || '').trim().length >= 8
      && String(order.supporting_document_type || '').trim().length >= 3
      && String(order.identity_document_number || '').trim().length >= 3
      && String(order.identity_document_issuer || '').trim().length >= 3
      && Boolean(order.identity_verified_at);
    const action = documentsReadyForPayment && registryReadyForPayment && !benefitPendingForPayment ? nextAction(order) : null;
    const paymentReadiness = order.status === 'pending_review' && !action
      ? (!documentsReadyForPayment
        ? `<section class="manager-next-step is-warning"><span>Следующий шаг</span><strong>Примите обязательные документы</strong><p>Откройте и проверьте все четыре файла клиента. После этого появится сверка личности и реестр.</p></section>`
        : benefitPendingForPayment
          ? `<section class="manager-next-step is-warning"><span>Следующий шаг</span><strong>Проверьте документ на социальную скидку</strong><p>Примите или отклоните льготу, чтобы до выставления счёта зафиксировать итоговую сумму.</p></section>`
          : `<section class="manager-next-step"><span>Следующий шаг</span><strong>Сверьте личность и заполните реестр</strong><p>Откройте «Детали заявки» ниже: перепишите ID по документу, заполните реестр и нажмите «Сохранить сверку». После этого станет доступна оплата.</p></section>`)
      : '';
    const pending = order.documents.filter(document => document.status === 'pending_review').length;
    const invoiceGroup = order.order_group_id ? orders.filter(item => String(item.order_group_id || '') === String(order.order_group_id)) : [order];
    const isInvoiceGroupMaster = !order.order_group_id || String(invoiceGroup[0]?.id) === String(order.id);
    const defaultRentalAmount = invoiceGroup.reduce((sum, item) => sum + Number(item.total_amount || 0), 0);
    const defaultDepositAmount = invoiceGroup.reduce((sum, item) => sum + Number(item.deposit_amount || 0), 0);
    const savedPaymentDraft = paymentDrafts.get(String(order.id)) || {};
    const paymentDraft = {
      rentalAmount:Number(savedPaymentDraft.rentalAmount ?? savedPaymentDraft.amount ?? defaultRentalAmount),
      depositAmount:Number(savedPaymentDraft.depositAmount ?? defaultDepositAmount),
      deliveryFee:Number(savedPaymentDraft.deliveryFee || 0),
      deliveryMode:savedPaymentDraft.deliveryMode || 'external',
      mode:savedPaymentDraft.mode || 'bakai'
    };
    const sharedInvoice = invoiceGroup.map(item => item.payment).find(payment => payment?.purpose !== 'extension') || null;
    const depositInvoice = invoiceGroup.map(item => item.depositPayment).find(Boolean) || null;
    const hasActivePayment = sharedInvoice?.status === 'awaiting_payment' && new Date(sharedInvoice.expires_at) > new Date();
    const hasActiveDeposit = depositInvoice?.status === 'awaiting_payment' && new Date(depositInvoice.expires_at) > new Date();
    const deliveryCharge = `<label>Доставка<select data-delivery-charge-mode><option value="external" ${paymentDraft.deliveryMode === 'external' ? 'selected' : ''}>Не включать в QR</option><option value="rentop" ${paymentDraft.deliveryMode === 'rentop' ? 'selected' : ''}>Включить в QR-счёт</option></select></label><label class="manager-delivery-fee">Доставка Rentop, сом<input data-delivery-fee type="number" min="0" max="100000" step="1" value="${Number(paymentDraft.deliveryFee || 0)}" ${paymentDraft.deliveryMode === 'rentop' ? '' : 'disabled'}></label>`;
    const reservationDefault = invoiceGroup.reduce((sum, item) => sum + Number(item.daily_rate || 0), 0);
    const reservationRequested = (order.supportCases || []).some(item => item.status === 'open' && String(item.customer_message || '').startsWith('[БРОНЬ]'));
    // A prepayment is a reservation for a future date. On the day of issue it
    // only creates a second payment step, regardless of how the laptop goes out.
    const sameDayIssue = String(order.rental_start_date || '') <= bishkekIsoDate();
    const standardRentalAmount = invoiceGroup.reduce((sum, item) => sum + Math.round(Number(item.daily_rate || 0) * Number(item.rental_days || 0) * (100 - Number(item.discount_percent || 0)) / 100), 0);
    const agreedRentalAmount = invoiceGroup.reduce((sum, item) => sum + Number(item.total_amount || 0), 0);
    const canSetAgreedPrice = ['draft','pending_review','awaiting_payment'].includes(order.status) && !hasActivePayment;
    const agreedPriceAction = canSetAgreedPrice && isInvoiceGroupMaster
      ? `<section class="manager-section manager-agreed-price"><h3>Индивидуальная цена аренды</h3><p>Стандартно по ставке: <b>${standardRentalAmount.toLocaleString('ru-RU')} сом</b>. Эта цена сохранится в заявке и станет основой для полного QR, брони и остатка.</p><div class="manager-payment-create"><label>Согласованная сумма за весь срок, сом<input data-agreed-rental-amount type="number" min="1" max="1000000" step="1" value="${agreedRentalAmount}"></label><label>Причина договорённости<input data-agreed-rental-note type="text" maxlength="500" placeholder="Например: месяц аренды по договорённости"></label><button class="secondary" data-save-agreed-rental-price="${order.id}">Сохранить цену</button></div></section>`
      : '';
    const paymentModeLabel = paymentDraft.mode === 'backup' ? 'Резервный статический QR' : 'Автоматический Bakai QR';
    const paymentPending = pendingPaymentOrders.has(String(order.id));
    const fullPaymentFields = `<section class="manager-payment-primary" ${paymentPending ? 'aria-busy="true"' : ''}><div class="manager-payment-primary-head"><strong>Полный QR-счёт</strong><small>Аренда, залог и доставка — одним понятным платежом.</small></div><div class="manager-payment-mode-switch" role="group" aria-label="Способ выставления QR"><button type="button" class="${paymentDraft.mode === 'bakai' ? 'is-active' : ''}" data-payment-mode="bakai" ${paymentPending ? 'disabled' : ''}>Автоматический Bakai QR</button><button type="button" class="${paymentDraft.mode === 'backup' ? 'is-active' : ''}" data-payment-mode="backup" ${paymentPending ? 'disabled' : ''}>Резервный статический QR</button></div><p class="manager-payment-mode-note">${paymentDraft.mode === 'backup' ? 'Клиент оплатит точную сумму по QR и прикрепит чек. Вы подтвердите поступление после сверки в банке.' : 'Банк подтвердит оплату автоматически. Если Bakai недоступен, переключитесь на резервный QR.'}</p><div class="manager-payment-fields"><label>Аренда, сом<input data-payment-rental type="number" min="0" max="1000000" step="1" value="${paymentDraft.rentalAmount}"></label><label>Возвратный залог, сом<input data-payment-deposit type="number" min="0" max="1000000" step="1" value="${paymentDraft.depositAmount}"></label>${deliveryCharge}</div><small data-payment-summary>${paymentModeLabel}: ${(paymentDraft.rentalAmount + paymentDraft.depositAmount + (paymentDraft.deliveryMode === 'rentop' ? paymentDraft.deliveryFee : 0)).toLocaleString('ru-RU')} сом.</small>${paymentPending ? '<div class="manager-qr-progress" role="status"><span class="manager-qr-spinner" aria-hidden="true"></span>Отправляем QR-счёт клиенту…</div>' : paymentDraft.mode === 'backup' ? `<button class="secondary" data-create-backup-payment="${order.id}">Показать резервный QR клиенту</button>` : `<button data-create-payment="${order.id}">Создать QR-счёт Bakai</button>`}</section>`;
    const reservationPaymentFields = `<label>Предоплата для брони, сом<input data-reservation-amount type="number" min="1" max="${paymentDraft.rentalAmount}" step="1" value="${Math.min(paymentDraft.rentalAmount, reservationDefault || paymentDraft.rentalAmount)}"></label><small>После оплаты ноутбук закрепится за клиентом на выбранные даты. Остаток аренды и возвратный залог выставляются отдельным QR только перед выдачей.</small><button class="secondary" data-create-reservation-payment="${order.id}">Выставить QR предоплаты для брони</button>`;
    const lockerQuickCheck = sameDayIssue && order.delivery_type === 'arca_locker' ? `<details class="manager-archa-quick-check"><summary><span><strong>Проверка ARCHA POINT перед срочной выдачей</strong><small>Терминал, сотрудник и закладка · 3 пункта</small></span><em>Открыть</em></summary><div class="manager-archa-quick-check-content"><p>Бронь на сегодняшнюю дату не используйте: для выдачи сегодня нужен один полный QR-счёт выше.</p><ol><li>В ArchaPoint откройте «Терминалы» и найдите: <b>${escape(order.locker_address || 'точка не выбрана')}</b>.</li><li>Проверьте статусы: «Рабочий режим», «Норма» и недавнюю связь.</li><li>Убедитесь, что сегодня есть сотрудник с ноутбуком и доступом курьера.</li></ol><p><strong>После оплаты:</strong> создайте B2C-отправление и выполните закладку. Если хотя бы один пункт не готов — согласуйте другую дату или доставку.</p></div></details>` : '';
    const paymentActionContent = order.status === 'awaiting_payment' && !hasActivePayment
      ? (isInvoiceGroupMaster
        ? `<div class="manager-payment-create" data-payment-draft="${order.id}"><h4>${sameDayIssue ? 'Оплата через Bakai · выдача сегодня' : reservationRequested ? 'Оплата через Bakai · бронь' : 'Оплата через Bakai'}</h4><p class="manager-action-note">${sameDayIssue ? 'Сегодня нужен один полный QR-счёт. Предоплата предназначена только для брони заранее.' : reservationRequested ? 'Создайте QR предоплаты: после оплаты ноутбук закрепится за клиентом, а остаток и залог будут выставлены перед выдачей.' : 'Основной сценарий — полный QR. Предоплата доступна ниже только для брони на будущую дату.'}</p>${invoiceGroup.length > 1 ? `<p class="manager-action-note">Один общий QR для ${invoiceGroup.length} ноутбуков: ${invoiceGroup.map(item => escape(item.laptop_title || 'Ноутбук')).join(' · ')}.</p>` : ''}${sameDayIssue ? fullPaymentFields : reservationRequested ? `${reservationPaymentFields}<details><summary>Нужен полный QR-счёт вместо брони</summary><p class="manager-action-note">Используйте только если вы согласовали с клиентом полную оплату сейчас.</p>${fullPaymentFields}</details>` : `${fullPaymentFields}<details class="manager-payment-alternative"><summary>Бронь на будущую дату — только предоплата</summary>${reservationPaymentFields}</details>`}</div>${lockerQuickCheck}`
        : `<p class="manager-action-note">Эта позиция входит в общий заказ. QR создаётся в первой позиции заказа и будет содержать все ноутбуки.</p>`)
      : order.status === 'reserved' && isInvoiceGroupMaster
        ? `<section class="manager-section"><h3>Оплаченная бронь</h3><p>Предоплата: <b>${Number(order.reservationPayment?.amount || order.reservation_amount || 0).toLocaleString('ru-RU')} сом</b>. Ноутбук уже закрыт на даты клиента.</p>${order.balancePayment?.status === 'awaiting_payment' ? '<p>QR доплаты уже показан клиенту.</p>' : `<button class="secondary" data-create-balance-payment="${order.id}">Выставить QR доплаты перед выдачей</button>`}</section>`
        : '';
    const paymentAction = order.status === 'awaiting_payment' && isInvoiceGroupMaster && paymentActionContent
      ? `<details class="manager-payment-disclosure" data-payment-disclosure="${escape(order.id)}" ${openPaymentForms.has(String(order.id)) ? 'open' : ''}><summary><span>Выставить QR-счёт</span><small>Открыть / свернуть</small></summary>${paymentActionContent}</details>`
      : paymentActionContent;
    const paymentMismatch = ['confirmed','awaiting_pickup','issued','in_use'].includes(order.status) && order.payment?.status === 'awaiting_payment' ? '<p class="manager-payment-warning">Банк ещё не подтвердил этот QR. Не выдавайте ноутбук: статус заявки был изменён вручную, а оплата не зафиксирована webhook-ом.</p>' : '';
    const isBackupPayment = sharedInvoice?.provider === 'backup_qr';
    const backupReceipt = (order.events || []).find(event => event.event_type === 'customer_submitted_backup_payment_receipt_from_cabinet' && String(event?.metadata?.payment_id || '') === String(sharedInvoice?.id || ''));
    const backupReceiptAction = backupReceipt?.metadata?.storage_path ? `<button class="secondary manager-backup-receipt-open" type="button" data-backup-receipt-view="${order.id}">Открыть чек клиента</button>` : '';
    const activeManualInvoice = hasActiveDeposit ? depositInvoice : sharedInvoice;
    const activeManualBackup = activeManualInvoice?.provider === 'backup_qr';
    const activeManualReceipt = (order.events || []).find(event => event.event_type === 'customer_submitted_backup_payment_receipt_from_cabinet' && String(event?.metadata?.payment_id || '') === String(activeManualInvoice?.id || ''));
    const manualPaymentAction = activeManualInvoice?.status === 'awaiting_payment' && new Date(activeManualInvoice.expires_at) > new Date() && (!activeManualBackup || activeManualReceipt || isChiefAdmin)
      ? `<button class="secondary manager-payment-manual" data-manual-payment="${order.id}" data-payment-provider="${escape(activeManualInvoice.provider || 'bakai')}" data-without-receipt="${activeManualBackup && !activeManualReceipt ? '1' : '0'}" data-payment-amount="${Number(activeManualInvoice.amount || 0)}">${activeManualBackup && !activeManualReceipt ? 'Оплата уже получена — подтвердить' : activeManualBackup ? 'Подтвердить после сверки чека' : 'Подтвердить оплату вручную'}</button>` : '';
    const exactReturn = order.rental_ends_at ? `Вернуть до: <b>${escape(bishkekMoment(order.rental_ends_at))}</b> (Бишкек).` : 'Точное время возврата появится после фактического подтверждения получения клиентом.';
    const paidExtensions = (order.payments || []).filter(payment => payment.purpose === 'extension' && payment.status === 'paid');
    const extensionReceipt = paidExtensions.length ? `<br>${paidExtensions.map(payment => `Продление: <b>+${Number(payment.amount || 0).toLocaleString('ru-RU')} сом</b> · оплачено`).join('<br>')}` : '';
    const paidDelivery = Math.max(0, Number(paymentBreakdown(order.payment).delivery_fee || 0));
    const managerReceipt = order.payment?.status === 'paid' ? `<div class="manager-request"><strong>Квитанция Rentop</strong><br>Аренда: <b>${rentalIncomeFromPayment(order.payment, order).toLocaleString('ru-RU')} сом</b> · Залог: <b>${depositFromPayment(order.payment, order).toLocaleString('ru-RU')} сом</b>${paidDelivery ? ` · Доставка: <b>${paidDelivery.toLocaleString('ru-RU')} сом</b>` : ''}<br>Оплачено: <b>${Number(order.payment.amount || 0).toLocaleString('ru-RU')} сом</b>${extensionReceipt}<br>${exactReturn}</div>` : '';
    const paymentState = order.payment ? `<section class="manager-section"><h3>${order.payment.provider === 'backup_qr' ? 'Резервная оплата · статический QR' : 'Оплата Bakai'}</h3><div class="manager-request">${escape(order.payment.status)} · ${Number(order.payment.amount || 0).toLocaleString('ru-RU')} сом · ${escape(order.payment.operation_id || '')}${hasActivePayment ? `<button class="danger manager-payment-revoke" data-revoke-payment="${order.id}">Отозвать QR</button>` : ''}</div>${isBackupPayment ? `<p class="manager-payment-warning">${order.payment.status === 'paid' ? 'Оплата подтверждена.' : backupReceipt ? 'Чек клиента получен. Сверьте сумму и поступление в банке, затем подтвердите оплату вручную.' : 'Клиент должен оплатить точную сумму по QR и прикрепить чек. Если оплата уже получена, главный администратор может подтвердить её после сверки.'}</p>${backupReceiptAction}` : ''}${managerReceipt}${hasActivePayment && !isBackupPayment ? '<p class="manager-payment-warning">Используйте ручное подтверждение только после проверки поступления в Bakai Business. Отзыв уберёт QR из кабинета Rentop, но не отменяет его в Банке.</p>' : ''}${paymentMismatch}</section>` : '';
    const paidDepositOnInvoice = sharedInvoice?.status === 'paid' ? depositFromPayment(sharedInvoice, order) : 0;
    const mayCreateDeposit = isInvoiceGroupMaster && sharedInvoice?.status === 'paid' && paidDepositOnInvoice <= 0 && !hasActiveDeposit && depositInvoice?.status !== 'paid';
    const depositCollection = mayCreateDeposit
      ? `<section class="manager-section manager-payment-create"><h3>Возвратный залог не вошёл в первый счёт</h3><p class="manager-action-note">Аренда уже подтверждена. Создайте отдельный резервный QR только на залог: клиент прикрепит чек, затем подтвердите поступление вручную.</p><label>Возвратный залог, сом<input data-deposit-payment-amount type="number" min="1" max="1000000" step="1" value="${Math.max(0, Number(order.deposit_amount || 0))}" placeholder="Например: 3500"></label><button class="secondary" data-create-backup-deposit-payment="${order.id}">Показать QR залога клиенту</button></section>`
      : '';
    const depositReceipt = (order.events || []).find(event => event.event_type === 'customer_submitted_backup_payment_receipt_from_cabinet' && String(event?.metadata?.payment_id || '') === String(depositInvoice?.id || ''));
    const depositPaymentState = depositInvoice ? `<section class="manager-section"><h3>Возвратный залог · отдельный статический QR</h3><div class="manager-request">${escape(depositInvoice.status)} · ${Number(depositInvoice.amount || 0).toLocaleString('ru-RU')} сом · ${escape(depositInvoice.operation_id || '')}${hasActiveDeposit ? `<button class="danger manager-payment-revoke" data-revoke-payment="${order.id}">Отозвать QR залога</button>` : ''}</div><p class="manager-payment-warning">${depositInvoice.status === 'paid' ? '✓ Залог подтверждён и учтён отдельно от аренды.' : depositReceipt ? 'Чек залога получен. Сверьте поступление в банке, затем подтвердите оплату вручную.' : 'Клиенту показан отдельный QR только на возвратный залог. До прикрепления чека подтверждение недоступно.'}</p></section>` : '';
    const depositBlocksAdvance = hasActiveDeposit || (depositInvoice?.status === 'awaiting_payment' && order.status === 'payment_review');
    const correctionBreakdown = paymentBreakdown(order.payment);
    const savedCorrectionDraft = paymentCorrectionDrafts.get(String(order.id)) || {};
    const correctionRentalAmount = Number(savedCorrectionDraft.rentalAmount ?? rentalIncomeFromPayment(order.payment, order));
    const correctionDepositAmount = Number(savedCorrectionDraft.depositAmount ?? depositFromPayment(order.payment, order));
    const correctionDeliveryFee = Number(savedCorrectionDraft.deliveryFee ?? correctionBreakdown.delivery_fee ?? 0);
    const correctionReference = savedCorrectionDraft.reference ?? order.payment?.bank_transaction_id ?? '';
    const correctionReason = savedCorrectionDraft.reason ?? '';
    const paymentAccountingCorrection = isChiefAdmin && order.payment?.status === 'paid' && !['extension','reservation'].includes(String(order.payment?.purpose || ''))
      ? `<details class="manager-section manager-chief-tools" data-payment-accounting-correction="${order.id}" ${savedCorrectionDraft.open ? 'open' : ''}><summary><span>Исправить учёт оплаты</span><small>Только внутренний учёт</small></summary><p>Используйте, если при ручном подтверждении была введена неверная сумма. Банковский перевод не повторяется; исправление останется в журнале.</p><div class="manager-payment-create"><label>Аренда, сом<input data-correct-payment-rental type="number" min="0" max="1000000" step="1" value="${correctionRentalAmount}"></label><label>Возвратный залог, сом<input data-correct-payment-deposit type="number" min="0" max="1000000" step="1" value="${correctionDepositAmount}"></label><label>Доставка Rentop, сом<input data-correct-payment-delivery type="number" min="0" max="100000" step="1" value="${correctionDeliveryFee}"></label><label>ID операции / пометка<input data-correct-payment-reference type="text" maxlength="200" value="${escape(correctionReference)}" placeholder="Например: операция Bakai или наличные"></label><label>Причина исправления <span>обязательно</span><textarea data-correct-payment-reason maxlength="700" placeholder="Например: при ручном подтверждении ошибочно указали 1 сом вместо фактически полученной суммы.">${escape(correctionReason)}</textarea></label><button class="secondary" data-correct-payment-accounting="${order.id}">Исправить финансовый учёт</button></div></details>`
      : '';
    const extensionRequest = order.requests.find(request => ['extension','replacement'].includes(request.kind) && ['open','in_progress'].includes(request.status));
    const extensionPayment = (order.payments || []).find(payment => payment.purpose === 'extension' && extensionRequest && payment.request_id === extensionRequest.id && ['awaiting_payment','paid'].includes(payment.status));
    const replacementInfo = extensionRequest?.kind === 'replacement' ? `<br><strong>Замена:</strong> ${escape(extensionRequest.replacement_note || 'выбранная клиентом модель')} · разница ${Number(extensionRequest.replacement_difference || 0) >= 0 ? '+' : ''}${Number(extensionRequest.replacement_difference || 0).toLocaleString('ru-RU')} сом` : '';
    const isFreeExtension = Number(extensionRequest?.estimated_amount || 0) <= 0;
    const extensionAction = extensionRequest ? `<section class="manager-section"><h3>${extensionRequest.kind === 'replacement' ? 'Замена для продления' : 'Продление аренды'}</h3><div class="manager-request">+${Number(extensionRequest.requested_days || 0)} дн. · до ${date(extensionRequest.proposed_return_date)} · ${Number(extensionRequest.estimated_amount || 0).toLocaleString('ru-RU')} сом${replacementInfo}</div>${extensionPayment ? `<p>${extensionPayment.status === 'paid' ? extensionRequest.kind === 'replacement' ? '✓ Оплачено — ожидается физическая передача устройств.' : '✓ Оплачено — дата аренды обновлена.' : 'QR доплаты уже показан клиенту.'}</p>` : isFreeExtension ? `<div class="manager-actions"><button class="secondary" data-approve-free-extension="${order.id}" data-request-id="${extensionRequest.id}">Подтвердить без доплаты</button><button class="danger" data-reject-extension="${order.id}" data-request-id="${extensionRequest.id}">Отклонить запрос</button></div>` : `<div class="manager-payment-create"><label>Доплата за продление, сом<input data-extension-payment-amount type="number" min="1" max="1000000" step="1" value="${Number(extensionRequest.estimated_amount || 0)}"></label><button class="secondary" data-create-extension-payment="${order.id}" data-request-id="${extensionRequest.id}">Создать QR доплаты</button><button class="danger" data-reject-extension="${order.id}" data-request-id="${extensionRequest.id}">Отклонить запрос</button></div>`}</section>` : '';
    const exchangeAction = order.replacement_exchange_status === 'awaiting_exchange' && order.replacement_pending_laptop_id ? `<section class="manager-section"><h3>Физическая замена ноутбука</h3><p>Доплата и срок уже зафиксированы. Не меняйте устройство в заявке до фактической передачи обоих ноутбуков.</p><label>Способ передачи<select data-replacement-exchange-method><option value="arca_locker">ARCHA POINT</option><option value="rentop_courier">Курьер Rentop</option><option value="customer_courier">Курьерская служба клиента</option><option value="self_delivery">Самопривоз</option></select></label><label>Примечание к передаче<textarea data-replacement-exchange-note maxlength="1000" placeholder="Например: старый ноутбук и зарядка приняты, новый передан клиенту"></textarea></label><button class="secondary" data-confirm-replacement-exchange="${order.id}">Подтвердить физическую замену</button></section>` : '';
    const customerNote = order.customer_note ? `<section class="manager-section"><h3>Комментарий клиента</h3><div class="manager-request">${escape(order.customer_note)}</div></section>` : '';
    const supportCases = (order.supportCases || []).filter(item => item.status === 'open');
    const supportPanel = supportCases.length ? `<section class="manager-section"><h3>Открытые обращения клиента</h3><p>Клиент: <strong>${escape(order.customer_phone || 'номер не указан')}</strong> — можно связаться вручную или отправить ответ в кабинет ниже.</p><div class="manager-requests">${supportCases.map(item => `<div class="manager-request"><strong>${escape(({ rentop:'Вопрос к Rentop', archa:'Проблема с ARCHA POINT', archa_code_missing:'Не пришёл код ARCHA POINT', archa_locker_issue:'Постамат не выдаёт / не открывается', rental_issue:'Проблема с ноутбуком', delivery_status:'Статус доставки', delivery_change:'Перенос времени доставки', address_change:'Изменение адреса доставки', order_cancel:'Отмена заявки' }[item.kind] || item.kind))}</strong><br>${escape(item.customer_message || 'Сообщение не указано')}<br><small>${date(item.opened_at)}</small>${item.manager_reply ? `<p><strong>Ответ менеджера:</strong> ${escape(item.manager_reply)}</p>` : ''}<textarea data-support-reply="${escape(item.kind)}" maxlength="1500" placeholder="Напишите ответ клиенту — он появится в личном кабинете"></textarea><div class="manager-actions"><button class="secondary" data-reply-support="${order.id}" data-support-kind="${escape(item.kind)}">Отправить ответ</button><button class="secondary" data-resolve-support="${order.id}" data-support-kind="${escape(item.kind)}">Отметить решённым</button></div></div>`).join('')}</div></section>` : '';
    const altRequirements = Array.isArray(order.alternative_security_requirements) ? order.alternative_security_requirements : [];
    const altLabels = { alternative_security_video:'Видеообращение арендатора', alternative_security_address:'Подтверждение адреса', alternative_security_work:'Справка с работы', alternative_security_study:'Справка с учёбы' };
    const alternativeSecurityPanel = ['draft', 'pending_review'].includes(order.status) ? (() => {
      if (['requested', 'submitted'].includes(order.alternative_security_status)) {
        const pendingRequired = altRequirements.filter(kind => !latestDocuments.get(kind) || latestDocuments.get(kind)?.status === 'pending_review');
        const rejectedRequired = altRequirements.filter(kind => latestDocuments.get(kind)?.status === 'rejected');
        const contact = order.emergency_contact_name ? `<p>Экстренный контакт: ${escape(order.emergency_contact_name)} · ${escape(order.emergency_contact_relationship || 'родственник')} · ${escape(order.emergency_contact_phone || '—')}. Это не поручитель.</p>` : '';
        return `<section class="manager-section manager-alternative-security-review"><h3>Индивидуальное решение по залогу</h3><p>${escape(order.alternative_security_note || 'Запрошена дополнительная проверка вместо денежного залога.')} ${order.alternative_security_expires_at ? `Срок: ${date(order.alternative_security_expires_at)}.` : ''}</p>${contact}<p>Запрошено: ${altRequirements.map(kind => escape(altLabels[kind] || kind)).join(' · ') || '—'}.</p>${rejectedRequired.length ? `<p class="manager-payment-warning">Отклонены: ${rejectedRequired.map(kind => escape(altLabels[kind] || kind)).join(', ')}. Запросите новые файлы или откажите.</p>` : pendingRequired.length ? `<p>Ожидаем / проверяем: ${pendingRequired.map(kind => escape(altLabels[kind] || kind)).join(', ')}.</p>` : '<p>Все запрошенные файлы загружены. Откройте их выше и примите или отклоните каждый файл.</p>'}<label class="manager-alternative-security-decision"><span>Решение / причина</span><textarea data-alternative-security-note maxlength="700" placeholder="Например: видео и справка приняты; залог 0 сом по индивидуальному решению"></textarea></label><div class="manager-actions"><button class="secondary" data-decide-alternative-security="${order.id}" data-alternative-security-decision="approved" ${pendingRequired.length || rejectedRequired.length ? 'disabled' : ''}>Одобрить без залога</button><button class="danger" data-decide-alternative-security="${order.id}" data-alternative-security-decision="rejected">Отказать</button></div></section>`;
      }
      if (order.alternative_security_status === 'approved') return `<section class="manager-section"><h3>Индивидуальное решение по залогу</h3><p class="manager-request">✓ Дополнительная проверка одобрена ${order.alternative_security_decided_at ? date(order.alternative_security_decided_at) : ''}. Денежный залог установлен в 0 сом; ответственность арендатора по договору сохранена.</p></section>`;
      return `<details class="manager-section manager-alternative-security"><summary><span>Проверка без денежного залога</span><small>По решению менеджера</small></summary><p>Индивидуальная мера до выставления счёта. Видеообращение запрашивается всегда; ниже выберите только дополнительные документы. Контакт родственника — только для экстренной связи, не поручительство.</p><div class="manager-alternative-security-options"><label><input type="checkbox" data-alternative-security-requirement value="alternative_security_address"><span>Подтверждение адреса</span></label><label><input type="checkbox" data-alternative-security-requirement value="alternative_security_work"><span>Справка с места работы</span></label><label><input type="checkbox" data-alternative-security-requirement value="alternative_security_study"><span>Справка с места учёбы</span></label></div><label class="manager-alternative-security-note"><span>Пояснение клиенту</span><textarea data-alternative-security-note maxlength="700" placeholder="Например: можем рассмотреть выдачу без залога после дополнительной проверки"></textarea></label><div class="manager-actions"><button class="secondary" data-offer-alternative-security="${order.id}">Открыть проверку без залога</button></div></details>`;
    })() : '';
    const offerEvidence = order.offer_accepted_at ? `<section class="manager-section"><h3>Оферта и согласия</h3><div class="manager-request">Оферта ${escape(order.offer_version || '—')} · принята ${date(order.offer_accepted_at)} · SMS ${order.offer_otp_verified_at ? `подтверждён ${date(order.offer_otp_verified_at)}` : 'ещё не подтверждён'}</div></section>` : '';
    const isManualContract = Boolean(order.is_manual_contract) || order.entry_channel === 'whatsapp';
    const registryDraft = registryDrafts.get(String(order.id)) || {};
    const registryValue = (key, saved) => Object.hasOwn(registryDraft, key) ? registryDraft[key] : (saved || '');
    const identityRegistry = isManualContract || order.documents.some(document => ['identity','identity_front'].includes(document.kind))
      ? `<label>Номер паспорта / ID <span>${isManualContract ? 'перепишите с бумажного договора или оригинала документа' : 'перепишите после визуальной сверки'}</span><input data-registry-identity-number maxlength="80" value="${escape(registryValue('identityDocumentNumber', order.identity_document_number))}" placeholder="Например: ID1234567"></label><label>Кем выдан документ <input data-registry-identity-issuer maxlength="240" value="${escape(registryValue('identityDocumentIssuer', order.identity_document_issuer))}" placeholder="Строго как указано в документе"></label>`
      : '<div class="manager-registry-missing-id">Паспорт или ID клиента ещё не загружен — поля сверки личности появятся после загрузки документа.</div>';
    const identitySummary = order.identity_verified_at ? `Паспорт/ID сверены ${date(order.identity_verified_at)}${order.identity_verified_by ? ` · ${escape(order.identity_verified_by)}` : ''}.` : isManualContract ? 'Данные бумажного договора ещё не перенесены в реестр.' : 'Паспорт/ID ещё не сверены менеджером.';
    const legacyRegistryNote = isManualContract
      ? '<p class="manager-registry-legacy">Это ручная сделка по бумажному договору. Файлы загружать не нужно: внесите данные из договора и сохраните реестр.</p>'
      : (!order.residence_address || !order.supporting_document_type ? '<p class="manager-registry-legacy">Это заявка старого формата: адрес и тип подтверждающего документа тогда не собирались. Это не ошибка и не означает, что документ отклонён. Сверьте только файлы, которые показаны выше.</p>' : '');
    const registryNextStep = isManualContract
      ? 'После сохранения адрес, паспорт/ID и данные договора будут закреплены в реестре. Клиенту не требуется ничего загружать.'
      : registryReadyForPayment
        ? 'Сверка личности сохранена. Все данные реестра готовы — можно подтвердить сверку и перейти к выставлению оплаты.'
        : 'После сверки документов заполните номер ID и кем выдан документ, затем сохраните. Когда обязательные файлы приняты, появится действие перехода к выставлению оплаты.';
    const documentTypes = isManualContract
      ? ['Паспорт / ID-карта (бумажный договор)','Паспорт','ID-карта','Документ / скрин из Тундук','Иной официальный документ']
      : ['Справка с места жительства','Справка с места работы','Справка с места учёбы','Документ / скрин из Тундук','Иной официальный документ'];
    const plannedReturnMethod = registryValue('returnMethod', order.return_method);
    const plannedReturnLocker = registryValue('returnLockerAddress', order.return_locker_address);
    const canStartManualArchaReturn = isManualContract && ['issued','in_use'].includes(order.status) && plannedReturnMethod === 'arca_locker' && plannedReturnLocker.length >= 8;
    const manualReturnLaunch = canStartManualArchaReturn ? `<div class="manager-return-step"><b>Готовы начать возврат?</b><small>Откройте клиенту этап возврата: он получит SMS, войдёт в кабинет и сначала загрузит видео ноутбука и комплекта. Код постамата появится только после видео и оформления C2P-отправления.</small><button class="secondary" data-start-manual-archa-return="${order.id}">Открыть клиенту этап возврата</button></div>` : '';
    const manualReturnSettings = isManualContract ? `<section class="manager-registry-manual-return"><h4>Плановый возврат</h4><p>Выберите этот вариант, если клиент уже договорился вернуть ноутбук через постамат. В кабинете клиента выбор будет подставлен автоматически; клиент всё равно подтвердит запрос возврата сам.</p><label>Способ возврата<select data-registry-return-method><option value="">Клиент выберет позже</option><option value="arca_locker" ${plannedReturnMethod === 'arca_locker' ? 'selected' : ''}>ARCHA POINT — клиент возвращает лично</option></select></label><label>Постамат возврата<select data-registry-return-locker><option value="">Выберите постамат</option>${archaLocations.map(location => `<option value="${escape(location)}" ${plannedReturnLocker === location ? 'selected' : ''}>${escape(location)}</option>`).join('')}</select></label>${manualReturnLaunch}</section>` : '';
    const manualTermCorrection = isManualContract && ['issued','in_use'].includes(order.status) ? `<section class="manager-registry-manual-return"><h4>Исправить срок по бумажному договору</h4><p>Используйте только если при внесении сделки ошиблись в дате. Сумма аренды и залог не меняются; новое значение фиксируется в журнале.</p><label>Дата возврата по договору<input data-manual-rental-end-date type="date" value="${escape(order.rental_end_date || '')}" min="${escape(order.rental_start_date || '')}"></label><button class="secondary" data-correct-manual-term="${order.id}">Исправить срок</button></section>` : '';
    const registry = `<section class="manager-section manager-registry"><div class="manager-registry-heading"><div><p>${isManualContract ? 'РУЧНАЯ СДЕЛКА · БУМАЖНЫЙ ДОГОВОР' : 'ШАГ ПОСЛЕ ПРИЁМА ФАЙЛОВ'}</p><h3>${isManualContract ? 'Перенесите данные договора в реестр' : 'Сверка документов и внутренний реестр'}</h3></div><span>${isManualContract ? 'Договор на руках' : registryReadyForPayment ? 'Готово к оплате' : 'Нужна сверка'}</span></div>${isManualContract ? '<ol class="manager-registry-steps"><li>Перепишите адрес и данные паспорта/ID с бумажного договора.</li><li>Выберите документ, по которому проверяли личность.</li><li>Сохраните реестр — аренда уже активна, дополнительных файлов не нужно.</li></ol>' : '<ol class="manager-registry-steps"><li>Откройте документы выше и примите или отклоните каждый файл.</li><li>Сверьте паспорт/ID и внесите данные строго по документу.</li><li>Сохраните реестр — затем подтвердите сверку и перейдите к выставлению QR-счёта.</li></ol>'}${legacyRegistryNote}<div class="manager-registry-source"><div><span>Устройство</span><strong>${escape(order.laptop_title || '—')}</strong><small>S/N: ${escape(order.laptop_serial_number || 'не указан')} · инв. код: ${escape(order.laptop_inventory_code || 'не указан')}</small></div></div><div class="manager-registry-form"><h4>Данные для внутреннего реестра</h4><label class="manager-registry-wide">Адрес проживания клиента <span>${isManualContract ? 'перепишите из бумажного договора' : order.residence_address ? 'передан клиентом — исправьте только после уточнения' : 'старая заявка: уточните у клиента по телефону и внесите полный адрес'}</span><textarea data-registry-residence maxlength="500" placeholder="г. Бишкек, район, улица, дом, квартира">${escape(registryValue('residenceAddress', order.residence_address))}</textarea></label><label>Подтверждающий документ <span>${isManualContract ? 'документ, по которому подписан бумажный договор' : 'выберите тип файла, который сверяете'}</span><select data-registry-supporting-type><option value="">Выберите документ</option>${documentTypes.map(type => `<option value="${type}" ${registryValue('supportingDocumentType', order.supporting_document_type) === type ? 'selected' : ''}>${type}</option>`).join('')}</select></label>${identityRegistry}<label>Цель аренды / задачи клиента<textarea data-registry-purpose maxlength="600" placeholder="Например: монтаж видео, учёба, офисная работа">${escape(registryValue('rentalPurpose', order.rental_purpose))}</textarea></label><label>Заметка менеджера<textarea data-registry-note maxlength="2000" placeholder="Договорённости, комплектация, важные детали">${escape(registryValue('managerNote', order.manager_note))}</textarea></label><label>Состояние при возврате <span>заполняется только после возврата</span><textarea data-registry-return maxlength="2000" placeholder="После осмотра: корпус, зарядка, комплектность, замечания">${escape(registryValue('returnConditionNote', order.return_condition_note))}</textarea></label>${manualReturnSettings}${manualTermCorrection}<button class="secondary" data-save-registry="${order.id}">Сохранить данные договора и реестр</button></div><p class="manager-registry-status"><strong>${identitySummary}</strong> ${registryNextStep}</p></section>`;
    const benefits = (order.benefits || []).filter(item => item.status !== 'expired');
    const currentBenefit = benefits.find(item => item.status === 'approved') || benefits.find(item => item.status === 'pending_review') || null;
    const benefitPanel = currentBenefit ? `<section class="manager-section"><h3>Текущая льгота профиля</h3><div class="manager-request"><strong>${escape(benefitLabel(currentBenefit.benefit_type))}</strong> · ${escape(currentBenefit.status)}${currentBenefit.reviewer_note ? `<br>${escape(currentBenefit.reviewer_note)}` : ''}<br><small>Подано ${date(currentBenefit.created_at)}${currentBenefit.approved_at ? ` · принято ${date(currentBenefit.approved_at)}` : ''}</small></div><p>Срок аренды, одобренная льгота и персональный промокод складываются. Общая скидка ограничена 40%.</p></section>` : '';
    const loyaltyAction = order.status === 'completed' ? `<section class="manager-section"><h3>Лояльность клиента</h3><div class="manager-actions"><button class="secondary" data-issue-promo="${order.id}">Выдать персональный промокод</button></div><p>Промокод привязывается к номеру клиента и будет виден только в его личном кабинете.</p></section>` : '';
    const earlySettlement = order.status === 'completed' ? `<section class="manager-section"><h3>Итог досрочного возврата</h3>${order.early_return_settlement_type ? `<div class="manager-request">${escape(({ freeze_days:'Неиспользованные дни заморожены', partial_refund:'Частичный возврат согласован', no_compensation:'Компенсация не предоставляется' })[order.early_return_settlement_type] || order.early_return_settlement_type)}${order.early_return_settlement_amount != null ? ` · ${Number(order.early_return_settlement_amount).toLocaleString('ru-RU')} сом` : ''}${order.early_return_settlement_note ? `<br>${escape(order.early_return_settlement_note)}` : ''}</div>` : `<p>Выберите решение после физической приёмки. Возврат денег выполняется отдельно вручную; эта запись фиксирует договорённость и не проводит платёж сама.</p><label>Решение<select data-early-settlement-type><option value="freeze_days">Заморозить неиспользованные дни</option><option value="partial_refund">Частично вернуть сумму</option><option value="no_compensation">Компенсация не предоставляется</option></select></label><label>Сумма, сом (если применимо)<input data-early-settlement-amount type="number" min="0" max="1000000" step="1" value="0"></label><label>Пояснение клиенту<textarea data-early-settlement-note maxlength="1000" placeholder="Например: по решению Rentop возвращаем 500 сом после осмотра"></textarea></label><button class="secondary" data-settle-early-return="${order.id}">Зафиксировать решение</button>`}</section>` : '';
    const assetTools = isChiefAdmin ? `<section class="manager-section"><h3>Учёт устройства</h3><div class="manager-payment-create"><label>Заводской S/N<input data-asset-serial type="text" maxlength="160" value="${escape(order.laptop_serial_number || '')}" placeholder="Например: C02ABC123XYZ"></label><label>Инвентарный код Rentop<input data-asset-inventory type="text" maxlength="100" value="${escape(order.laptop_inventory_code || '')}" placeholder="Например: RT-0001"></label><button class="secondary" data-save-asset="${order.laptop_id}">Сохранить идентификаторы</button></div></section>` : '';
    const incidentCandidates = rentableLaptops.filter(laptop => String(laptop.id) !== String(order.laptop_id) && Number(laptop.daily_rate || 0) >= Number(order.daily_rate || 0));
    const incidentTools = order.status === 'incident' ? `${order.replacement_exchange_status === 'awaiting_exchange' ? '<p class="manager-request">Замена уже согласуется. Сначала подтвердите физическую передачу выше, затем закройте инцидент.</p>' : `<div class="manager-payment-create"><label>Равная или более дорогая модель<select data-incident-replacement-laptop><option value="">Выберите модель</option>${incidentCandidates.map(laptop => `<option value="${Number(laptop.id)}">${escape(laptop.title)} · ${Number(laptop.daily_rate || 0).toLocaleString('ru-RU')} сом/день</option>`).join('')}</select></label><label>Ответственность<select data-incident-fault-party><option value="rentop">Вина Rentop — замена без доплаты</option><option value="customer">Вина клиента — условия согласует менеджер</option></select></label><label>Передача<select data-incident-method><option value="rentop_courier">Курьер Rentop</option><option value="arca_locker">ARCHA POINT</option><option value="customer_courier">Курьерская служба клиента</option><option value="self_delivery">Самопривоз</option></select></label><button class="secondary" data-admin-offer-incident-replacement="${order.id}">Предложить замену</button></div>`}<button class="secondary" data-admin-resolve-incident="${order.id}">Разрешить инцидент</button>` : '';
    const testTools = order.is_test
      ? `<button class="danger" data-delete-test-order="${order.id}" data-order-reference="${escape(String(order.id).slice(0, 8).toUpperCase())}">Удалить тестовую заявку</button><p class="manager-action-note">Тестовая заявка: удаление потребует повторно ввести её номер.</p>`
      : `<button class="secondary" data-mark-test-order="${order.id}">Пометить как тестовую</button><p class="manager-action-note">Только для тренировочных заявок. После отметки её можно удалить даже из активных.</p>`;
    const mayReplaceBeforePayment = ['draft','pending_review'].includes(order.status);
    const replacementLaptops = rentableLaptops.filter(laptop => String(laptop.id) !== String(order.laptop_id));
    const pricedReplacementLaptops = replacementLaptops.filter(laptop => Number(laptop.daily_rate || laptop.dailyRate || 0) > 0);
    const selectedReplacement = rentableLaptops.find(laptop => String(laptop.id) === String(replacementSelections.get(String(order.id))));
    const replacementBeforePayment = mayReplaceBeforePayment ? `<div class="manager-prepayment-replacement"><input type="hidden" data-prepayment-replacement-laptop value="${escape(replacementSelections.get(String(order.id)) || '')}"><button class="manager-replacement-open" type="button" data-open-replacement-picker="${order.id}"><span>${selectedReplacement ? escape(selectedReplacement.title) : 'Выбрать новую модель для замены'}</span><small>${selectedReplacement ? `${Number(selectedReplacement.daily_rate || selectedReplacement.dailyRate || 0).toLocaleString('ru-RU')} сом/день · изменить` : 'Поиск по модели, назначению и ставке'}</small></button><label class="manager-replacement-reason"><span>Причина для клиента</span><textarea data-prepayment-replacement-reason maxlength="700" placeholder="Например: выбранная модель занята на ваши даты; предлагаем равноценную альтернативу."></textarea></label><div class="manager-actions"><button class="secondary" data-replace-prepayment-laptop="${order.id}" ${selectedReplacement && pricedReplacementLaptops.length ? '' : 'disabled'}>Заменить сразу и пересчитать</button><button class="secondary" data-offer-prepayment-replacement="${order.id}" ${selectedReplacement && pricedReplacementLaptops.length ? '' : 'disabled'}>Предложить клиенту</button></div><small>${pricedReplacementLaptops.length ? 'Каталог показывает модели по назначению и ставке. «Предложить клиенту» ничего не меняет до его согласия.' : 'Нет другой модели с заполненной ставкой аренды. Укажите ставку в каталоге — тогда она появится здесь.'}</small></div>` : '';
    const mayCancelUnissued = ['draft','pending_review','awaiting_payment','payment_review','reserved','confirmed','awaiting_archa_reservation','awaiting_locker_loading','awaiting_pickup'].includes(order.status);
    const buyoutTool = isChiefAdmin && ['issued','in_use','return_requested','awaiting_return_reservation','awaiting_return_dropoff','awaiting_return_collection','returned'].includes(order.status) ? `<div class="manager-chief-group manager-buyout-tool"><strong>Выкуп ноутбука</strong><p>Завершает эту аренду и снимает устройство с витрины. Для обычного возврата не используйте.</p><button class="danger" data-record-buyout="${order.id}">Зафиксировать выкуп</button></div>` : '';
    const adminTools = isChiefAdmin ? `<details class="manager-section manager-chief-tools"><summary><span>Служебные действия</span><small>Открыть</small></summary>${replacementBeforePayment ? `<div class="manager-chief-replacement"><strong>Заменить ноутбук в этой заявке</strong><span>Доступно до создания QR-счёта</span>${replacementBeforePayment}</div>` : ''}<details class="manager-dossier-tools"><summary>Досье и экспорт</summary><div class="manager-admin-links"><a class="cabinet-action secondary" href="/api/manager/dossier?order=${encodeURIComponent(order.id)}" target="_blank" rel="noopener">Открыть досье</a><a class="cabinet-action ghost" href="/api/manager/dossier?order=${encodeURIComponent(order.id)}&format=json">Скачать JSON</a></div></details>${order.status === 'returned' ? `<div class="manager-chief-group"><button class="secondary" data-admin-close="${order.id}">Завершить после физического осмотра</button></div>` : ''}${['issued','in_use','return_requested','awaiting_return_reservation','awaiting_return_dropoff','awaiting_return_collection','returned'].includes(order.status) ? `<div class="manager-chief-group"><button class="secondary" type="button" data-chief-complete-return="${escape(order.id)}">Ноутбук получен — завершить аренду</button><small>Если клиент не завершил возврат. Требуются подтверждение получения, состояние и причина.</small></div>` : ''}${buyoutTool}<details class="manager-chief-critical"><summary>Инцидент или отмена</summary><p>Используйте только для исключительных случаев. Все действия фиксируются в истории заявки.</p><div class="manager-actions">${incidentTools}${mayCancelUnissued ? `<button class="danger" data-cancel-unissued-order="${order.id}">Отменить до начала аренды</button>` : ''}${!['completed','cancelled','rejected','incident'].includes(order.status) ? `<button class="danger" data-admin-incident="${order.id}">Открыть инцидент</button>` : ''}</div></details><details class="manager-chief-critical manager-test-tools"><summary>Тестовая заявка</summary><p>Сначала пометьте тренировочную заявку. Затем появится удаление с подтверждением номера заявки.</p><div class="manager-actions">${testTools}</div></details></details>` : '';
    const handoffPanel = archaIssueHandoffPanel(order);
    const documentsPanel = `<section class="manager-section"><h3>Документы</h3><div class="manager-docs">${order.documents.length ? order.documents.map(document => documentCard(document, order.id)).join('') : '<span class="manager-empty">Документы ещё не загружены</span>'}</div></section>`;
    const requestsPanel = order.requests.length ? `<section class="manager-section"><h3>Запросы клиента</h3><div class="manager-requests">${order.requests.map(request => `<div class="manager-request">${escape(request.kind)} · ${escape(request.status)}${request.return_method ? ` · ${escape(request.return_method)}` : ''}${request.return_locker_address ? ` · ${escape(request.return_locker_address)}` : ''}${request.customer_message ? ` · ${escape(request.customer_message)}` : ''}</div>`).join('')}</div></section>` : '';
    const notificationHistory = notificationHistoryPanel(order);
    const directDocuments = pending ? (compactMobileQueue
      ? `<details class="manager-mobile-stage"><summary>Документы <small>${pending} на проверке</small></summary>${documentsPanel}</details>`
      : documentsPanel) : '';
    const details = `${pending ? '' : documentsPanel}${offerEvidence}${customerNote}${registry}${agreedPriceAction}${paymentState}${depositCollection}${depositPaymentState}${paymentAccountingCorrection}${notificationHistory}${lockerInstruction(order)}${assetTools}${benefitPanel}${loyaltyAction}${earlySettlement}${adminTools}${requestsPanel}`;
    const acceptedReturnVideo = order.documents.some(document => document.kind === 'return_video' && document.status === 'accepted');
    const returnAcceptance = order.status === 'returned'
      ? (acceptedReturnVideo
        ? `<section class="manager-return-acceptance"><h3>Приёмка возврата и акт</h3><label for="return-condition-${order.id}">Состояние после физического осмотра <span>обязательно</span></label><textarea id="return-condition-${order.id}" data-return-acceptance-condition maxlength="2000" placeholder="Например: корпус и экран без повреждений, зарядка и комплект на месте.">${escape(order.return_condition_note || '')}</textarea><p>Проверьте ноутбук физически и видео возврата. После подтверждения это описание войдёт в акт приёма‑передачи, а аренда будет завершена.</p><button data-complete-return="${order.id}">Подтвердить приём и сформировать акт</button></section>`
        : `<section class="manager-return-acceptance"><h3>Приёмка возврата</h3><p>Сначала откройте и примите видео возврата клиента. После этого здесь появится поле осмотра и кнопка формирования акта.</p></section>`)
      : '';
    const archiveDraftAction = order.status === 'draft' ? `<section class="manager-section"><p>Документы ещё не присланы. Черновик не попадает в «В работе» и вернётся туда автоматически после загрузки файлов.</p>${order.draft_archived_at ? '<small>Отложено до документов.</small>' : `<button class="secondary" data-archive-draft="${order.id}">Отложить до документов</button>`}</section>` : '';
    const changeHandoff = order.status === 'confirmed' ? `<div class="manager-handoff-change"><label>Изменить способ получения<select data-handoff-method><option value="">Выберите способ</option><option value="pickup">Самовывоз со склада</option><option value="delivery">Доставка курьером</option><option value="arca_locker">ARCHA POINT</option></select></label><p>Сначала согласуйте с клиентом место и время. Если ноутбук находится в постамате, сначала обеспечьте его фактическое извлечение.</p><button class="secondary" type="button" data-change-paid-handoff="${order.id}">Изменить получение</button></div>` : '';
    const pickupAction = order.delivery_type === 'pickup' && ['confirmed','awaiting_pickup'].includes(order.status) ? `<div class="manager-request"><strong>Самовывоз со склада</strong><br>${escape(order.delivery_address || 'Адрес уточняется')} · ${escape(order.delivery_preferred_time || 'время уточняется')}<p>${order.status === 'confirmed' ? 'Когда ноутбук будет доступен для выдачи, отметьте готовность. После фактической передачи начните аренду.' : 'Самовывоз подготовлен. После фактической передачи начните аренду кнопкой ниже.'}</p>${order.status === 'confirmed' ? `<button class="secondary" type="button" data-self-pickup-ready="${order.id}">Ноутбук готов к самовывозу</button>` : ''}<button class="secondary" type="button" data-confirm-self-handoff="${order.id}">Ноутбук передан клиенту — начать аренду</button><small>Видео состояния можно прикрепить; его отсутствие будет отмечено в журнале.</small></div>` : '';
    const workflowActions = `${pending ? `<button class="secondary" data-reject-all="${order.id}">Отклонить все с причиной</button>` : ''}${archiveDraftAction}${extensionAction}${exchangeAction}${paymentAction}${manualPaymentAction ? backupReceiptAction : ''}${manualPaymentAction}${pickupAction}${changeHandoff}${archaControls(order)}${deliveryControls(order)}${paymentReadiness}${action && !depositBlocksAdvance ? `<button data-order-action="advance" data-order="${order.id}" data-next-status="${action.next}">${action.label}</button>` : ''}`;
    const deliveryDetails = ['delivery','pickup'].includes(order.delivery_type) && (order.delivery_address || order.delivery_preferred_time) ? `<br><small>${escape(order.delivery_address || 'Адрес уточняется')} · ${escape(order.delivery_preferred_time || 'время уточняется')}</small>` : order.locker_address ? `<br><small>${escape(order.locker_address)}</small>` : '';
    const orderIndex = list.findIndex(item => String(item.id) === String(order.id));
    const isSelected = String(order.id) === String(selectedOrderId);
    const previous = list[orderIndex - 1];
    const next = list[orderIndex + 1];
    const isMobileDetail = compactMobileQueue && isSelected;
    const mobileOrderHeader = isMobileDetail ? `<div class="manager-mobile-order-header"><button type="button" data-close-manager-order aria-label="Вернуться к очереди">← <span>Очередь</span></button><strong>Заявка ${escape(String(order.id).slice(0,8).toUpperCase())}</strong><button type="button" data-close-manager-order aria-label="Закрыть заявку">×</button></div>` : '';
    const queueNavigation = isSelected ? `<div class="manager-order-queue-nav" aria-label="Навигация по рабочей очереди"><span>${list.length > 1 ? `В очереди: ${orderIndex + 1} из ${list.length}` : 'Открыта заявка'}</span><div>${!isMobileDetail ? '<button class="manager-order-close" type="button" data-close-manager-order aria-label="Свернуть заявку">×</button>' : ''}${list.length > 1 ? `<button type="button" data-select-order="${escape(previous?.id || '')}" ${previous ? '' : 'disabled'} aria-label="Предыдущая заявка">←</button><button type="button" data-select-order="${escape(next?.id || '')}" ${next ? '' : 'disabled'} aria-label="Следующая заявка">→</button>` : ''}</div></div>` : '';
    const fresh = isFreshOrder(order);
    const detailsOpen = openOrderDetails.has(String(order.id)) || (!compactMobileQueue && order.status === 'pending_review' && documentsReadyForPayment);
    const returnDeadline = order.rental_ends_at ? `<small>Вернуть до ${escape(bishkekMoment(order.rental_ends_at))} (Бишкек)</small>` : '<small>Время возврата будет рассчитано после фактической выдачи</small>';
    const mobileOrderFooter = isMobileDetail ? `<footer class="manager-mobile-order-footer"><button type="button" data-close-manager-order>Закрыть заявку</button></footer>` : '';
    return `<article class="manager-order ${isSelected ? 'is-selected' : 'is-queued'}${isMobileDetail ? ' is-mobile-detail' : ''}${fresh ? ' is-new' : ''}" data-manager-order="${order.id}" data-manager-return-method="${escape(order.return_method || '')}">${mobileOrderHeader}<div class="manager-order-top"><div><h2>${escape(order.laptop_title)}</h2><p>Заявка ${escape(String(order.id).slice(0,8).toUpperCase())} · ${escape(order.customer_name || 'Клиент не указал имя')}</p><p class="manager-order-created">Поступила: ${escape(date(order.created_at))}</p></div><span class="manager-status-pill ${escape(order.status)}">${fresh ? '● НОВАЯ' : escape(statusLabel(order.status))}</span></div>${!isSelected ? `<button class="manager-order-open" type="button" data-open-manager-order="${escape(order.id)}">Открыть заявку <span>→</span></button>` : ''}${queueNavigation}<div class="manager-order-grid"><div><span>Клиент</span><strong>${escape(order.customer_phone || '—')}</strong></div><div><span>Аренда / возврат</span><strong>${rentalPeriodLabel(order)}</strong>${returnDeadline}</div><div><span>Получение</span><strong>${escape(deliveryLabel(order))}${deliveryDetails}</strong></div><div><span>Сумма аренды</span><strong>${Number(order.total_amount || 0).toLocaleString('ru-RU')} сом</strong></div><div><span>Залог / скидка</span><strong>${Number(order.deposit_amount || 0).toLocaleString('ru-RU')} сом · ${Number(order.discount_percent || 0)}%</strong></div></div>${directDocuments}${alternativeSecurityPanel}${supportPanel}${returnAcceptance}${handoffPanel}${workflowActions ? `<div class="manager-actions manager-workflow-actions">${workflowActions}</div>` : ''}<p class="manager-order-feedback" data-order-feedback="${order.id}" hidden></p><details class="manager-order-details" ${detailsOpen ? 'open' : ''}><summary><span><strong>Детали заявки</strong><small>Документы, реестр, оплата и служебные действия</small></span><em>Открыть</em></summary><div class="manager-order-details-content">${details}</div></details>${mobileOrderFooter}</article>`;
  }).join('') : '<div class="manager-empty">По этому фильтру заявок нет.</div>';
  if (archiveSelectionMode) ordersEl.querySelectorAll('[data-manager-order]').forEach(card => {
    const order = list.find(item => String(item.id) === card.dataset.managerOrder);
    if (!order || (filter !== 'archive' && !canSelectForArchive(order))) return;
    const label = document.createElement('label');
    label.className = 'manager-archive-choice';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.dataset.archiveSelect = String(order.id); checkbox.checked = archiveSelection.has(String(order.id));
    label.append(checkbox, document.createTextNode(filter === 'archive' ? ' Выбрать для возврата' : ' Выбрать в архив'));
    card.querySelector('.manager-order-top')?.prepend(label);
  });
  const archiveCount = document.getElementById('manager-archive-count');
  if (archiveCount) { archiveCount.hidden = !archiveSelectionMode; archiveCount.textContent = `Выбрано: ${archiveSelection.size}`; }
  const archiveApply = document.getElementById('manager-archive-apply');
  if (archiveApply) { archiveApply.hidden = !archiveSelectionMode; archiveApply.textContent = filter === 'archive' ? 'Вернуть выбранные' : 'В архив'; }
  const archiveSelectAll = document.getElementById('manager-archive-select-all');
  if (archiveSelectAll) archiveSelectAll.hidden = !archiveSelectionMode;
  const archiveMode = document.getElementById('manager-archive-mode');
  if (archiveMode) archiveMode.textContent = archiveSelectionMode ? 'Отменить выбор' : (filter === 'archive' ? 'Выбрать для возврата' : 'Выбрать заявки');
  if (compactMobileQueue) compactMobileOrderSections();
  restoreManagerCardUi();
  window.requestAnimationFrame(() => {
    window.scrollTo({ top:scrollPosition, behavior:'auto' });
    if (String(selectedOrderId || '') !== selectedOrderBeforeRender) return;
    const selectedOrder = ordersEl.querySelector('.manager-order.is-selected');
    if (selectedOrder) selectedOrder.scrollTop = resetSelectedOrderScroll ? 0 : selectedOrderScrollTop;
    mobileOrderStartAtTop = false;
  });
}

function compactMobileOrderSections() {
  ordersEl.querySelectorAll('.manager-order.is-selected .manager-order-details > section.manager-section, .manager-order.is-selected .manager-order-details-content > section.manager-section').forEach(section => {
    const heading = section.querySelector(':scope > h3');
    if (!heading) return;
    const disclosure = document.createElement('details');
    disclosure.className = 'manager-mobile-stage';
    const summary = document.createElement('summary');
    summary.textContent = heading.textContent.trim();
    disclosure.append(summary);
    [...section.childNodes].forEach(node => { if (node !== heading) disclosure.append(node); });
    section.replaceWith(disclosure);
  });
}

function hasManagerDraft() {
  if (pendingPaymentOrders.size) return true;
  // Saved registry values must not pause live sync forever. Pause only while
  // a manager is actively typing or selecting a value.
  return Boolean(document.activeElement?.matches('.manager-order textarea, .manager-order input, .manager-order select'));
}
async function load(silent = false, include = '') { if (activeLoad) return activeLoad; const refreshLabel = refreshButton?.textContent; if (!silent) { statusEl.textContent = 'Обновляем заявки и статусы оплаты…'; if (refreshButton) { refreshButton.disabled = true; refreshButton.textContent = 'Обновляем…'; } } activeLoad = (async () => { const readArchiveRevision = archiveRevision; try { const data = await api('GET', undefined, include); if (readArchiveRevision !== archiveRevision) return; const incomingOrders = Array.isArray(data.orders) ? data.orders : null; if (!incomingOrders) throw new Error('Панель вернула неполные данные. Текущая очередь оставлена на экране.'); const keepVisibleQueue = orders.length > 0 && incomingOrders.length === 0; if (!keepVisibleQueue) orders = incomingOrders; rentableLaptops = Array.isArray(data.rentableLaptops) ? data.rentableLaptops : rentableLaptops; managerPromos = Array.isArray(data.promos) ? data.promos : managerPromos; b2bLeads = Array.isArray(data.b2bLeads) ? data.b2bLeads : b2bLeads; laptopSales = Array.isArray(data.sales) ? data.sales : laptopSales; isChiefAdmin = Boolean(data.isChiefAdmin); if (catalogOpenButton) catalogOpenButton.hidden = !isChiefAdmin; if (sidebarCatalogButton) sidebarCatalogButton.hidden = !isChiefAdmin; if (manualRentalOpenButton) manualRentalOpenButton.hidden = !isChiefAdmin; if (salesOpenButton) salesOpenButton.hidden = !isChiefAdmin; if (sidebarSalesButton) sidebarSalesButton.hidden = !isChiefAdmin; if (testSmsButton) testSmsButton.hidden = !isChiefAdmin; gate.hidden = true; if (!catalogPanel.hidden || !promoPanel?.hidden) { renderPromoManager(); } else if (!b2bPanel?.hidden) { renderB2BManager(); } else if (!helpPanel?.hidden) { /* keep the manager guide visible */ } else if (!financePanel?.hidden) { renderFinanceReport(); } else if (!manualRentalPanel?.hidden) { /* keep the manual deal form visible */ } else if (!salesPanel?.hidden) { renderSalesManager(); } else dashboard.hidden = false; const stamp = new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date()); statusEl.textContent = keepVisibleQueue ? `Связь с базой нестабильна: пустой ответ не применён. Показана последняя очередь · ${stamp}` : `${silent ? 'Синхронизировано' : 'Обновлено'}: ${stamp}`; render(); } catch (error) { if (error.status === 401) { dashboard.hidden = true; if (catalogOpenButton) catalogOpenButton.hidden = true; if (sidebarCatalogButton) sidebarCatalogButton.hidden = true; if (manualRentalOpenButton) manualRentalOpenButton.hidden = true; if (salesOpenButton) salesOpenButton.hidden = true; if (sidebarSalesButton) sidebarSalesButton.hidden = true; if (testSmsButton) testSmsButton.hidden = true; gate.hidden = false; statusEl.textContent = ''; return; } if (orders.length) { dashboard.hidden = false; gate.hidden = true; if (!silent) statusEl.textContent = `Не удалось обновить данные. Показана последняя очередь: ${error.message}`; return; } dashboard.hidden = true; gate.hidden = true; if (!silent) statusEl.textContent = error.message; } finally { if (!silent && refreshButton) { refreshButton.disabled = false; refreshButton.textContent = refreshLabel || 'Обновить'; } activeLoad = null; } })(); return activeLoad; }
function setMobileNav(open) {
  const wasOpen = document.body.classList.contains('manager-mobile-nav-open');
  if (open && !wasOpen) {
    mobileNavScrollY = window.scrollY;
    document.body.style.top = `-${mobileNavScrollY}px`;
  }
  managerSidebar?.classList.toggle('is-mobile-open', open);
  mobileNavBackdrop.hidden = !open;
  mobileNavToggle?.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('manager-mobile-nav-open', open);
  if (!open && wasOpen) {
    document.body.style.top = '';
    window.scrollTo({ top:mobileNavScrollY, behavior:'auto' });
  }
}
function setFilter(nextFilter) { if (nextFilter !== filter) archiveSelection.clear(); if (!catalogPanel.hidden) catalogPanel.hidden = true; if (promoPanel && !promoPanel.hidden) promoPanel.hidden = true; if (b2bPanel && !b2bPanel.hidden) b2bPanel.hidden = true; if (helpPanel && !helpPanel.hidden) helpPanel.hidden = true; if (financePanel && !financePanel.hidden) financePanel.hidden = true; if (manualRentalPanel && !manualRentalPanel.hidden) manualRentalPanel.hidden = true; if (salesPanel && !salesPanel.hidden) salesPanel.hidden = true; dashboard.hidden = false; filter = nextFilter; setMobileNav(false); document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('is-active', item.dataset.filter === filter)); render(); }

refreshButton?.addEventListener('click', async () => {
  // If automatic synchronization has started milliseconds earlier, wait for it
  // and then make the explicit manager refresh a fresh request.
  if (activeLoad) await activeLoad;
  await load(false);
});
clearTestOrdersButton?.addEventListener('click', async () => {
  const phone = normalizePhone(window.prompt('Введите номер, для которого нужно удалить помеченные тестовые заявки:', ''));
  if (!phone) { statusEl.textContent = 'Введите номер в формате +996XXXXXXXXX.'; return; }
  const confirmation = normalizePhone(window.prompt(`Будут удалены только заявки, уже помеченные как тестовые, включая активные. Повторно введите номер ${phone}:`, ''));
  if (confirmation !== phone) { statusEl.textContent = 'Очистка отменена: номер подтверждения не совпал.'; return; }
  const original = clearTestOrdersButton.textContent;
  clearTestOrdersButton.disabled = true;
  clearTestOrdersButton.textContent = 'Очищаем…';
  try {
    const result = await api('POST', { action:'delete_test_orders_by_phone', phone, confirmation });
    const deleted = new Set((result.deletedOrderIds || []).map(String));
    orders = orders.filter(order => !deleted.has(String(order.id)));
    if (deleted.has(String(selectedOrderId || ''))) selectedOrderId = '';
    const skipped = Number(result.skippedCount || 0);
    statusEl.textContent = `${result.message}${skipped ? ` Активных/выданных пропущено: ${skipped}.` : ''}`;
    render();
    await load(true);
  } catch (error) { statusEl.textContent = error.message; }
  finally { clearTestOrdersButton.disabled = false; clearTestOrdersButton.textContent = original; }
});
window.setInterval(() => {
  // The manual refresh remains instant. Background refresh is deliberately
  // slow, and is entirely skipped while a manager edits a selected order.
  if (dashboard.hidden || hasManagerDraft()) return;
  load(true);
}, 60000);
testBakaiButton?.addEventListener('click', async () => {
  testBakaiButton.disabled = true;
  const original = testBakaiButton.textContent;
  testBakaiButton.textContent = 'Проверяем…';
  bakaiMessage('Проверяем конфигурацию Bakai и маршрут GenerateQR. QR и платёж не создаются.');
  try {
    const result = await api('POST', { action:'check_bakai_connection' });
    bakaiMessage(result.message || 'Авторизация Bakai успешна.', 'success');
  } catch (error) {
    bakaiMessage(error.message, 'error');
  } finally {
    testBakaiButton.disabled = false;
    testBakaiButton.textContent = original;
  }
});
testTelegramButton?.addEventListener('click', async () => {
  testTelegramButton.disabled = true;
  const original = testTelegramButton.textContent;
  testTelegramButton.textContent = 'Отправляем…';
  bakaiMessage('Отправляем тест в Telegram…');
  try {
    const result = await api('POST', { action:'test_manager_notification' });
    bakaiMessage(result.message || 'Тест отправлен в Telegram.', 'success');
  } catch (error) {
    bakaiMessage(error.message, 'error');
  } finally {
    testTelegramButton.disabled = false;
    testTelegramButton.textContent = original;
  }
});
testSmsButton?.addEventListener('click', async () => {
  if (!window.confirm('Отправить ТОЛЬКО на ваш рабочий номер тестовое SMS «проверка API»? Клиентам оно не отправляется.')) return;
  testSmsButton.disabled = true;
  const original = testSmsButton.textContent;
  testSmsButton.textContent = 'Отправляем…';
  bakaiMessage('Отправляем тестовое SMS на рабочий номер…');
  try {
    const result = await api('POST', { action:'test_nikita_sms' });
    bakaiMessage(result.message || 'Тестовое SMS отправлено.', 'success');
  } catch (error) {
    bakaiMessage(error.message, 'error');
  } finally {
    testSmsButton.disabled = false;
    testSmsButton.textContent = original;
  }
});

let manualRentalLaptopIds = [];

function manualRentalAvailableLaptops() {
  return rentableLaptops.filter(laptop => laptop.category === 'rent' && laptop.is_visible !== false);
}

function manualRentalDays() {
  const start = manualRentalForm?.elements.startDate?.value;
  const end = manualRentalForm?.elements.endDate?.value;
  if (!start || !end) return 2;
  const days = Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86_400_000);
  return Math.max(2, days || 0);
}

function manualRentalLaptopById(id) {
  return manualRentalAvailableLaptops().find(laptop => String(laptop.id) === String(id));
}

function renderManualRentalLaptopChoices() {
  if (!manualRentalLaptop) return;
  const options = manualRentalAvailableLaptops()
    .filter(laptop => !manualRentalLaptopIds.includes(String(laptop.id)))
    .map(laptop => `<option value="${escape(laptop.id)}">${escape(laptop.title || laptop.name || `Ноутбук #${laptop.id}`)} · ${Number(laptop.daily_rate || laptop.dailyRate || 0).toLocaleString('ru-RU')} сом/день</option>`)
    .join('');
  manualRentalLaptop.innerHTML = `<option value="">Выберите фактически переданный ноутбук</option>${options}`;
}

function manualRentalItemAmount(laptop) {
  return Math.max(1, Math.round(manualRentalItemDailyRate(laptop) * manualRentalDays()));
}

const manualRentalDailyRates = new Map();
function manualRentalItemDailyRate(laptop) {
  const saved = Number(manualRentalDailyRates.get(String(laptop?.id)));
  return Math.max(1, Number.isFinite(saved) && saved > 0 ? saved : Number(laptop?.daily_rate || laptop?.dailyRate || 0));
}

function renderManualRentalItems() {
  if (!manualRentalItems) return;
  const selected = manualRentalLaptopIds.map(manualRentalLaptopById).filter(Boolean);
  if (!selected.length) {
    manualRentalItems.innerHTML = '<p class="manager-manual-rental-empty">Добавьте хотя бы один переданный ноутбук.</p>';
    return;
  }
  const days = manualRentalDays();
  manualRentalItems.innerHTML = `<div class="manager-manual-rental-items-head"><strong>Ноутбуки в аренде · ${days} ${days === 2 ? 'дня' : days < 5 ? 'дня' : 'дней'}</strong><span>Аренда за весь срок: <b data-manual-rental-total>0</b> сом</span></div>${selected.map(laptop => {
    const title = laptop.title || laptop.name || `Ноутбук #${laptop.id}`;
    const dailyRate = manualRentalItemDailyRate(laptop);
    return `<article class="manager-manual-rental-item" data-manual-rental-item="${escape(laptop.id)}"><div><strong>${escape(title)}</strong><small data-manual-rental-item-total>${days} ${days === 2 ? 'дня' : days < 5 ? 'дня' : 'дней'} × ${dailyRate.toLocaleString('ru-RU')} сом = ${manualRentalItemAmount(laptop).toLocaleString('ru-RU')} сом</small></div><label>Ставка, сом/день<input data-manual-rental-item-rate type="number" min="1" step="1" value="${dailyRate}" required></label><button class="secondary" data-manual-rental-remove="${escape(laptop.id)}" type="button" aria-label="Убрать ${escape(title)}">Убрать</button></article>`;
  }).join('')}`;
  syncManualRentalTotal();
}

function selectedManualRentalItems() {
  return [...(manualRentalItems?.querySelectorAll('[data-manual-rental-item]') || [])].map(item => ({
    laptopId:item.dataset.manualRentalItem,
    rentalAmount:Number(item.querySelector('[data-manual-rental-item-rate]')?.value || 0) * manualRentalDays()
  }));
}

function syncManualRentalTotal() {
  const total = selectedManualRentalItems().reduce((sum, item) => sum + Math.max(0, Number(item.rentalAmount || 0)), 0);
  const target = manualRentalItems?.querySelector('[data-manual-rental-total]');
  if (target) target.textContent = total.toLocaleString('ru-RU');
  const summary = document.getElementById('manager-manual-rental-summary');
  if (summary) {
    const deposit = Math.max(0, Number(manualRentalForm?.elements.depositAmount?.value || 0));
    const delivery = Math.max(0, Number(manualRentalForm?.elements.deliveryAmount?.value || 0));
    summary.textContent = `К оплате за ${manualRentalDays()} дня: аренда ${total.toLocaleString('ru-RU')} сом + залог ${deposit.toLocaleString('ru-RU')} сом + доставка ${delivery.toLocaleString('ru-RU')} сом = ${(total + deposit + delivery).toLocaleString('ru-RU')} сом.`;
  }
  return total;
}

function syncManualRentalDates() {
  const startInput = manualRentalForm?.elements.startDate;
  const endInput = manualRentalForm?.elements.endDate;
  if (!startInput || !endInput || !startInput.value) return;
  const minimumEnd = moveIsoDate(startInput.value, { days:1 });
  endInput.min = minimumEnd;
  if (!endInput.value || endInput.value < minimumEnd) endInput.value = minimumEnd;
}

function addManualRentalLaptop() {
  const id = String(manualRentalLaptop?.value || '');
  if (!id || manualRentalLaptopIds.includes(id)) return;
  manualRentalLaptopIds = [...manualRentalLaptopIds, id];
  const laptop = manualRentalLaptopById(id);
  if (laptop) manualRentalDailyRates.set(id, Number(laptop.daily_rate || laptop.dailyRate || 0));
  renderManualRentalLaptopChoices();
  renderManualRentalItems();
}

function showManualRentalPanel() {
  if (!manualRentalPanel || !manualRentalForm) return;
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = true;
  if (helpPanel) helpPanel.hidden = true;
  if (financePanel) financePanel.hidden = true;
  manualRentalLaptopIds = [];
  manualRentalDailyRates.clear();
  renderManualRentalLaptopChoices();
  renderManualRentalItems();
  const startInput = manualRentalForm.elements.startDate;
  const endInput = manualRentalForm.elements.endDate;
  if (startInput && !startInput.value) startInput.value = bishkekIsoDate();
  if (endInput && !endInput.value) endInput.value = moveIsoDate(startInput?.value || bishkekIsoDate(), { days:1 });
  syncManualRentalDates();
  manualRentalPanel.hidden = false;
  syncManualRentalTotal();
  statusEl.textContent = 'Внесите только уже состоявшуюся сделку. Минимальный срок ручной аренды — 2 оплачиваемых дня.';
  manualRentalForm.elements.customerName?.focus();
}
function closeManualRentalPanel() {
  if (!manualRentalPanel) return;
  manualRentalPanel.hidden = true;
  dashboard.hidden = false;
  render();
}
function showSalesPanel() {
  if (!salesPanel) return;
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = true;
  if (helpPanel) helpPanel.hidden = true;
  if (financePanel) financePanel.hidden = true;
  if (manualRentalPanel) manualRentalPanel.hidden = true;
  salesPanel.hidden = false;
  renderSalesManager();
  statusEl.textContent = 'Открыт отдельный журнал продаж. Выкупленные ноутбуки не попадают в историю аренд.';
}
function closeSalesPanel() {
  if (!salesPanel) return;
  salesPanel.hidden = true;
  dashboard.hidden = false;
  render();
}
manualRentalOpenButton?.addEventListener('click', showManualRentalPanel);
manualRentalCloseButton?.addEventListener('click', closeManualRentalPanel);
salesOpenButton?.addEventListener('click', showSalesPanel);
sidebarSalesButton?.addEventListener('click', showSalesPanel);
salesCloseButton?.addEventListener('click', closeSalesPanel);
manualRentalAddLaptop?.addEventListener('click', addManualRentalLaptop);
manualRentalItems?.addEventListener('click', event => {
  const button = event.target.closest('[data-manual-rental-remove]');
  if (!button) return;
  manualRentalLaptopIds = manualRentalLaptopIds.filter(id => id !== String(button.dataset.manualRentalRemove));
  renderManualRentalLaptopChoices();
  renderManualRentalItems();
});
manualRentalItems?.addEventListener('input', event => {
  if (event.target.matches('[data-manual-rental-item-rate]')) {
    const item = event.target.closest('[data-manual-rental-item]');
    const rate = Math.max(1, Number(event.target.value || 0));
    if (item) {
      manualRentalDailyRates.set(String(item.dataset.manualRentalItem), rate);
      const itemTotal = item.querySelector('[data-manual-rental-item-total]');
      const days = manualRentalDays();
      if (itemTotal) itemTotal.textContent = `${days} ${days === 2 ? 'дня' : days < 5 ? 'дня' : 'дней'} × ${rate.toLocaleString('ru-RU')} сом = ${(rate * days).toLocaleString('ru-RU')} сом`;
    }
    syncManualRentalTotal();
  }
});
manualRentalForm?.addEventListener('input', event => {
  if (event.target.matches('[name="depositAmount"], [name="deliveryAmount"]')) syncManualRentalTotal();
});
manualRentalForm?.addEventListener('change', event => {
  if (!event.target.matches('[name="startDate"], [name="endDate"]')) return;
  syncManualRentalDates();
  renderManualRentalItems();
});

// A manager often types the local nine digits copied from WhatsApp.  The
// server correctly stores every customer under the canonical +996 number, so
// make that conversion here instead of rejecting an otherwise valid rental.
function normalizeManualRentalPhoneInput() {
  const input = manualRentalForm?.elements.customerPhone;
  if (!input) return '';
  const normalized = normalizePhone(input.value);
  if (normalized) {
    input.value = normalized;
    input.setCustomValidity('');
  }
  return normalized;
}

manualRentalForm?.elements.customerPhone?.addEventListener('blur', normalizeManualRentalPhoneInput);
manualRentalForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = manualRentalForm.querySelector('[type="submit"]');
  const fields = new FormData(manualRentalForm);
  const customerPhone = normalizeManualRentalPhoneInput();
  const items = selectedManualRentalItems();
  const payload = {
    action:'create_manual_rental',
    items, customerName:fields.get('customerName'), customerPhone,
    startDate:fields.get('startDate'), endDate:fields.get('endDate'),
    depositAmount:fields.get('depositAmount'), deliveryAmount:fields.get('deliveryAmount'), paymentReference:fields.get('paymentReference'),
    deliveryAddress:fields.get('deliveryAddress'), managerNote:fields.get('managerNote'), contractSigned:fields.get('contractSigned') === 'on'
  };
  if (!items.length || items.some(item => !item.laptopId || !Number.isFinite(item.rentalAmount) || item.rentalAmount <= 0) || !payload.customerName || !payload.customerPhone || !payload.startDate || !payload.endDate || !payload.paymentReference || !payload.deliveryAddress || !payload.contractSigned) {
    statusEl.textContent = 'Заполните обязательные поля и подтвердите бумажный договор.';
    return;
  }
  if (!/^\+996\d{9}$/.test(payload.customerPhone)) {
    const input = manualRentalForm.elements.customerPhone;
    input?.setCustomValidity('Введите номер в формате +996XXXXXXXXX.');
    input?.reportValidity();
    statusEl.textContent = 'Введите номер клиента полностью: +996XXXXXXXXX.';
    return;
  }
  const itemCount = items.length;
  if (!window.confirm(`Создать активную аренду: ${itemCount} ${itemCount === 1 ? 'ноутбук' : itemCount < 5 ? 'ноутбука' : 'ноутбуков'}? QR не будет создан, деньги не будут списаны. Всё сразу появится у клиента в личном кабинете.`)) return;
  const original = submit.textContent;
  submit.disabled = true;
  submit.textContent = 'Создаём…';
  try {
    const result = await api('POST', payload);
    manualRentalForm.reset();
    manualRentalDailyRates.clear();
    closeManualRentalPanel();
    filter = 'active';
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('is-active', item.dataset.filter === filter));
    await load(true);
    statusEl.textContent = result.message || 'Ручная аренда внесена.';
  } catch (error) {
    statusEl.textContent = /failed to fetch|networkerror|network request failed/i.test(String(error?.message || error))
      ? 'Связь с сервером прервалась, и создание не подтверждено. Обновите «Аренды» и найдите клиента по номеру; если записи нет, отправьте форму ещё раз.'
      : error.message;
  } finally {
    submit.disabled = false;
    submit.textContent = original;
  }
});
if (clearTestsButton) clearTestsButton.hidden = true;
document.querySelector('.manager-filters').addEventListener('click', event => { const button = event.target.closest('[data-filter]'); if (button) { archiveSelection.clear(); setFilter(button.dataset.filter); } });
document.getElementById('manager-archive-mode')?.addEventListener('click', () => {
  archiveSelectionMode = !archiveSelectionMode;
  archiveSelection.clear();
  document.getElementById('manager-archive-feedback').textContent = '';
  render();
});
document.getElementById('manager-archive-select-all')?.addEventListener('click', () => {
  const eligible = visibleOrders().filter(order => filter === 'archive' || canSelectForArchive(order));
  const allSelected = eligible.length && eligible.every(order => archiveSelection.has(String(order.id)));
  eligible.forEach(order => allSelected ? archiveSelection.delete(String(order.id)) : archiveSelection.add(String(order.id)));
  render();
});
document.getElementById('manager-archive-apply')?.addEventListener('click', async event => {
  const button = event.currentTarget;
  const feedback = document.getElementById('manager-archive-feedback');
  const ids = [...archiveSelection];
  if (!ids.length) { feedback.textContent = 'Сначала выберите заявки.'; return; }
  const archived = filter !== 'archive';
  if (!window.confirm(`${archived ? 'Переместить в архив' : 'Вернуть из архива'} выбранные заявки: ${ids.length}? Статус и оплата не изменятся.`)) return;
  button.disabled = true;
  feedback.textContent = archived ? 'Переносим заявки в архив…' : 'Возвращаем заявки…';
  try {
    const result = await api('POST', { action:'set_manager_archive', orderIds:ids, archived });
    archiveRevision += 1;
    (result.orders || []).forEach(updated => { const order = orders.find(item => String(item.id) === String(updated.id)); if (order) Object.assign(order, updated); });
    archiveSelection.clear(); archiveSelectionMode = false; render(); feedback.textContent = result.message; statusEl.textContent = result.message;
  } catch (error) { feedback.textContent = `Не удалось выполнить действие: ${error.message}`; statusEl.textContent = error.message; }
  finally { button.disabled = false; }
});
mobileNavToggle?.addEventListener('click', () => setMobileNav(!managerSidebar?.classList.contains('is-mobile-open')));
mobileNavClose?.addEventListener('click', () => setMobileNav(false));
mobileNavBackdrop?.addEventListener('click', () => setMobileNav(false));
document.getElementById('manager-replacement-picker-close')?.addEventListener('click', closeReplacementPicker);
document.getElementById('manager-replacement-picker-cancel')?.addEventListener('click', closeReplacementPicker);
replacementPicker?.addEventListener('click', event => { if (event.target === replacementPicker) closeReplacementPicker(); });
replacementPickerSearch?.addEventListener('input', () => { replacementPickerState.query = replacementPickerSearch.value; renderReplacementPicker(); });
replacementPickerFilters?.addEventListener('click', event => { const button = event.target.closest('[data-replacement-filter]'); if (!button) return; replacementPickerState.filter = button.dataset.replacementFilter; renderReplacementPicker(); });
replacementPickerFilterSelect?.addEventListener('change', () => { replacementPickerState.filter = replacementPickerFilterSelect.value; renderReplacementPicker(); });
replacementPickerList?.addEventListener('click', event => { const option = event.target.closest('[data-replacement-option]'); if (!option) return; replacementPickerState.selectedId = option.dataset.replacementOption; renderReplacementPicker(); });
replacementPickerConfirm?.addEventListener('click', () => {
  if (!replacementPickerState.orderId || !replacementPickerState.selectedId) return;
  const orderId = String(replacementPickerState.orderId);
  const laptopId = String(replacementPickerState.selectedId);
  const laptop = rentableLaptops.find(item => String(item.id) === laptopId);
  replacementSelections.set(orderId, laptopId);
  const card = ordersEl.querySelector(`[data-manager-order="${orderId}"]`);
  const input = card?.querySelector('[data-prepayment-replacement-laptop]');
  const opener = card?.querySelector('[data-open-replacement-picker]');
  const recalculate = card?.querySelector('[data-replace-prepayment-laptop]');
  if (input) input.value = laptopId;
  if (opener && laptop) {
    const title = opener.querySelector('span');
    const detail = opener.querySelector('small');
    if (title) title.textContent = laptop.title;
    if (detail) detail.textContent = `${Number(laptop.daily_rate || laptop.dailyRate || 0).toLocaleString('ru-RU')} сом/день · изменить`;
  }
  if (recalculate) recalculate.disabled = false;
  closeReplacementPicker();
});
document.addEventListener('touchmove', event => {
  if (document.body.classList.contains('manager-mobile-nav-open') && !managerSidebar?.contains(event.target)) event.preventDefault();
}, { passive:false });
document.querySelector('.manager-sidebar-nav')?.addEventListener('click', event => { const button = event.target.closest('[data-filter]'); if (button) setFilter(button.dataset.filter); const dashboardButton = event.target.closest('[data-open-dashboard]'); if (dashboardButton) setFilter('all'); });
statsEl.addEventListener('click', event => { const button = event.target.closest('[data-filter]'); if (!button) return; if (button.dataset.financeFocus === 'held-deposits') { openHeldDepositsReport(); return; } if (button.dataset.financeFocus) { openFinanceReport(button.dataset.financeFocus); return; } setFilter(button.dataset.filter); });
returnAlert?.addEventListener('click', () => { setFilter('returns'); document.querySelector('.manager-toolbar')?.scrollIntoView({ behavior:'smooth', block:'start' }); });
searchInput?.addEventListener('input', render);
function updatePaymentDraft(form) {
  if (!form) return;
  const orderId = String(form.dataset.paymentDraft || '');
  if (!orderId) return;
  const rentalAmount = Math.max(0, Number(form.querySelector('[data-payment-rental]')?.value || 0));
  const depositAmount = Math.max(0, Number(form.querySelector('[data-payment-deposit]')?.value || 0));
  const deliveryMode = form.querySelector('[data-delivery-charge-mode]')?.value || 'external';
  const deliveryFee = deliveryMode === 'rentop' ? Math.max(0, Number(form.querySelector('[data-delivery-fee]')?.value || 0)) : 0;
  const previous = paymentDrafts.get(orderId) || {};
  paymentDrafts.set(orderId, { ...previous, rentalAmount, depositAmount, deliveryFee, deliveryMode });
  const feeInput = form.querySelector('[data-delivery-fee]');
  if (feeInput) feeInput.disabled = deliveryMode !== 'rentop';
  const summary = form.querySelector('[data-payment-summary]');
  if (summary) summary.textContent = `QR-счёт: ${(rentalAmount + depositAmount + deliveryFee).toLocaleString('ru-RU')} сом · аренда ${rentalAmount.toLocaleString('ru-RU')} + залог ${depositAmount.toLocaleString('ru-RU')}${deliveryMode === 'rentop' && deliveryFee ? ` + доставка ${deliveryFee.toLocaleString('ru-RU')}` : deliveryMode === 'external' && form.querySelector('[data-delivery-charge-mode]') ? ' · доставка оплачивается курьеру отдельно' : ''}.`;
}
function rememberRegistryDraft(target) {
  const card = target?.closest('.manager-order');
  const orderId = String(card?.dataset.managerOrder || '');
  if (!orderId) return;
  registryDrafts.set(orderId, {
    residenceAddress:card.querySelector('[data-registry-residence]')?.value || '',
    supportingDocumentType:card.querySelector('[data-registry-supporting-type]')?.value || '',
    identityDocumentNumber:card.querySelector('[data-registry-identity-number]')?.value || '',
    identityDocumentIssuer:card.querySelector('[data-registry-identity-issuer]')?.value || '',
    rentalPurpose:card.querySelector('[data-registry-purpose]')?.value || '',
    managerNote:card.querySelector('[data-registry-note]')?.value || '',
    returnConditionNote:card.querySelector('[data-registry-return]')?.value || '',
    returnMethod:card.querySelector('[data-registry-return-method]')?.value || '',
    returnLockerAddress:card.querySelector('[data-registry-return-locker]')?.value || ''
  });
}
function registryValidationIssues(card) {
  const isManualContract = /РУЧНАЯ СДЕЛКА/.test(card?.querySelector('.manager-registry-heading p')?.textContent || '');
  const residence = card?.querySelector('[data-registry-residence]');
  const supportingType = card?.querySelector('[data-registry-supporting-type]');
  const identityNumber = card?.querySelector('[data-registry-identity-number]');
  const identityIssuer = card?.querySelector('[data-registry-identity-issuer]');
  const returnMethod = card?.querySelector('[data-registry-return-method]');
  const returnLocker = card?.querySelector('[data-registry-return-locker]');
  const hasResidenceData = Boolean(residence?.value?.trim() || supportingType?.value);
  const hasIdentityData = Boolean(identityNumber?.value?.trim() || identityIssuer?.value?.trim());
  const issues = [];
  const add = (field, label, invalid) => { if (invalid) issues.push({ field, label }); };
  if (isManualContract || hasResidenceData) {
    const address = residence?.value?.trim() || '';
    add('residence', 'полный адрес проживания с номером дома', address.length < 15 || !/\d/.test(address));
    add('supportingType', 'подтверждающий документ', !(supportingType?.value || '').trim());
  }
  if (identityNumber && (isManualContract || hasIdentityData)) {
    add('identityNumber', 'номер паспорта / ID', (identityNumber.value || '').trim().length < 3);
    add('identityIssuer', 'кем выдан документ', (identityIssuer.value || '').trim().length < 3);
  }
  if ((returnMethod?.value || '') === 'arca_locker') add('returnLocker', 'постамат возврата ARCHA POINT', (returnLocker?.value || '').trim().length < 8);
  return issues;
}
function showRegistryValidationIssues(card, issues) {
  const feedback = card?.querySelector('[data-order-feedback]');
  if (!feedback) return;
  feedback.className = 'manager-order-feedback is-error manager-registry-validation-error';
  feedback.hidden = false;
  feedback.innerHTML = `<strong>Не заполнено:</strong> ${issues.map(issue => `<button type="button" data-focus-registry-field="${issue.field}">${escape(issue.label)}</button>`).join(', ')}.`;
  feedback.scrollIntoView({ behavior:'smooth', block:'center' });
}
function focusRegistryField(card, field) {
  const selectors = {
    residence:'[data-registry-residence]',
    supportingType:'[data-registry-supporting-type]',
    identityNumber:'[data-registry-identity-number]',
    identityIssuer:'[data-registry-identity-issuer]',
    returnLocker:'[data-registry-return-locker]'
  };
  const input = card?.querySelector(selectors[field] || '');
  if (!input) return;
  input.scrollIntoView({ behavior:'smooth', block:'center' });
  window.setTimeout(() => input.focus({ preventScroll:true }), 250);
}
function rememberManualRentalStartDraft(target) {
  const card = target?.closest('.manager-order');
  const orderId = String(card?.dataset.managerOrder || '');
  if (!orderId) return;
  manualRentalStartDrafts.set(orderId, {
    startedAt:card.querySelector('[data-manager-rental-start-at]')?.value || '',
    reason:card.querySelector('[data-manager-rental-start-reason]')?.value || ''
  });
}
function rememberPaymentCorrectionDraft(target) {
  const card = target?.closest('.manager-order');
  const orderId = String(card?.dataset.managerOrder || '');
  if (!orderId) return;
  const details = target.closest('[data-payment-accounting-correction]');
  const previous = paymentCorrectionDrafts.get(orderId) || {};
  paymentCorrectionDrafts.set(orderId, {
    ...previous,
    open:details?.open ?? true,
    rentalAmount:card.querySelector('[data-correct-payment-rental]')?.value ?? previous.rentalAmount,
    depositAmount:card.querySelector('[data-correct-payment-deposit]')?.value ?? previous.depositAmount,
    deliveryFee:card.querySelector('[data-correct-payment-delivery]')?.value ?? previous.deliveryFee,
    reference:card.querySelector('[data-correct-payment-reference]')?.value ?? previous.reference,
    reason:card.querySelector('[data-correct-payment-reason]')?.value ?? previous.reason
  });
}
ordersEl?.addEventListener('input', event => {
  const field = event.target.closest('[data-payment-rental], [data-payment-deposit], [data-delivery-fee]');
  if (field) updatePaymentDraft(field.closest('[data-payment-draft]'));
  if (event.target.closest('[data-registry-residence], [data-registry-identity-number], [data-registry-identity-issuer], [data-registry-purpose], [data-registry-note], [data-registry-return]')) rememberRegistryDraft(event.target);
  if (event.target.closest('[data-manager-rental-start-at], [data-manager-rental-start-reason]')) rememberManualRentalStartDraft(event.target);
  if (event.target.closest('[data-correct-payment-rental], [data-correct-payment-deposit], [data-correct-payment-delivery], [data-correct-payment-reference], [data-correct-payment-reason]')) rememberPaymentCorrectionDraft(event.target);
});
ordersEl?.addEventListener('change', event => {
  if (event.target.matches('[data-archive-select]')) {
    const id = event.target.dataset.archiveSelect;
    if (event.target.checked) archiveSelection.add(id); else archiveSelection.delete(id);
    const count = document.getElementById('manager-archive-count');
    if (count) count.textContent = `Выбрано: ${archiveSelection.size}`;
    return;
  }
  const field = event.target.closest('[data-delivery-charge-mode]');
  if (field) updatePaymentDraft(field.closest('[data-payment-draft]'));
  if (event.target.closest('[data-registry-supporting-type], [data-registry-return-method], [data-registry-return-locker]')) rememberRegistryDraft(event.target);
  if (event.target.closest('[data-manager-rental-start-at], [data-manager-rental-start-reason]')) rememberManualRentalStartDraft(event.target);
});
ordersEl.addEventListener('click', async event => {
  if (event.target.closest('.manager-archive-choice')) return;
  const chiefCompleteReturn = event.target.closest('[data-chief-complete-return]');
  if (chiefCompleteReturn) {
    const condition = window.prompt('Укажите состояние ноутбука и комплекта после получения и осмотра:');
    if (condition === null) return;
    if (condition.trim().length < 3) { statusEl.textContent = 'Укажите состояние ноутбука и комплекта.'; return; }
    const reason = window.prompt('Укажите причину ручного завершения:', 'Клиент не завершил возврат в кабинете');
    if (reason === null) return;
    if (reason.trim().length < 3) { statusEl.textContent = 'Укажите причину ручного завершения.'; return; }
    if (!window.confirm('Подтвердите: ноутбук и комплект фактически получены Rentop и осмотрены. Аренда завершится, клиент увидит новый статус. Показатель удерживаемых залогов перестанет включать эту заявку: проверьте возврат залога отдельно.')) return;
    chiefCompleteReturn.disabled = true;
    try {
      const result = await api('POST', { action:'chief_complete_rental_after_physical_return', orderId:chiefCompleteReturn.dataset.chiefCompleteReturn, returnConditionNote:condition.trim(), reason:reason.trim(), physicalReturnConfirmed:true });
      const order = orders.find(item => String(item.id) === String(chiefCompleteReturn.dataset.chiefCompleteReturn));
      if (order && result.order) Object.assign(order, result.order);
      render();
      statusEl.textContent = result.message;
      await load(true);
      statusEl.textContent = result.message;
    } catch (error) { statusEl.textContent = error.message; chiefCompleteReturn.disabled = false; }
    return;
  }
  const confirmSelfHandoff = event.target.closest('[data-confirm-self-handoff]');
  if (confirmSelfHandoff) {
    if (!window.confirm('Подтвердите: ноутбук и комплект уже фактически переданы клиенту. Аренда начнётся сейчас. Если видео выдачи отсутствует, это будет отмечено в журнале.')) return;
    confirmSelfHandoff.disabled = true;
    const original = confirmSelfHandoff.textContent;
    confirmSelfHandoff.textContent = 'Подтверждаем передачу…';
    try { const result = await api('POST', { action:'confirm_self_pickup_handoff', orderId:confirmSelfHandoff.dataset.confirmSelfHandoff, physicalHandoffConfirmed:true }); const order = orders.find(item => String(item.id) === String(confirmSelfHandoff.dataset.confirmSelfHandoff)); if (order && result.order) Object.assign(order, result.order); render(); statusEl.textContent = result.message; await load(true); statusEl.textContent = result.message; }
    catch (error) { statusEl.textContent = error.message; confirmSelfHandoff.disabled = false; confirmSelfHandoff.textContent = original; }
    return;
  }
  const changeHandoff = event.target.closest('[data-change-paid-handoff]');
  const pickupReady = event.target.closest('[data-self-pickup-ready]');
  if (changeHandoff || pickupReady) {
    const target = changeHandoff || pickupReady;
    const orderId = target.dataset.changePaidHandoff || target.dataset.selfPickupReady;
    let payload = { action:'mark_self_pickup_ready', orderId };
    if (changeHandoff) {
      const method = target.closest('.manager-handoff-change')?.querySelector('[data-handoff-method]')?.value;
      if (!method) { statusEl.textContent = 'Выберите способ получения.'; return; }
      const address = window.prompt(method === 'pickup' ? 'Укажите согласованный с клиентом адрес самовывоза:' : method === 'delivery' ? 'Укажите согласованный адрес доставки:' : 'Укажите полный адрес выбранного постамата ARCHA POINT:');
      if (!address?.trim()) return;
      const preferredTime = method === 'arca_locker' ? '' : window.prompt('Укажите согласованное время получения:');
      if (method !== 'arca_locker' && !preferredTime?.trim()) return;
      if (!window.confirm('Изменить способ получения? Оплата и сумма счёта останутся прежними. Если ноутбук в постамате, сначала обеспечьте его извлечение.')) return;
      payload = { action:'change_paid_handoff', orderId, method, address:address.trim(), preferredTime:preferredTime?.trim() || '' };
    } else if (!window.confirm('Ноутбук физически доступен для самовывоза по указанному адресу? Аренда начнётся после подтверждения получения клиентом.')) return;
    target.disabled = true;
    try { const result = await api('POST', payload); statusEl.textContent = result.message; await load(true); statusEl.textContent = result.message; }
    catch (error) { statusEl.textContent = error.message; target.disabled = false; }
    return;
  }
  const backupReceiptView = event.target.closest('[data-backup-receipt-view]');
  if (backupReceiptView) {
    const original = backupReceiptView.textContent;
    backupReceiptView.disabled = true;
    backupReceiptView.textContent = 'Открываем…';
    try {
      const result = await api('POST', { action:'create_backup_receipt_download', orderId:backupReceiptView.dataset.backupReceiptView });
      openDocumentViewer(result.viewUrl, result.fileName || 'Чек резервной оплаты', result.contentType || '');
    } catch (error) {
      statusEl.textContent = error.message;
    } finally {
      backupReceiptView.disabled = false;
      backupReceiptView.textContent = original;
    }
    return;
  }
  const paymentMode = event.target.closest('[data-payment-mode]');
  if (paymentMode) {
    const form = paymentMode.closest('[data-payment-draft]');
    const orderId = String(form?.dataset.paymentDraft || '');
    if (!orderId) return;
    if (pendingPaymentOrders.has(orderId)) return;
    const previous = paymentDrafts.get(orderId) || {};
    paymentDrafts.set(orderId, { ...previous, mode:paymentMode.dataset.paymentMode === 'backup' ? 'backup' : 'bakai' });
    updatePaymentDraft(form);
    render();
    return;
  }
  const registryFieldLink = event.target.closest('[data-focus-registry-field]');
  if (registryFieldLink) {
    event.preventDefault();
    focusRegistryField(registryFieldLink.closest('.manager-order'), registryFieldLink.dataset.focusRegistryField);
    return;
  }
  const closeOrder = event.target.closest('[data-close-manager-order]');
  if (closeOrder) { setMobileOrderView(false); selectedOrderId = ''; mobileOrderStartAtTop = true; render(); return; }
  const explicitOpen = event.target.closest('[data-open-manager-order]');
  if (explicitOpen?.dataset.openManagerOrder) { selectedOrderId = explicitOpen.dataset.openManagerOrder; mobileOrderStartAtTop = true; setMobileOrderView(true); render(); return; }
  const replacementOpen = event.target.closest('[data-open-replacement-picker]');
  if (replacementOpen?.dataset.openReplacementPicker) { openReplacementPicker(replacementOpen.dataset.openReplacementPicker); return; }
  const queueSelection = event.target.closest('[data-select-order]');
  if (queueSelection && !queueSelection.disabled && queueSelection.dataset.selectOrder) {
    selectedOrderId = queueSelection.dataset.selectOrder;
    mobileOrderStartAtTop = true;
    render();
    return;
  }
  const orderCard = event.target.closest('.manager-order');
  // Compact queue cards are a single selection target. Let a tap anywhere on
  // an unselected card open it, even if the tap lands on its status label.
  if (!window.matchMedia('(max-width: 760px)').matches && orderCard && !orderCard.classList.contains('is-selected')) {
    selectedOrderId = orderCard.dataset.managerOrder;
    render();
    return;
  }
  const preview = event.target.closest('[data-document-view]');
  if (preview) {
    const original = preview.textContent;
    preview.disabled = true;
    preview.textContent = 'Открываем…';
    try {
      const result = await api('POST', { action:'create_document_download', orderId:preview.dataset.order, documentId:preview.dataset.documentView });
      openDocumentViewer(result.viewUrl, result.fileName || preview.dataset.documentName, result.contentType || preview.dataset.documentType);
    } catch (error) {
      statusEl.textContent = error.message;
    } finally {
      preview.disabled = false;
      preview.textContent = original;
    }
    return;
  }
  const copyHandoff = event.target.closest('[data-copy-handoff]');
  if (copyHandoff) {
    const field = copyHandoff.closest('.manager-handoff-primary')?.querySelector('[data-handoff-text]');
    const text = field?.value || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyHandoff.textContent = 'Скопировано';
      window.setTimeout(() => { copyHandoff.textContent = 'Скопировать текст для ARCHA POINT'; }, 1800);
    } catch {
      field?.focus(); field?.select();
      window.alert('Не удалось скопировать автоматически. Текст выделен — скопируйте его вручную.');
    }
    return;
  }
  const rejectAll = event.target.closest('[data-reject-all]');
  const createPayment = event.target.closest('[data-create-payment]');
  const createBackupPayment = event.target.closest('[data-create-backup-payment]');
  const createBackupDepositPayment = event.target.closest('[data-create-backup-deposit-payment]');
  const createReservationPayment = event.target.closest('[data-create-reservation-payment]');
  const createBalancePayment = event.target.closest('[data-create-balance-payment]');
  const createExtensionPayment = event.target.closest('[data-create-extension-payment]');
  const approveFreeExtension = event.target.closest('[data-approve-free-extension]');
  const confirmReturnCollected = event.target.closest('[data-confirm-return-collected]');
  const confirmArchaLockerRetrieval = event.target.closest('[data-confirm-archa-locker-retrieval]');
  const completeArchaLockerReturn = event.target.closest('[data-complete-archa-locker-return]');
  const completeReturnWithoutVideo = event.target.closest('[data-complete-return-without-video]');
  const saveReturnHandoff = event.target.closest('[data-save-return-handoff]');
  const confirmReplacementExchange = event.target.closest('[data-confirm-replacement-exchange]');
  const rejectExtension = event.target.closest('[data-reject-extension]');
  const revokePayment = event.target.closest('[data-revoke-payment]');
  const manualPayment = event.target.closest('[data-manual-payment]');
  const correctPaymentAccounting = event.target.closest('[data-correct-payment-accounting]');
  const prepareArcha = event.target.closest('[data-prepare-archa]');
  const recordArchaReservation = event.target.closest('[data-record-archa-reservation]');
  const markLockerLoaded = event.target.closest('[data-mark-locker-loaded]');
  const markDeliveryDispatched = event.target.closest('[data-mark-delivery-dispatched]');
  const managerStartRental = event.target.closest('[data-manager-start-rental]');
  const chiefStartRentalWithoutVideo = event.target.closest('[data-chief-start-rental-no-video]');
  const sendDeliveryMessage = event.target.closest('[data-send-delivery-message]');
  const archaSmsSent = event.target.closest('[data-archa-sms-sent]');
  const manualPickupCode = event.target.closest('[data-manual-pickup-code]');
  const manualReturnCode = event.target.closest('[data-manual-return-code]');
  const uploadArchaReturnQr = event.target.closest('[data-upload-archa-return-qr]');
  const startManualArchaReturn = event.target.closest('[data-start-manual-archa-return]');
  const confirmCourierReturnDropoff = event.target.closest('[data-confirm-courier-return-dropoff]');
  const prepareArchaReturn = event.target.closest('[data-prepare-archa-return]');
  const completeReturn = event.target.closest('[data-complete-return]');
  const adminClose = event.target.closest('[data-admin-close]');
  const recordBuyout = event.target.closest('[data-record-buyout]');
  const cancelUnissuedOrder = event.target.closest('[data-cancel-unissued-order]');
  const replacePrepaymentLaptop = event.target.closest('[data-replace-prepayment-laptop]');
  const offerPrepaymentReplacement = event.target.closest('[data-offer-prepayment-replacement]');
  const adminIncident = event.target.closest('[data-admin-incident]');
  const adminResolveIncident = event.target.closest('[data-admin-resolve-incident]');
  const adminOfferIncidentReplacement = event.target.closest('[data-admin-offer-incident-replacement]');
  const markTestOrder = event.target.closest('[data-mark-test-order]');
  const deleteTestOrder = event.target.closest('[data-delete-test-order]');
  const saveAsset = event.target.closest('[data-save-asset]');
  const saveRegistry = event.target.closest('[data-save-registry]');
  const correctManualTerm = event.target.closest('[data-correct-manual-term]');
  const saveAgreedRentalPrice = event.target.closest('[data-save-agreed-rental-price]');
  const issuePromo = event.target.closest('[data-issue-promo]');
  const resolveSupport = event.target.closest('[data-resolve-support]');
  const replySupport = event.target.closest('[data-reply-support]');
  const offerAlternativeSecurity = event.target.closest('[data-offer-alternative-security]');
  const decideAlternativeSecurity = event.target.closest('[data-decide-alternative-security]');
  const settleEarlyReturn = event.target.closest('[data-settle-early-return]');
  const archiveDraft = event.target.closest('[data-archive-draft]');
  const button = event.target.closest('[data-document], [data-order-action]');
  if (uploadArchaReturnQr) {
    const card = uploadArchaReturnQr.closest('.manager-order');
    const feedback = card?.querySelector('[data-order-feedback]');
    const showQrFeedback = (text, type = '') => { if (!feedback) return; feedback.textContent = text; feedback.className = `manager-order-feedback${type ? ` is-${type}` : ''}`; feedback.hidden = !text; };
    const file = card?.querySelector('[data-archa-return-qr-file]')?.files?.[0];
    if (!file) { showQrFeedback('Сначала выберите сохранённый QR-код из ARCHA POINT.', 'error'); return; }
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 8 * 1024 * 1024) { showQrFeedback('Прикрепите QR как JPG или PNG до 8 МБ.', 'error'); return; }
    uploadArchaReturnQr.disabled = true;
    const original = uploadArchaReturnQr.textContent;
    uploadArchaReturnQr.textContent = 'Загружаем QR…';
    try {
      const orderId = uploadArchaReturnQr.dataset.uploadArchaReturnQr;
      const ticket = await api('POST', { action:'create_archa_return_qr_upload', orderId, contentType:file.type, byteSize:file.size });
      const upload = await fetch(ticket.uploadUrl, { method:'PUT', headers:{ Authorization:`Bearer ${ticket.token}`, 'x-upsert':'false', 'content-type':file.type }, body:file });
      if (!upload.ok) throw new Error('Не удалось загрузить QR-код. Проверьте соединение и попробуйте снова.');
      const result = await api('POST', { action:'register_archa_return_qr', orderId, path:ticket.path, contentType:file.type, byteSize:file.size, fileName:file.name });
      showQrFeedback(result.message || 'QR-код прикреплён к заявке.', 'success');
      statusEl.textContent = result.message || 'QR-код прикреплён к заявке.';
      await load(true);
    } catch (error) {
      showQrFeedback(error.message, 'error');
      statusEl.textContent = error.message;
    } finally {
      uploadArchaReturnQr.disabled = false;
      uploadArchaReturnQr.textContent = original;
    }
    return;
  }
  if (!rejectAll && !createPayment && !createBackupPayment && !createBackupDepositPayment && !createReservationPayment && !createBalancePayment && !createExtensionPayment && !approveFreeExtension && !confirmReturnCollected && !confirmArchaLockerRetrieval && !completeArchaLockerReturn && !completeReturnWithoutVideo && !saveReturnHandoff && !confirmReplacementExchange && !rejectExtension && !revokePayment && !manualPayment && !correctPaymentAccounting && !prepareArcha && !recordArchaReservation && !markLockerLoaded && !markDeliveryDispatched && !managerStartRental && !chiefStartRentalWithoutVideo && !sendDeliveryMessage && !archaSmsSent && !manualPickupCode && !manualReturnCode && !startManualArchaReturn && !confirmCourierReturnDropoff && !prepareArchaReturn && !completeReturn && !adminClose && !recordBuyout && !cancelUnissuedOrder && !replacePrepaymentLaptop && !offerPrepaymentReplacement && !adminIncident && !adminResolveIncident && !adminOfferIncidentReplacement && !markTestOrder && !deleteTestOrder && !saveAsset && !saveRegistry && !correctManualTerm && !saveAgreedRentalPrice && !issuePromo && !resolveSupport && !replySupport && !offerAlternativeSecurity && !decideAlternativeSecurity && !settleEarlyReturn && !archiveDraft && !button) return;
  const target = rejectAll || createPayment || createBackupPayment || createBackupDepositPayment || createReservationPayment || createBalancePayment || createExtensionPayment || approveFreeExtension || confirmReturnCollected || confirmArchaLockerRetrieval || completeArchaLockerReturn || completeReturnWithoutVideo || saveReturnHandoff || confirmReplacementExchange || rejectExtension || revokePayment || manualPayment || correctPaymentAccounting || prepareArcha || recordArchaReservation || markLockerLoaded || markDeliveryDispatched || managerStartRental || chiefStartRentalWithoutVideo || sendDeliveryMessage || archaSmsSent || manualPickupCode || manualReturnCode || startManualArchaReturn || confirmCourierReturnDropoff || prepareArchaReturn || completeReturn || adminClose || recordBuyout || cancelUnissuedOrder || replacePrepaymentLaptop || offerPrepaymentReplacement || adminIncident || adminResolveIncident || adminOfferIncidentReplacement || markTestOrder || deleteTestOrder || saveAsset || saveRegistry || correctManualTerm || saveAgreedRentalPrice || issuePromo || resolveSupport || replySupport || offerAlternativeSecurity || decideAlternativeSecurity || settleEarlyReturn || archiveDraft || button;
  if (target.disabled) return;
  const feedback = target.closest('.manager-order')?.querySelector('[data-order-feedback]');
  const showFeedback = (text, type = '') => { if (!feedback) return; feedback.textContent = text; feedback.className = `manager-order-feedback${type ? ` is-${type}` : ''}`; feedback.hidden = !text; };
  let payload;
  let successMessage;
  if (rejectAll) {
    const note = window.prompt('Напишите причину отклонения. Она будет показана клиенту:');
    if (!note?.trim()) return;
    payload = { action:'reject_all_documents', orderId:rejectAll.dataset.rejectAll, note:note.trim() };
    successMessage = 'Документы отклонены, причина отправлена клиенту.';
  } else if (saveAgreedRentalPrice) {
    const card = saveAgreedRentalPrice.closest('.manager-order');
    const agreedAmount = Number(card?.querySelector('[data-agreed-rental-amount]')?.value);
    const note = card?.querySelector('[data-agreed-rental-note]')?.value?.trim() || '';
    if (!Number.isFinite(agreedAmount) || agreedAmount <= 0) { showFeedback('Укажите согласованную сумму аренды.', 'error'); return; }
    if (note.length < 3) { showFeedback('Укажите короткую причину договорённости по цене.', 'error'); return; }
    if (!window.confirm(`Сохранить согласованную цену аренды ${agreedAmount.toLocaleString('ru-RU')} сом? Эту сумму будут использовать полный QR, бронь и доплата.`)) return;
    payload = { action:'set_agreed_rental_price', orderId:saveAgreedRentalPrice.dataset.saveAgreedRentalPrice, agreedAmount, note };
    successMessage = 'Согласованная цена сохранена в заявке.';
  } else if (offerAlternativeSecurity) {
    const card = offerAlternativeSecurity.closest('.manager-order');
    const requirements = [...(card?.querySelectorAll('[data-alternative-security-requirement]:checked') || [])].map(item => item.value);
    const note = card?.querySelector('[data-alternative-security-note]')?.value?.trim() || '';
    if (!window.confirm('Открыть клиенту отдельный защищённый шаг дополнительной проверки? Видеообращение будет обязательным.')) return;
    payload = { action:'offer_alternative_security', orderId:offerAlternativeSecurity.dataset.offerAlternativeSecurity, requirements, note };
    successMessage = 'Клиенту открыт шаг дополнительной проверки без залога.';
  } else if (decideAlternativeSecurity) {
    const card = decideAlternativeSecurity.closest('.manager-order');
    const decision = decideAlternativeSecurity.dataset.alternativeSecurityDecision;
    const note = card?.querySelector('[data-alternative-security-note]')?.value?.trim() || '';
    if (decision === 'approved' && !window.confirm('Одобрить выдачу без денежного залога? Это не отменяет ответственность арендатора.')) return;
    if (decision === 'rejected' && note.length < 3) { showFeedback('Укажите короткую причину отказа для клиента.', 'error'); return; }
    payload = { action:'decide_alternative_security', orderId:decideAlternativeSecurity.dataset.decideAlternativeSecurity, decision, note };
    successMessage = decision === 'approved' ? 'Дополнительная проверка одобрена: залог установлен в 0 сом.' : 'Отказ сохранён и показан клиенту.';
  } else if (settleEarlyReturn) {
    const card = settleEarlyReturn.closest('.manager-order');
    const settlementType = card?.querySelector('[data-early-settlement-type]')?.value || '';
    const amount = Number(card?.querySelector('[data-early-settlement-amount]')?.value || 0);
    const note = card?.querySelector('[data-early-settlement-note]')?.value?.trim() || '';
    if (settlementType === 'partial_refund' && (!Number.isFinite(amount) || amount <= 0)) { showFeedback('Для частичного возврата укажите сумму больше 0.', 'error'); return; }
    if (note.length < 3) { showFeedback('Кратко зафиксируйте договорённость с клиентом.', 'error'); return; }
    if (!window.confirm('Зафиксировать решение по досрочному возврату? Это не совершает банковский перевод автоматически.')) return;
    payload = { action:'settle_early_return', orderId:settleEarlyReturn.dataset.settleEarlyReturn, settlementType, amount, note };
    successMessage = 'Решение по досрочному возврату записано в историю заявки.';
  } else if (createPayment) {
    if (pendingPaymentOrders.has(String(createPayment.dataset.createPayment))) return;
    const form = createPayment.closest('[data-payment-draft]');
    updatePaymentDraft(form);
    const draft = paymentDrafts.get(String(createPayment.dataset.createPayment)) || {};
    const rentalAmount = Number(draft.rentalAmount);
    const depositAmount = Number(draft.depositAmount);
    const deliveryFee = Number(draft.deliveryMode === 'rentop' ? draft.deliveryFee : 0);
    if (!Number.isFinite(rentalAmount) || rentalAmount < 0 || !Number.isFinite(depositAmount) || depositAmount < 0 || rentalAmount + depositAmount <= 0) { statusEl.textContent = 'Укажите сумму аренды или возвратного залога.'; return; }
    if (!Number.isFinite(deliveryFee) || deliveryFee < 0) { statusEl.textContent = 'Проверьте стоимость доставки.'; return; }
    const total = rentalAmount + depositAmount + deliveryFee;
    if (!window.confirm(`Создать настоящий QR-счёт Bakai на ${total.toLocaleString('ru-RU')} сом? Деньги не спишутся сейчас, но QR можно будет оплатить.`)) return;
    payload = { action:'create_bakai_payment', orderId:createPayment.dataset.createPayment, rentalAmount, depositAmount, deliveryFee, deliveryChargeMode:draft.deliveryMode || 'external' };
    successMessage = 'QR-счёт Bakai создан и показан клиенту в личном кабинете.';
  } else if (createBackupPayment) {
    if (pendingPaymentOrders.has(String(createBackupPayment.dataset.createBackupPayment))) return;
    const form = createBackupPayment.closest('[data-payment-draft]');
    updatePaymentDraft(form);
    const draft = paymentDrafts.get(String(createBackupPayment.dataset.createBackupPayment)) || {};
    const rentalAmount = Number(draft.rentalAmount);
    const depositAmount = Number(draft.depositAmount);
    const deliveryFee = Number(draft.deliveryMode === 'rentop' ? draft.deliveryFee : 0);
    const total = rentalAmount + depositAmount + deliveryFee;
    if (!Number.isFinite(rentalAmount) || rentalAmount < 0 || !Number.isFinite(depositAmount) || depositAmount < 0 || !Number.isFinite(deliveryFee) || deliveryFee < 0 || total <= 0) { showFeedback('Проверьте сумму резервной оплаты.', 'error'); return; }
    if (!window.confirm(`Показать клиенту резервный статический QR на ${total.toLocaleString('ru-RU')} сом? Клиент прикрепит чек, а вы подтвердите поступление вручную.`)) return;
    payload = { action:'create_backup_payment', orderId:createBackupPayment.dataset.createBackupPayment, rentalAmount, depositAmount, deliveryFee, deliveryChargeMode:draft.deliveryMode || 'external' };
    successMessage = 'Резервный QR показан клиенту. Ждём чек и сверку поступления.';
  } else if (createBackupDepositPayment) {
    const amount = Number(createBackupDepositPayment.closest('.manager-order')?.querySelector('[data-deposit-payment-amount]')?.value);
    if (!Number.isFinite(amount) || amount < 1) { showFeedback('Укажите возвратный залог больше нуля.', 'error'); return; }
    if (!window.confirm(`Показать клиенту отдельный статический QR на залог ${amount.toLocaleString('ru-RU')} сом? Аренда повторно не списывается; клиент прикрепит отдельный чек.`)) return;
    payload = { action:'create_backup_deposit_payment', orderId:createBackupDepositPayment.dataset.createBackupDepositPayment, depositAmount:amount };
    successMessage = 'Отдельный QR залога показан клиенту. Ждём чек и сверку поступления.';
  } else if (createReservationPayment) {
    const form = createReservationPayment.closest('[data-payment-draft]');
    const amount = Number(form?.querySelector('[data-reservation-amount]')?.value);
    if (!Number.isFinite(amount) || amount <= 0) { showFeedback('Введите корректную сумму предоплаты.', 'error'); return; }
    if (!window.confirm(`Выставить QR предоплаты на ${amount.toLocaleString('ru-RU')} сом? После оплаты ноутбук будет забронирован на даты клиента.`)) return;
    payload = { action:'create_reservation_bakai_payment', orderId:createReservationPayment.dataset.createReservationPayment, amount };
    successMessage = 'QR предоплаты создан. После оплаты заявка станет забронированной.';
  } else if (createBalancePayment) {
    if (!window.confirm('Выставить клиенту QR на остаток аренды и залог перед выдачей?')) return;
    payload = { action:'create_balance_bakai_payment', orderId:createBalancePayment.dataset.createBalancePayment };
    successMessage = 'QR доплаты создан и показан клиенту.';
  } else if (archiveDraft) {
    if (!window.confirm('Отложить эту заявку до загрузки документов? После загрузки она автоматически вернётся в рабочую очередь.')) return;
    payload = { action:'archive_draft_order', orderId:archiveDraft.dataset.archiveDraft };
    successMessage = 'Черновик отложен до документов.';
  } else if (createExtensionPayment) {
    const amount = Number(createExtensionPayment.closest('.manager-order')?.querySelector('[data-extension-payment-amount]')?.value);
    if (!Number.isFinite(amount) || amount <= 0) { showFeedback('Введите корректную доплату за продление.', 'error'); return; }
    if (!window.confirm(`Создать отдельный QR продления на ${amount.toLocaleString('ru-RU')} сом? Залог повторно не взимается.`)) return;
    payload = { action:'create_extension_bakai_payment', orderId:createExtensionPayment.dataset.createExtensionPayment, requestId:createExtensionPayment.dataset.requestId, amount };
    successMessage = 'QR продления создан и показан клиенту.';
  } else if (approveFreeExtension) {
    if (!window.confirm('Подтвердить продление без доплаты? Срок аренды обновится, а действие будет записано в журнале.')) return;
    payload = { action:'approve_free_extension', orderId:approveFreeExtension.dataset.approveFreeExtension, requestId:approveFreeExtension.dataset.requestId };
    successMessage = 'Продление без доплаты подтверждено.';
  } else if (confirmReturnCollected) {
    if (!window.confirm('Подтвердить, что ноутбук физически получен? После этого останется итоговый осмотр и акт.')) return;
    payload = { action:'confirm_return_collected', orderId:confirmReturnCollected.dataset.confirmReturnCollected };
    successMessage = 'Физическое получение отмечено. Проведите итоговый осмотр.';
  } else if (confirmArchaLockerRetrieval) {
    if (!window.confirm('Подтвердите только если ноутбук уже физически забран из ячейки. Далее нужно будет зафиксировать осмотр и завершить аренду.')) return;
    payload = { action:'confirm_archa_locker_retrieval', orderId:confirmArchaLockerRetrieval.dataset.confirmArchaLockerRetrieval };
    successMessage = 'Фактический забор отмечен. Проведите осмотр и завершите аренду.';
  } else if (completeArchaLockerReturn) {
    const card = completeArchaLockerReturn.closest('.manager-order');
    const returnConditionNote = card?.querySelector('[data-archa-return-condition]')?.value?.trim() || '';
    const collectionMethod = card?.querySelector('[data-archa-return-collector]')?.value || '';
    const collectorNote = card?.querySelector('[data-archa-return-collector-note]')?.value?.trim() || '';
    if (returnConditionNote.length < 3) { showFeedback('Опишите состояние ноутбука после физического осмотра.', 'error'); return; }
    if (collectionMethod === 'third_party_courier' && collectorNote.length < 3) { showFeedback('Зафиксируйте данные стороннего курьера или номер заказа.', 'error'); return; }
    if (!window.confirm('Подтвердите: видео принято, ноутбук забран из постамата и осмотрен. Аренда будет завершена.')) return;
    payload = { action:'complete_archa_locker_return', orderId:completeArchaLockerReturn.dataset.completeArchaLockerReturn, returnConditionNote, collectionMethod, collectorNote };
    successMessage = 'Забор из постамата и осмотр зафиксированы. Аренда завершена.';
  } else if (completeReturnWithoutVideo) {
    const card = completeReturnWithoutVideo.closest('.manager-order');
    const returnConditionNote = card?.querySelector('[data-return-no-video-condition]')?.value?.trim() || '';
    const reason = card?.querySelector('[data-return-no-video-reason]')?.value?.trim() || '';
    if (returnConditionNote.length < 3) { showFeedback('Укажите краткое состояние после осмотра, например: «отлично».', 'error'); return; }
    if (reason.length < 3) { showFeedback('Кратко укажите, почему видео от клиента отсутствует.', 'error'); return; }
    if (!window.confirm('Подтвердить: ноутбук уже получен и осмотрен лично, а клиентское видео отсутствует? Аренда будет завершена и ноутбук станет доступен. Причина сохранится в журнале.')) return;
    payload = { action:'complete_return_without_customer_video', orderId:completeReturnWithoutVideo.dataset.completeReturnWithoutVideo, returnConditionNote, reason };
    successMessage = 'Личный приём без видео зафиксирован. Аренда завершена, ноутбук освобождён.';
  } else if (saveReturnHandoff) {
    const card = saveReturnHandoff.closest('.manager-order');
    const destinationAddress = card?.querySelector('[data-return-destination-address]')?.value?.trim() || '';
    const destinationNote = card?.querySelector('[data-return-destination-note]')?.value?.trim() || '';
    if (destinationAddress.length < 8) { showFeedback('Укажите полный адрес приёма для клиента.', 'error'); return; }
    payload = { action:'save_return_handoff', orderId:saveReturnHandoff.dataset.saveReturnHandoff, destinationAddress, destinationNote };
    successMessage = 'Адрес приёма сохранён — клиент увидит его в личном кабинете.';
  } else if (confirmReplacementExchange) {
    const card = confirmReplacementExchange.closest('.manager-order');
    const method = card?.querySelector('[data-replacement-exchange-method]')?.value;
    const note = card?.querySelector('[data-replacement-exchange-note]')?.value?.trim();
    if (!window.confirm('Подтвердить только после фактического получения старого и передачи нового ноутбука?')) return;
    payload = { action:'confirm_replacement_exchange', orderId:confirmReplacementExchange.dataset.confirmReplacementExchange, method, note };
    successMessage = 'Физическая замена подтверждена, в аренде отражена новая модель.';
  } else if (rejectExtension) {
    const reason = window.prompt('Причина отказа. Клиент увидит её сразу и сможет повторить запрос или подобрать замену:', 'Продление не согласовано: ноутбук уже забронирован на последующие даты. Нажмите «Подобрать замену / повторить», чтобы сайт показал свободные модели.');
    if (!reason?.trim()) return;
    if (!window.confirm('Отклонить запрос с этой причиной? Клиент сразу увидит объяснение и действия для новой попытки.')) return;
    payload = { action:'reject_extension_request', orderId:rejectExtension.dataset.rejectExtension, requestId:rejectExtension.dataset.requestId, reason };
    successMessage = 'Продление отклонено: клиент увидит вашу причину и сможет повторить запрос или выбрать замену.';
  } else if (revokePayment) {
    if (!window.confirm('Отозвать QR из кабинета клиента? Bakai не отменяет уже созданный QR, поэтому поздняя оплата не подтвердит заявку автоматически.')) return;
    payload = { action:'revoke_bakai_payment', orderId:revokePayment.dataset.revokePayment };
    successMessage = 'QR отозван из кабинета клиента. При необходимости можно создать новый счёт.';
  } else if (manualPayment) {
    const backup = manualPayment.dataset.paymentProvider === 'backup_qr';
    const withoutReceipt = manualPayment.dataset.withoutReceipt === '1';
    const reference = window.prompt(withoutReceipt ? 'Проверьте поступление аренды и залога в банке. Укажите номера операций или подробную служебную пометку для журнала:' : backup ? 'Сверьте чек с поступлением в банке. Введите ID операции или служебную пометку для журнала:' : 'Проверьте поступление в Bakai Business. Введите ID банковской операции или служебную пометку для журнала:');
    if (!reference?.trim()) return;
    if (!window.confirm(`Подтвердить вручную поступление ${Number(manualPayment.dataset.paymentAmount || 0).toLocaleString('ru-RU')} сом${withoutReceipt ? ' без чека в кабинете' : ''}? QR исчезнет у клиента, заявка перейдёт к подготовке выдачи.`)) return;
    payload = { action:'confirm_bakai_payment_manually', orderId:manualPayment.dataset.manualPayment, reference:reference.trim(), confirmWithoutReceipt:withoutReceipt };
    successMessage = 'Оплата подтверждена вручную и зафиксирована в журнале.';
  } else if (correctPaymentAccounting) {
    const card = correctPaymentAccounting.closest('.manager-order');
    const rentalAmount = Number(card?.querySelector('[data-correct-payment-rental]')?.value);
    const depositAmount = Number(card?.querySelector('[data-correct-payment-deposit]')?.value);
    const deliveryFee = Number(card?.querySelector('[data-correct-payment-delivery]')?.value || 0);
    const reference = card?.querySelector('[data-correct-payment-reference]')?.value?.trim() || '';
    const reason = card?.querySelector('[data-correct-payment-reason]')?.value?.trim() || '';
    const total = rentalAmount + depositAmount + deliveryFee;
    if (!Number.isFinite(rentalAmount) || rentalAmount < 0 || !Number.isFinite(depositAmount) || depositAmount < 0 || !Number.isFinite(deliveryFee) || deliveryFee < 0 || total <= 0) { showFeedback('Проверьте суммы аренды, залога и доставки.', 'error'); return; }
    if (reason.length < 10) { showFeedback('Укажите причину исправления — минимум 10 символов.', 'error'); return; }
    if (!window.confirm(`Исправить внутренний учёт на ${total.toLocaleString('ru-RU')} сом? Банковский перевод не повторится, а прежняя запись останется в журнале.`)) return;
    payload = { action:'correct_payment_accounting', orderId:correctPaymentAccounting.dataset.correctPaymentAccounting, rentalAmount, depositAmount, deliveryFee, reference, reason };
    successMessage = 'Учёт оплаты исправлен.';
  } else if (prepareArcha) {
    payload = { action:'prepare_archa_handoff', orderId:prepareArcha.dataset.prepareArcha };
    successMessage = 'Сообщение для ARCHA POINT подготовлено.';
  } else if (recordArchaReservation) {
    const card = recordArchaReservation.closest('.manager-order');
    const loadingCode = card?.querySelector('[data-archa-loading-code]')?.value?.trim();
    const reference = card?.querySelector('[data-archa-reference]')?.value?.trim();
    if (!loadingCode) { showFeedback('Введите код закладки, который прислал ARCHA POINT.', 'error'); return; }
    payload = { action:'record_archa_reservation', orderId:recordArchaReservation.dataset.recordArchaReservation, loadingCode, reference };
    successMessage = 'Резерв ячейки сохранён. Можно закладывать ноутбук.';
  } else if (markLockerLoaded) {
    if (!window.confirm('Подтвердите только после фактической закладки ноутбука, зарядки и комплекта в ячейку.')) return;
    payload = { action:'mark_locker_loaded', orderId:markLockerLoaded.dataset.markLockerLoaded };
    successMessage = 'Закладка зафиксирована. Ожидаем SMS-код клиенту от ARCHA POINT.';
  } else if (markDeliveryDispatched) {
    const dispatchMode = markDeliveryDispatched.closest('.manager-order')?.querySelector('[data-delivery-dispatch-mode]')?.value || '';
    if (!window.confirm('Подтвердите только после согласования времени и стоимости, когда ноутбук действительно вышел к клиенту. Срок аренды начнётся лишь после подтверждения клиента.')) return;
    payload = { action:'mark_delivery_dispatched', orderId:markDeliveryDispatched.dataset.markDeliveryDispatched, dispatchMode };
    successMessage = dispatchMode === 'third_party_courier' ? 'Передача стороннему курьеру отмечена. Клиент увидит статус «Ноутбук в пути».' : 'Передача курьеру Rentop отмечена. Клиент увидит статус «Ноутбук в пути».';
  } else if (managerStartRental || chiefStartRentalWithoutVideo) {
    const startButton = managerStartRental || chiefStartRentalWithoutVideo;
    const withoutVideo = Boolean(chiefStartRentalWithoutVideo);
    const card = startButton.closest('.manager-order');
    const startValue = card?.querySelector('[data-manager-rental-start-at]')?.value || '';
    const reason = card?.querySelector('[data-manager-rental-start-reason]')?.value?.trim() || '';
    const startedAt = startValue ? new Date(startValue).toISOString() : '';
    if (!startedAt || Number.isNaN(Date.parse(startedAt))) { showFeedback('Укажите фактическое время передачи ноутбука.', 'error'); return; }
    if (reason.length < (withoutVideo ? 20 : 5)) { showFeedback(withoutVideo ? 'Для запуска без видео подробно укажите причину — минимум 20 символов.' : 'Кратко укажите, почему аренда запускается менеджером.', 'error'); return; }
    if (!window.confirm(withoutVideo ? 'Подтвердите: ноутбук действительно передан клиенту, видео выдачи отсутствует, а указанное время верное. Исключение будет зафиксировано в журнале.' : 'Подтвердите: ноутбук действительно передан клиенту, видео выдачи принято, а указанное время верное. Аренда будет запущена без действия клиента.')) return;
    payload = { action:withoutVideo ? 'chief_start_rental_without_issue_video' : 'manager_start_rental_after_delivery', orderId:startButton.dataset.managerStartRental || startButton.dataset.chiefStartRentalNoVideo, startedAt, reason };
    successMessage = withoutVideo ? 'Аренда начата с зафиксированным исключением без видео выдачи.' : 'Аренда начата вручную; фактическое время и причина сохранены в журнале.';
  } else if (sendDeliveryMessage) {
    const card = sendDeliveryMessage.closest('.manager-order');
    const message = card?.querySelector('[data-delivery-client-message]')?.value?.trim() || '';
    if (message.length < 3) { showFeedback('Напишите клиенту сообщение хотя бы несколькими словами.', 'error'); return; }
    payload = { action:'send_delivery_message', orderId:sendDeliveryMessage.dataset.sendDeliveryMessage, message };
    successMessage = 'Сообщение отправлено в личный кабинет клиента.';
  } else if (manualPickupCode) {
    const code = window.prompt('Введите код получения, подтверждённый у ARCHA POINT. Он будет отправлен клиенту по SMS через Rentop:');
    if (!code?.trim()) return;
    if (!window.confirm('Отправить этот код клиенту по SMS? Убедитесь, что он получен у ARCHA POINT и относится к этой заявке.')) return;
    payload = { action:'send_manual_pickup_code', orderId:manualPickupCode.dataset.manualPickupCode, code:code.trim() };
    successMessage = 'Код отправлен клиенту по SMS и зафиксирован в журнале.';
  } else if (manualReturnCode) {
    const card = manualReturnCode.closest('.manager-order');
    const courierReturn = card?.dataset.managerReturnMethod === 'arca_courier';
    const code = window.prompt(courierReturn ? 'Введите код возврата, подтверждённый у ARCHA POINT. Он будет отправлен согласованному курьеру по SMS через Rentop:' : 'Введите код возврата, подтверждённый у ARCHA POINT. Он будет отправлен клиенту по SMS через Rentop:');
    if (!code?.trim()) return;
    const courierPhone = courierReturn ? window.prompt('Введите номер фактически назначенного курьера. Код отправится только на него:') : '';
    if (courierReturn && !courierPhone?.trim()) return;
    if (!window.confirm(courierReturn ? 'Отправить код возврата назначенному курьеру по SMS? Убедитесь, что он относится к возвратной ячейке этой заявки.' : 'Отправить резервный код возврата клиенту по SMS? Убедитесь, что код относится именно к возвратной ячейке этой заявки.')) return;
    payload = { action:'send_manual_return_code', orderId:manualReturnCode.dataset.manualReturnCode, code:code.trim(), courierPhone:courierPhone?.trim() };
    successMessage = courierReturn ? 'Код возврата отправлен назначенному курьеру и зафиксирован в журнале.' : 'Резервный код возврата отправлен клиенту по SMS и зафиксирован в журнале.';
  } else if (startManualArchaReturn) {
    if (!window.confirm('Открыть клиенту возврат через ARCHA POINT? Ему придёт SMS с просьбой войти в кабинет и сначала загрузить видео. Код постамата на этом шаге ещё не отправляется.')) return;
    payload = { action:'start_manual_archa_return', orderId:startManualArchaReturn.dataset.startManualArchaReturn };
    successMessage = 'Клиенту открыт этап возврата и отправлено SMS с инструкцией загрузить видео.';
  } else if (confirmCourierReturnDropoff) {
    if (!window.confirm('Подтвердите только после сообщения курьера, что ноутбук помещён именно в возвратную ячейку ARCHA POINT. После этого остаётся физически забрать ноутбук и провести акт.')) return;
    payload = { action:'confirm_archa_courier_return_dropoff', orderId:confirmCourierReturnDropoff.dataset.confirmCourierReturnDropoff };
    successMessage = 'Помещение в ячейку отмечено. Заберите ноутбук из постамата и проведите итоговый осмотр.';
  } else if (prepareArchaReturn) {
    payload = { action:'prepare_archa_return_handoff', orderId:prepareArchaReturn.dataset.prepareArchaReturn };
    successMessage = 'Сообщение о возврате для ARCHA POINT подготовлено.';
  } else if (completeReturn) {
    const card = completeReturn.closest('.manager-order');
    const returnConditionNote = card?.querySelector('[data-return-acceptance-condition]')?.value?.trim() || card?.querySelector('[data-registry-return]')?.value?.trim() || '';
    if (returnConditionNote.length < 3) { showFeedback('После осмотра заполните «Состояние при возврате» — корпус, экран, зарядка и комплектность.', 'error'); return; }
    if (!window.confirm('Подтвердите: ноутбук физически получен, видео принято и состояние описано. Будет создан акт приёма-передачи и аренда завершится.')) return;
    payload = { action:'complete_return_acceptance', orderId:completeReturn.dataset.completeReturn, returnConditionNote };
    successMessage = 'Приём ноутбука и акт зафиксированы. Аренда завершена.';
  } else if (adminClose) {
    const reason = window.prompt('Причина досрочного завершения. Подтвердите, что ноутбук физически возвращён и видео принято:');
    if (!reason?.trim()) return;
    if (!window.confirm('Завершить аренду досрочно? Действие будет записано в журнале главного администратора.')) return;
    payload = { action:'admin_close_rental_early', orderId:adminClose.dataset.adminClose, reason:reason.trim() };
    successMessage = 'Аренда досрочно завершена и зафиксирована в журнале.';
  } else if (recordBuyout) {
    const saleAmount = Number(window.prompt('Сумма выкупа, сом:', ''));
    if (!Number.isFinite(saleAmount) || saleAmount <= 0) { showFeedback('Введите сумму выкупа больше нуля.', 'error'); return; }
    const saleReference = window.prompt('Как получена оплата: наличные, перевод или номер операции:', '');
    if (!saleReference?.trim()) return;
    const saleNote = window.prompt('Краткая заметка для истории: дата, комплектация или договорённость:', 'Ноутбук выкуплен клиентом через WhatsApp.');
    if (!saleNote?.trim()) return;
    if (!window.confirm('Подтвердить выкуп? Аренда будет завершена, а этот ноутбук скроется из каталога и больше не сможет быть арендован.')) return;
    payload = { action:'record_laptop_buyout', orderId:recordBuyout.dataset.recordBuyout, saleAmount, saleReference:saleReference.trim(), saleNote:saleNote.trim() };
    successMessage = 'Выкуп зафиксирован. Аренда завершена, ноутбук снят с витрины.';
  } else if (cancelUnissuedOrder) {
    const reason = window.prompt('Почему заявка отменяется? Эта причина сохранится в истории и будет видна клиенту в кабинете:');
    if (!reason?.trim()) return;
    if (!window.confirm('Отменить эту заявку до начала аренды? Она останется в истории, но больше не будет числиться готовой к выдаче.')) return;
    payload = { action:'admin_cancel_unissued_order', orderId:cancelUnissuedOrder.dataset.cancelUnissuedOrder, reason:reason.trim() };
    successMessage = 'Заявка отменена и сохранена в истории.';
  } else if (replacePrepaymentLaptop) {
    const card = replacePrepaymentLaptop.closest('.manager-order');
    const laptopId = Number(card?.querySelector('[data-prepayment-replacement-laptop]')?.value);
    if (!Number.isInteger(laptopId)) { showFeedback('Выберите новую модель из списка.', 'error'); return; }
    const reason = window.prompt('Коротко укажите причину замены модели для журнала:', 'По согласованию с клиентом');
    if (!reason?.trim()) return;
    if (!window.confirm('Заменить модель до выставления счёта? Система проверит занятость и пересчитает сумму аренды.')) return;
    payload = { action:'admin_replace_pre_payment_laptop', orderId:replacePrepaymentLaptop.dataset.replacePrepaymentLaptop, laptopId, reason:reason.trim() };
    successMessage = 'Модель заменена, доступность и сумма аренды пересчитаны.';
  } else if (offerPrepaymentReplacement) {
    const card = offerPrepaymentReplacement.closest('.manager-order');
    const laptopId = Number(card?.querySelector('[data-prepayment-replacement-laptop]')?.value);
    if (!Number.isInteger(laptopId)) { showFeedback('Выберите модель, которую нужно предложить клиенту.', 'error'); return; }
    const reason = String(card?.querySelector('[data-prepayment-replacement-reason]')?.value || '').trim();
    if (!reason) { showFeedback('Напишите понятную клиенту причину предложения.', 'error'); return; }
    if (!window.confirm('Отправить клиенту предложение замены? Заявка и сумма изменятся только после его согласия.')) return;
    payload = { action:'admin_offer_pre_payment_replacement', orderId:offerPrepaymentReplacement.dataset.offerPrepaymentReplacement, laptopId, reason };
    successMessage = 'Предложение отправлено клиенту. Ожидаем его согласия — модель в заявке пока не менялась.';
  } else if (adminIncident) {
    const reason = window.prompt('Опишите инцидент. Ноутбук останется заблокированным в учёте до решения:');
    if (!reason?.trim()) return;
    if (!window.confirm('Открыть инцидент по этой заявке?')) return;
    payload = { action:'admin_open_incident', orderId:adminIncident.dataset.adminIncident, reason:reason.trim() };
    successMessage = 'Инцидент открыт. Заявка требует решения главного администратора.';
  } else if (adminOfferIncidentReplacement) {
    const card = adminOfferIncidentReplacement.closest('.manager-order');
    const replacementLaptopId = Number(card?.querySelector('[data-incident-replacement-laptop]')?.value);
    const faultParty = card?.querySelector('[data-incident-fault-party]')?.value;
    const method = card?.querySelector('[data-incident-method]')?.value;
    if (!Number.isInteger(replacementLaptopId)) { showFeedback('Выберите модель для замены.', 'error'); return; }
    if (!window.confirm('Предложить эту замену? Модель будет зарезервирована, но аренда не переключится до физической передачи.')) return;
    payload = { action:'admin_offer_incident_replacement', orderId:adminOfferIncidentReplacement.dataset.adminOfferIncidentReplacement, replacementLaptopId, faultParty, method, reason:'Замена по открытому инциденту' };
    successMessage = 'Модель зарезервирована для инцидента. Подтвердите физическую передачу после обмена.';
  } else if (markTestOrder) {
    if (!window.confirm('Пометить эту заявку как тестовую? После этого её можно будет удалить даже из активных. Не используйте для реального клиента.')) return;
    payload = { action:'mark_test_order', orderId:markTestOrder.dataset.markTestOrder };
    successMessage = 'Заявка помечена как тестовая.';
  } else if (deleteTestOrder) {
    const reference = String(deleteTestOrder.dataset.orderReference || '').toUpperCase();
    const confirmation = window.prompt(`Это окончательно удалит тестовую заявку и её загруженные файлы. Введите номер заявки ${reference}, чтобы подтвердить:`);
    if (String(confirmation || '').trim().toUpperCase() !== reference) { showFeedback('Удаление отменено: номер заявки не совпал.', 'error'); return; }
    payload = { action:'delete_test_order', orderId:deleteTestOrder.dataset.deleteTestOrder, confirmation:reference };
    successMessage = 'Тестовая заявка удалена.';
  } else if (adminResolveIncident) {
    const selection = window.prompt('Как разрешить инцидент?\n1 — вернуть аренду в активное состояние\n2 — подтвердить возврат на проверку\n3 — отменить до выдачи', '1');
    const outcome = ({ '1':'in_use', '2':'returned', '3':'cancelled' })[String(selection || '').trim()];
    if (!outcome) return;
    const reason = window.prompt('Укажите причину и фактическое решение по инциденту:');
    if (!reason?.trim()) return;
    if (!window.confirm('Разрешить инцидент? Решение и причина останутся в журнале.')) return;
    payload = { action:'admin_resolve_incident', orderId:adminResolveIncident.dataset.adminResolveIncident, outcome, reason:reason.trim() };
    successMessage = 'Инцидент разрешён, решение зафиксировано.';
  } else if (saveAsset) {
    const card = saveAsset.closest('.manager-order');
    const serialNumber = card?.querySelector('[data-asset-serial]')?.value?.trim() || '';
    const inventoryCode = card?.querySelector('[data-asset-inventory]')?.value?.trim() || '';
    if (!serialNumber && !inventoryCode) { showFeedback('Укажите хотя бы один идентификатор устройства.', 'error'); return; }
    payload = { action:'admin_update_laptop_asset', laptopId:saveAsset.dataset.saveAsset, serialNumber, inventoryCode };
    successMessage = 'Идентификаторы устройства сохранены.';
  } else if (correctManualTerm) {
    const card = correctManualTerm.closest('.manager-order');
    const endDate = card?.querySelector('[data-manual-rental-end-date]')?.value || '';
    if (!endDate) { showFeedback('Укажите дату возврата из бумажного договора.', 'error'); return; }
    if (!window.confirm(`Исправить срок аренды по бумажному договору до ${endDate}? Сумма аренды и залог не изменятся.`)) return;
    payload = { action:'correct_manual_rental_term', orderId:correctManualTerm.dataset.correctManualTerm, endDate };
    successMessage = 'Срок ручной аренды исправлен. Клиент увидит корректную дату в личном кабинете.';
  } else if (saveRegistry) {
    const card = saveRegistry.closest('.manager-order');
    const issues = registryValidationIssues(card);
    if (issues.length) { showRegistryValidationIssues(card, issues); return; }
    payload = { action:'save_order_registry', orderId:saveRegistry.dataset.saveRegistry, residenceAddress:card?.querySelector('[data-registry-residence]')?.value || '', supportingDocumentType:card?.querySelector('[data-registry-supporting-type]')?.value || '', rentalPurpose:card?.querySelector('[data-registry-purpose]')?.value || '', managerNote:card?.querySelector('[data-registry-note]')?.value || '', returnConditionNote:card?.querySelector('[data-registry-return]')?.value || '', identityDocumentNumber:card?.querySelector('[data-registry-identity-number]')?.value || '', identityDocumentIssuer:card?.querySelector('[data-registry-identity-issuer]')?.value || '', returnMethod:card?.querySelector('[data-registry-return-method]')?.value || '', returnLockerAddress:card?.querySelector('[data-registry-return-locker]')?.value || '' };
    successMessage = 'Данные договора и внутренний реестр сохранены.';
  } else if (issuePromo) {
    const discountPercent = Number(window.prompt('Выберите персональную скидку: 5, 10, 15 или 20 процентов.', '10'));
    if (![5, 10, 15, 20].includes(discountPercent)) { showFeedback('Допустимы скидки: 5%, 10%, 15% или 20%.', 'error'); return; }
    if (!window.confirm(`Выдать этому клиенту персональный промокод на ${discountPercent}%?`)) return;
    payload = { action:'issue_loyalty_promo', orderId:issuePromo.dataset.issuePromo, discountPercent };
    successMessage = 'Персональный промокод создан и появится у клиента в личном кабинете.';
  } else if (resolveSupport) {
    if (!window.confirm('Отметить это обращение как решённое?')) return;
    payload = { action:'resolve_support_case', orderId:resolveSupport.dataset.resolveSupport, kind:resolveSupport.dataset.supportKind };
    successMessage = 'Обращение отмечено как решённое.';
  } else if (replySupport) {
    const card = replySupport.closest('.manager-request');
    const message = card?.querySelector(`[data-support-reply="${replySupport.dataset.supportKind}"]`)?.value?.trim();
    if (!message || message.length < 3) { showFeedback('Напишите клиенту ответ хотя бы несколькими словами.', 'error'); return; }
    payload = { action:'reply_support_case', orderId:replySupport.dataset.replySupport, kind:replySupport.dataset.supportKind, message };
    successMessage = 'Ответ сохранён — клиент увидит его в личном кабинете.';
  } else if (button.dataset.document) {
    const note = button.dataset.status === 'rejected' ? window.prompt('Напишите причину отклонения. Она будет показана клиенту:') : '';
    if (button.dataset.status === 'rejected' && !note?.trim()) return;
    payload = { action:'review_document', documentId:button.dataset.document, status:button.dataset.status, note:note?.trim() || '' };
    successMessage = button.dataset.status === 'accepted' ? 'Документ принят.' : 'Документ отклонён, причина отправлена клиенту.';
  } else {
    payload = { action:'advance_order', orderId:button.dataset.order, nextStatus:button.dataset.nextStatus };
    successMessage = 'Статус заявки обновлён.';
  }
  target.disabled = true;
  const original = target.textContent;
  const isFullQr = Boolean(createPayment || createBackupPayment);
  if (isFullQr) pendingPaymentOrders.add(String(payload.orderId));
  target.textContent = isFullQr ? 'Отправляем QR-счёт клиенту…' : createReservationPayment || createBalancePayment || createExtensionPayment ? 'Создаём QR…' : createBackupDepositPayment ? 'Показываем QR…' : 'Сохраняем…';
  if (isFullQr) { target.classList.add('manager-qr-sending'); target.setAttribute('aria-busy', 'true'); }
  if (createPayment || createReservationPayment || createBalancePayment || createExtensionPayment) showFeedback('Отправляем запрос в Bakai…');
  try {
    const result = await api('POST', payload);
    if (payload.action === 'reject_all_documents') orders.forEach(order => { if (order.id === payload.orderId) order.documents.forEach(document => { if (document.status === 'pending_review') { document.status = 'rejected'; document.reviewer_note = payload.note; } }); });
    if (payload.action === 'review_document') orders.forEach(order => order.documents.forEach(document => { if (document.id === payload.documentId) { document.status = result.document?.status || payload.status; document.reviewer_note = payload.note || document.reviewer_note; if (result.order?.status) order.status = result.order.status; } }));
    if (payload.action === 'advance_order') { const order = orders.find(item => item.id === payload.orderId); if (order) order.status = result.order?.status || payload.nextStatus; }
    if (['complete_return_acceptance', 'complete_return_without_customer_video', 'complete_archa_locker_return'].includes(payload.action)) { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (['create_bakai_payment', 'create_backup_payment'].includes(payload.action)) { const order = orders.find(item => item.id === payload.orderId); if (order) order.payment = result.payment; pendingPaymentOrders.delete(String(payload.orderId)); openPaymentForms.delete(String(payload.orderId)); }
    if (payload.action === 'create_reservation_bakai_payment') { const order = orders.find(item => item.id === payload.orderId); if (order) { order.reservationPayment = result.payment; order.payment = result.payment; } }
    if (payload.action === 'create_balance_bakai_payment') { const order = orders.find(item => item.id === payload.orderId); if (order) { order.balancePayment = result.payment; order.payment = result.payment; } }
    if (payload.action === 'create_backup_deposit_payment') { const order = orders.find(item => item.id === payload.orderId); if (order) order.depositPayment = result.payment; }
    if (payload.action === 'archive_draft_order') { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (payload.action === 'revoke_bakai_payment') { const order = orders.find(item => item.id === payload.orderId); if (order) { if (result.payment?.purpose === 'deposit') order.depositPayment = result.payment; else order.payment = result.payment; } }
    if (payload.action === 'confirm_bakai_payment_manually') { const order = orders.find(item => item.id === payload.orderId); if (order) { if (result.payment?.purpose === 'deposit') order.depositPayment = result.payment; else order.payment = result.payment; if (result.order) Object.assign(order, result.order); } }
    if (payload.action === 'correct_payment_accounting') { const order = orders.find(item => item.id === payload.orderId); if (order) { order.payment = result.payment; if (result.order) Object.assign(order, result.order); } paymentCorrectionDrafts.delete(String(payload.orderId)); }
    if (['create_extension_bakai_payment','approve_free_extension'].includes(payload.action)) await load();
    if (payload.action === 'reject_extension_request') { const order = orders.find(item => item.id === payload.orderId); if (order && result.request) order.requests = (order.requests || []).map(item => item.id === payload.requestId ? { ...item, ...result.request } : item); }
    if (['admin_close_rental_early','admin_open_incident','record_laptop_buyout'].includes(payload.action)) { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); if (payload.action === 'record_laptop_buyout' && result.sale) laptopSales = [result.sale, ...laptopSales.filter(item => String(item.id) !== String(result.sale.id))]; }
    if (payload.action === 'admin_resolve_incident') { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (payload.action === 'mark_test_order') { const order = orders.find(item => item.id === payload.orderId); if (order) order.is_test = true; }
    if (payload.action === 'delete_test_order') { orders = orders.filter(order => order.id !== payload.orderId); if (String(selectedOrderId) === String(payload.orderId)) selectedOrderId = ''; }
    if (payload.action === 'admin_update_laptop_asset') { orders.forEach(order => { if (order.laptop_id === payload.laptopId) { order.laptop_serial_number = result.laptop?.serial_number || ''; order.laptop_inventory_code = result.laptop?.inventory_code || ''; } }); }
    if (payload.action === 'correct_manual_rental_term') { (result.orders || [result.order]).filter(Boolean).forEach(updated => { const order = orders.find(item => item.id === updated.id); if (order) Object.assign(order, updated); }); }
    if (payload.action === 'save_order_registry') { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); registryDrafts.delete(String(payload.orderId)); }
    if (payload.action === 'save_return_handoff') { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (payload.action === 'set_agreed_rental_price') { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (payload.action === 'resolve_support_case') { const order = orders.find(item => item.id === payload.orderId); if (order) order.supportCases = (order.supportCases || []).map(item => item.kind === payload.kind ? { ...item, status:'resolved' } : item); }
    if (payload.action === 'reply_support_case') { const order = orders.find(item => item.id === payload.orderId); if (order && result.supportCase) order.supportCases = (order.supportCases || []).map(item => item.kind === payload.kind ? { ...item, ...result.supportCase } : item); }
    if (payload.action === 'send_delivery_message') { const field = target.closest('.manager-order')?.querySelector('[data-delivery-client-message]'); if (field) field.value = ''; }
    if (['prepare_archa_handoff','record_archa_reservation','mark_locker_loaded','mark_delivery_dispatched','manager_start_rental_after_delivery','chief_start_rental_without_issue_video','send_manual_pickup_code','send_manual_return_code','start_manual_archa_return','confirm_archa_courier_return_dropoff'].includes(payload.action)) { const order = orders.find(item => item.id === payload.orderId); if (order && result.order) Object.assign(order, result.order); }
    if (payload.action === 'prepare_archa_return_handoff') { const order = orders.find(item => item.id === payload.orderId); if (order) order.returnHandoffPrepared = true; }
    if (['prepare_archa_handoff','prepare_archa_return_handoff'].includes(payload.action) && result.message) {
      transientOrderMessages.set(payload.orderId, result.message);
      navigator.clipboard?.writeText(result.message).catch(() => {});
      showFeedback(`${successMessage} Текст скопирован — вставьте его в рабочую Telegram-группу ARCHA POINT.\n\n${result.message}`, 'success');
    }
    const visibleSuccess = result.message || successMessage;
    statusEl.textContent = visibleSuccess;
    showFeedback(visibleSuccess, 'success');
    // Payment readiness depends on the server-side document and ID registry
    // checks. Reload them immediately so the action cannot be shown from a
    // stale local card after the manager just accepted a file or saved ID data.
    if (['review_document', 'save_order_registry', 'set_agreed_rental_price'].includes(payload.action)) { await load(true); statusEl.textContent = successMessage; }
    else { render(); if (isFullQr) { const currentFeedback = ordersEl.querySelector(`[data-order-feedback="${CSS.escape(String(payload.orderId))}"]`); if (currentFeedback) { currentFeedback.textContent = visibleSuccess; currentFeedback.className = 'manager-order-feedback is-success'; currentFeedback.hidden = false; } } window.setTimeout(() => load(true), 900); }
  } catch (error) { if (isFullQr) pendingPaymentOrders.delete(String(payload.orderId)); const message = isFullQr && (!error.status || error.status >= 500) ? `${error.message || 'Нет ответа от сервера.'} Обновите заявку и проверьте, появился ли счёт, прежде чем повторять.` : error.message; statusEl.textContent = message; if (isFullQr && !target.isConnected) { render(); const currentFeedback = ordersEl.querySelector(`[data-order-feedback="${CSS.escape(String(payload.orderId))}"]`); if (currentFeedback) { currentFeedback.textContent = message; currentFeedback.className = 'manager-order-feedback is-error'; currentFeedback.hidden = false; } } else showFeedback(message, 'error'); target.disabled = false; target.textContent = original; target.classList.remove('manager-qr-sending'); target.removeAttribute('aria-busy'); }
});
ordersEl.addEventListener('toggle', event => {
  if (event.target.matches('[data-payment-disclosure]')) {
    const id = String(event.target.dataset.paymentDisclosure || '');
    if (event.target.open) openPaymentForms.add(id); else openPaymentForms.delete(id);
    return;
  }
  const correction = event.target.closest('[data-payment-accounting-correction]');
  if (correction) {
    rememberPaymentCorrectionDraft(correction);
    const orderId = correction.closest('[data-manager-order]')?.dataset.managerOrder;
    if (orderId) paymentCorrectionDrafts.set(String(orderId), { ...(paymentCorrectionDrafts.get(String(orderId)) || {}), open:correction.open });
    return;
  }
  const details = event.target.closest('.manager-order-details');
  if (!details) return;
  const id = details.closest('[data-manager-order]')?.dataset.managerOrder;
  if (!id) return;
  if (details.open) openOrderDetails.add(id); else openOrderDetails.delete(id);
}, true);
document.getElementById('manager-document-viewer-close')?.addEventListener('click', closeDocumentViewer);
documentViewer?.addEventListener('click', event => { if (event.target === documentViewer) closeDocumentViewer(); });
document.addEventListener('keydown', event => { if (event.key !== 'Escape') return; if (!replacementPicker?.hidden) closeReplacementPicker(); else if (!documentViewer?.hidden) closeDocumentViewer(); });
managerPhoneInput?.addEventListener('input', () => { managerPhoneInput.value = formatPhone(managerPhoneInput.value); });
managerPhoneForm?.addEventListener('submit', async event => { event.preventDefault(); const phone = normalizePhone(managerPhoneInput.value); if (!phone) return loginMessage('Введите рабочий номер Кыргызстана: +996XXXXXXXXX.', 'error'); const button = managerPhoneForm.querySelector('button'); button.disabled = true; loginMessage('Отправляем код…'); try { await accountApi({ action:'request_code', phone }); pendingManagerPhone = phone; managerPhoneForm.hidden = true; managerCodeForm.hidden = false; managerCodeInput.focus(); loginMessage('Код отправлен. Введите 6 цифр из сообщения.', 'success'); } catch (error) { loginMessage(error.message, 'error'); } finally { button.disabled = false; } });
managerCodeForm?.addEventListener('submit', async event => { event.preventDefault(); const code = managerCodeInput.value.replace(/\D/g, ''); if (code.length !== 6) return loginMessage('Введите все 6 цифр кода.', 'error'); const button = managerCodeForm.querySelector('button'); button.disabled = true; loginMessage('Проверяем доступ…'); try { await accountApi({ action:'verify_code', phone:pendingManagerPhone, code, remember:true, scope:'manager' }); await load(); if (!dashboard.hidden) loginMessage(''); else loginMessage('Этот номер не имеет доступа к панели менеджера.', 'error'); } catch (error) { loginMessage(error.message, 'error'); } finally { button.disabled = false; } });
document.getElementById('manager-change-phone')?.addEventListener('click', () => { managerCodeForm.hidden = true; managerPhoneForm.hidden = false; managerCodeInput.value = ''; loginMessage(''); managerPhoneInput.focus(); });
function closeCatalogPanel() {
  catalogPanel.hidden = true;
  dashboard.hidden = false;
  render();
}
catalogOpenButton?.addEventListener('click', async () => {
  if (!catalogPanel.hidden) { closeCatalogPanel(); return; }
  setMobileNav(false);
  dashboard.hidden = true;
  catalogPanel.hidden = false;
  statusEl.textContent = 'Загружаем каталог…';
  try { await loadCatalogManager(); statusEl.textContent = 'Каталог загружен.'; } catch (error) { statusEl.textContent = error.message; }
});
sidebarCatalogButton?.addEventListener('click', () => catalogOpenButton?.click());
catalogCloseButton?.addEventListener('click', closeCatalogPanel);
promoOpenButton?.addEventListener('click', async () => {
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = false;
  statusEl.textContent = 'Загружаем промокоды…';
  await load(false, 'promos');
  renderPromoManager();
});
promoCloseButton?.addEventListener('click', () => { if (promoPanel) promoPanel.hidden = true; dashboard.hidden = false; render(); });
b2bOpenButton?.addEventListener('click', async () => {
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = false;
  statusEl.textContent = 'Загружаем корпоративные заявки…';
  await load(false, 'b2b');
  renderB2BManager();
});
b2bCloseButton?.addEventListener('click', () => { if (b2bPanel) b2bPanel.hidden = true; dashboard.hidden = false; render(); });
helpOpenButton?.addEventListener('click', () => {
  setMobileNav(false);
  dashboard.hidden = true;
  if (catalogPanel) catalogPanel.hidden = true;
  if (promoPanel) promoPanel.hidden = true;
  if (b2bPanel) b2bPanel.hidden = true;
  if (financePanel) financePanel.hidden = true;
  if (helpPanel) helpPanel.hidden = false;
  statusEl.textContent = 'Открыта памятка менеджера.';
});
helpCloseButton?.addEventListener('click', () => { if (helpPanel) helpPanel.hidden = true; dashboard.hidden = false; render(); });
financeOpenButton?.addEventListener('click', () => openFinanceReport());
financeCloseButton?.addEventListener('click', () => { if (financePanel) financePanel.hidden = true; dashboard.hidden = false; render(); });
financePanel?.addEventListener('click', event => {
  const button = event.target.closest('[data-finance-period]');
  if (!button) return;
  financeView = 'payments';
  const period = button.dataset.financePeriod;
  if (period === 'custom') {
    financePeriod = 'custom';
    if (financeCustomForm) financeCustomForm.hidden = false;
    if (financeFromInput && !financeFromInput.value) financeFromInput.value = periodRange('month').from;
    if (financeToInput && !financeToInput.value) financeToInput.value = bishkekIsoDate();
    return;
  }
  if (financeCustomForm) financeCustomForm.hidden = true;
  loadFinanceReport(period, financeFocus);
});
financeCustomForm?.addEventListener('submit', event => {
  event.preventDefault();
  const from = financeFromInput?.value || '';
  const to = financeToInput?.value || '';
  if (!from || !to || from > to) { statusEl.textContent = 'Выберите корректные даты отчёта: дата «с» не может быть позже даты «по».'; return; }
  loadFinanceReport('custom', financeFocus, { from, to });
});
financeExportButton?.addEventListener('click', downloadFinanceCsv);
b2bList?.addEventListener('click', async event => {
  const button = event.target.closest('[data-save-b2b]');
  if (!button) return;
  const card = button.closest('.manager-b2b-lead');
  const leadId = button.dataset.saveB2b;
  const status = card?.querySelector(`[data-b2b-status="${leadId}"]`)?.value || '';
  const managerNote = card?.querySelector(`[data-b2b-note="${leadId}"]`)?.value || '';
  button.disabled = true; button.textContent = 'Сохраняем…';
  try {
    const result = await api('POST', { action:'update_b2b_lead', leadId, status, managerNote });
    const index = b2bLeads.findIndex(lead => String(lead.id) === String(leadId));
    if (index >= 0) b2bLeads[index] = { ...b2bLeads[index], ...result.lead };
    renderB2BManager();
    statusEl.textContent = result.message;
  } catch (error) { statusEl.textContent = error.message; button.disabled = false; button.textContent = 'Сохранить B2B-заявку'; }
});
promoForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const button = promoForm.querySelector('[type="submit"]');
  const data = new FormData(promoForm);
  const phone = normalizePhone(data.get('phone'));
  const discountPercent = Number(data.get('discountPercent'));
  if (!phone) { statusEl.textContent = 'Введите номер клиента в формате +996XXXXXXXXX.'; return; }
  if (![5, 10, 15, 20].includes(discountPercent)) { statusEl.textContent = 'Выберите размер скидки 5%, 10%, 15% или 20%.'; return; }
  if (!window.confirm(`Выдать персональный промокод ${phone} на ${discountPercent}% сроком на 30 дней?`)) return;
  button.disabled = true; button.textContent = 'Выдаём…';
  try {
    const result = await api('POST', { action:'issue_personal_promo', phone, discountPercent });
    statusEl.textContent = `${result.message} Код: ${result.promo?.code || 'создан'}.`;
    promoForm.reset();
    await load(true);
    renderPromoManager();
  } catch (error) { statusEl.textContent = error.message; }
  finally { button.disabled = false; button.textContent = 'Выдать промокод'; }
});
promoList?.addEventListener('click', async event => {
  const revoke = event.target.closest('[data-revoke-promo]');
  if (!revoke) return;
  if (!window.confirm('Отозвать этот неиспользованный промокод? В новой заявке он больше не сработает.')) return;
  revoke.disabled = true; revoke.textContent = 'Отзываем…';
  try { const result = await api('POST', { action:'revoke_personal_promo', promoId:revoke.dataset.revokePromo }); statusEl.textContent = result.message; await load(true); renderPromoManager(); }
  catch (error) { statusEl.textContent = error.message; revoke.disabled = false; revoke.textContent = 'Отозвать'; }
});
catalogResetButton?.addEventListener('click', resetCatalogForm);
catalogList?.addEventListener('click', async event => {
  const edit = event.target.closest('[data-catalog-edit]');
  if (edit) return editCatalogLaptop(edit.dataset.catalogEdit);
  const visibility = event.target.closest('[data-catalog-visibility]');
  if (!visibility) return;
  const isVisible = visibility.dataset.visible === '1';
  if (!window.confirm(isVisible ? 'Показать эту модель на сайте?' : 'Скрыть модель из витрины? Старые заявки сохранятся.')) return;
  visibility.disabled = true;
  try {
    const result = await catalogApi('POST', { action:'set_catalog_visibility', laptopId:visibility.dataset.catalogVisibility, isVisible });
    const index = catalogLaptops.findIndex(item => String(item.id) === String(visibility.dataset.catalogVisibility));
    if (index >= 0) catalogLaptops[index] = { ...catalogLaptops[index], ...result.laptop };
    renderCatalogManager(); statusEl.textContent = result.message;
  } catch (error) { visibility.disabled = false; statusEl.textContent = error.message; }
});
catalogForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const button = catalogForm.querySelector('[type="submit"]');
  const data = new FormData(catalogForm);
  const file = data.get('imageFile');
  button.disabled = true; button.textContent = 'Сохраняем…';
  try {
    let imageUrl = '';
    if (file instanceof File && file.size) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) throw new Error('Загрузите JPG, PNG или WEBP до 8 МБ.');
      button.textContent = 'Загружаем фото…';
      const ticket = await catalogApi('POST', { action:'create_catalog_image_upload', contentType:file.type, byteSize:file.size });
      const upload = await fetch(ticket.uploadUrl, { method:'PUT', headers:{ Authorization:`Bearer ${ticket.token}`, 'x-upsert':'false', 'content-type':file.type }, body:file });
      if (!upload.ok) throw new Error('Не удалось загрузить фото. Проверьте соединение и попробуйте снова.');
      imageUrl = ticket.publicUrl;
    }
    const existing = catalogLaptops.find(item => String(item.id) === String(data.get('laptopId')));
    const payload = { action:'save_catalog_laptop', laptopId:data.get('laptopId'), title:data.get('title'), category:data.get('category'), badge:data.get('badge'), cpu:data.get('cpu'), ram:data.get('ram'), storage:data.get('storage'), dailyRate:data.get('dailyRate'), priceText:data.get('priceText'), sortOrder:data.get('sortOrder'), description:data.get('description'), useCases:data.get('useCases'), isVisible:data.get('isVisible') === 'on', imageUrl:imageUrl || catalogField(existing, 'image_url', 'image') || '' };
    const result = await catalogApi('POST', payload);
    const index = catalogLaptops.findIndex(item => String(item.id) === String(result.laptop.id));
    if (index >= 0) catalogLaptops[index] = result.laptop; else catalogLaptops.push(result.laptop);
    catalogLaptops.sort((left, right) => Number(left.sort_order || 0) - Number(right.sort_order || 0) || Number(left.id || 0) - Number(right.id || 0));
    renderCatalogManager(); resetCatalogForm(); statusEl.textContent = result.message;
  } catch (error) { statusEl.textContent = error.message; } finally { button.disabled = false; button.textContent = 'Сохранить модель'; }
});
async function loadInitialManager() {
  managerLoading.hidden = false;
  managerLoadingRetry.hidden = true;
  managerLoadingMessage.textContent = 'Проверяем вход и обновляем заявки…';
  await load();
  if (!gate.hidden || !dashboard.hidden) {
    managerLoading.hidden = true;
  } else {
    managerLoadingMessage.textContent = statusEl.textContent || 'Не удалось загрузить панель. Проверьте соединение и попробуйте снова.';
    managerLoadingRetry.hidden = false;
  }
}
managerLoadingRetry?.addEventListener('click', loadInitialManager);
loadInitialManager();
