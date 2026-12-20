const STORAGE_KEY = 'zhyr_app_state_v2';

const SVG = {
  bell: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/><circle cx="17.5" cy="6.5" r="3.5" fill="#F4F2ED"/><circle cx="17.5" cy="6.5" r="2.2" fill="#1C1B1A"/></svg>`,
  settings: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  chevron: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  plusBox: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  edit: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  sliders: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  recipes: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18v2H3z"/><path d="M12 6a7 7 0 0 1 7 7H5a7 7 0 0 1 7-7z"/><circle cx="12" cy="4" r="1.5"/></svg>`,
  calendar: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="15.5" cy="15.5" r="3" fill="#FFFFFF"/><polyline points="15.5 14 15.5 15.5 16.5 16.5"/></svg>`,
  shopping: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 6 9 9 5"/><line x1="12" y1="7" x2="20" y2="7"/><polyline points="4 12 6 14 9 10"/><line x1="12" y1="12" x2="20" y2="12"/><polyline points="4 17 6 19 9 15"/><line x1="12" y1="17" x2="20" y2="17"/></svg>`,
  fridge: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="8" y1="5" x2="8" y2="8"/><line x1="8" y1="13" x2="8" y2="17"/></svg>`,
  freezer: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><line x1="4" y1="8" x2="20" y2="8"/><path d="M12 11v6M9.5 12.5l5 3M14.5 12.5l-5 3"/></svg>`,
  pantry: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1.5 10h-11z"/><path d="M8 10V5h3v5M14 10V6l3 1v3"/></svg>`,
  sweets: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M7.5 9.5L4 6l1 4-3 1 4 3.5M16.5 14.5L20 18l-1-4 3-1-4-3.5"/></svg>`,
  bar: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h6l-1 6a2 2 0 0 1-4 0L5 4z"/><line x1="8" y1="12" x2="8" y2="20"/><line x1="5" y1="20" x2="11" y2="20"/><path d="M14 7h5v4a2.5 2.5 0 0 1-5 0V7z"/><line x1="16.5" y1="13.5" x2="16.5" y2="20"/><line x1="14" y1="20" x2="19" y2="20"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
};

const DOW_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTH_NAMES = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function toISODate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayISO() {
  return toISODate(new Date());
}

function addDaysToDate(baseISO, days) {
  const d = new Date(baseISO + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

// Генерация ленты дней вокруг выбранной даты
function buildDaysList(centerISO) {
  const todayISO = getTodayISO();
  const list = [];
  for (let offset = -14; offset <= 45; offset++) {
    const iso = addDaysToDate(centerISO, offset);
    const d = new Date(iso + 'T00:00:00');
    list.push({
      id: iso,
      dow: DOW_NAMES[d.getDay()],
      date: String(d.getDate()),
      isToday: iso === todayISO
    });
  }
  return list;
}

function formatFullDateTitle(iso) {
  const todayISO = getTodayISO();
  const d = new Date(iso + 'T00:00:00');
  const base = `${d.getDate()} ${MONTH_NAMES[d.getMonth()]}, ${DOW_NAMES[d.getDay()]}`;
  if (iso === todayISO) return `Сегодня · ${base}`;
  if (iso === addDaysToDate(todayISO, 1)) return `Завтра · ${base}`;
  if (iso === addDaysToDate(todayISO, -1)) return `Вчера · ${base}`;
  return base;
}

function getDefaultData() {
  const today = getTodayISO();
  return {
    tab: 'calendar',
    handedness: 'right',
    selectedDay: today,
    selectedStorage: 'fridge',
    meals: {
      [today]: [
        { id: 'm1', title: 'Завтрак', time: '07:11', items: ['Гранола очень люблю Женечку'] },
        { id: 'm2', title: 'Обед', time: '13:08', items: ['Пиво) с креветками', 'Виски, Аперолька'] },
        { id: 'm3', title: 'Ужин', time: '18:41', items: [] },
        { id: 'm4', title: '', time: '', items: [], custom: true },
      ]
    },
    storages: [
      { id: 'bar', name: 'Бар', icon: 'bar' },
      { id: 'sweets', name: 'Шкаф сладости', icon: 'sweets' },
      { id: 'pantry', name: 'Шкаф крупы', icon: 'pantry' },
      { id: 'freezer', name: 'Морозильник', icon: 'freezer' },
      { id: 'fridge', name: 'Холодильник', icon: 'fridge' },
    ],
    items: [
      { id: 'p1', storageId: 'fridge', name: 'Помидор', qty: '2', unit: 'шт', expiryDate: addDaysToDate(today, 1), selected: false },
      { id: 'p2', storageId: 'fridge', name: 'Банан', qty: '500', unit: 'кг', expiryDate: addDaysToDate(today, -1), selected: false },
      { id: 'p3', storageId: 'fridge', name: 'Молоко', qty: '500', unit: 'мл', expiryDate: addDaysToDate(today, 6), selected: false },
      { id: 'p4', storageId: 'freezer', name: 'Креветки королевские', qty: '1', unit: 'кг', expiryDate: addDaysToDate(today, 90), selected: false },
      { id: 'p5', storageId: 'bar', name: 'Апероль', qty: '700', unit: 'мл', expiryDate: addDaysToDate(today, 365), selected: false },
      { id: 'p6', storageId: 'sweets', name: 'Гранола медовая', qty: '350', unit: 'г', expiryDate: addDaysToDate(today, 60), selected: false },
    ]
  };
}

function loadSavedState() {
  const defaults = getDefaultData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      tab: parsed.tab || defaults.tab,
      handedness: parsed.handedness || defaults.handedness,
      selectedDay: parsed.selectedDay || getTodayISO(),
      selectedStorage: parsed.selectedStorage || defaults.selectedStorage,
      meals: parsed.meals || defaults.meals,
      storages: Array.isArray(parsed.storages) && parsed.storages.length ? parsed.storages : defaults.storages,
      items: Array.isArray(parsed.items) ? parsed.items : defaults.items,
    };
  } catch (e) {
    return defaults;
  }
}

const saved = loadSavedState();

const state = {
  ...saved,
  days: buildDaysList(saved.selectedDay),
  search: '',
  notifExpanded: false,
  modal: null,
  expiryMode: 'direct',
  newStorageIcon: 'fridge'
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tab: state.tab,
      handedness: state.handedness,
      selectedDay: state.selectedDay,
      selectedStorage: state.selectedStorage,
      meals: state.meals,
      storages: state.storages,
      items: state.items
    }));
  } catch (e) {
    console.warn('Ошибка сохранения:', e);
  }
}
