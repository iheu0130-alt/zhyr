const SUPABASE_URL = 'https://' + 'hhtrxkiueqdeensdkryl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_IMO-AHAvJ1inQ05YVpdFsQ_kAKnWaw5';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const PREFS_KEY = 'zhyr_local_prefs_v1';
function isDarkColor(hex) {
  if (!hex || !hex.startsWith('#') || hex.length < 7) return false;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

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
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  google: `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`,
  apple: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`
};

const DOW_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTH_NAMES = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function toISODate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayISO() { return toISODate(new Date()); }

function addDaysToDate(baseISO, days) {
  const d = new Date(baseISO + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

function buildDaysList(centerISO) {
  const todayISO = getTodayISO();
  const list = [];
  for (let offset = -14; offset <= 45; offset++) {
    const iso = addDaysToDate(centerISO, offset);
    const d = new Date(iso + 'T00:00:00');
    list.push({ id: iso, dow: DOW_NAMES[d.getDay()], date: String(d.getDate()), isToday: iso === todayISO });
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

function loadLocalPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
  } catch (e) { return {}; }
}

const prefs = loadLocalPrefs();

const state = {
  authLoading: true,
  user: null,
  familyId: null,
  inviteCode: '',
  authError: '',
  familyNotice: '',
  authMode: 'login',

  tab: prefs.tab || 'calendar',
  handedness: prefs.handedness || 'right',
    bgColor: prefs.bgColor || '#F4F2ED',
  cardColor: prefs.cardColor || '#FFFFFF',

  selectedDay: getTodayISO(),
  selectedStorage: prefs.selectedStorage || 'fridge',
  days: buildDaysList(getTodayISO()),

  // Настройки Push-уведомлений (по умолчанию 15:00 - 17:00)
  pushEnabled: prefs.pushEnabled !== undefined ? prefs.pushEnabled : false,
  notifStart: prefs.notifStart || '15:00',
  notifEnd: prefs.notifEnd || '17:00',
  lastPushDate: prefs.lastPushDate || '',

  storages: [],
  items: [],
  meals: {},
  selectedIds: new Set(),

  search: '',
  notifExpanded: false,
  modal: null,
  expiryMode: 'direct',
  newStorageIcon: 'fridge'
};

function saveLocalPrefs() {
  localStorage.setItem(PREFS_KEY, JSON.stringify({
    tab: state.tab,
    handedness: state.handedness,
    bgColor: state.bgColor,
    cardColor: state.cardColor,
    selectedStorage: state.selectedStorage,
    pushEnabled: state.pushEnabled,
    notifStart: state.notifStart,
    notifEnd: state.notifEnd,
    lastPushDate: state.lastPushDate
  }));
}


let realtimeChannel = null;

async function initAuthAndData() {
  const { data: { session } } = await sb.auth.getSession();
  state.user = session?.user || null;

  if (state.user) {
    await ensureAndLoadFamily();
  }
  state.authLoading = false;
  if (typeof render === 'function') render();

  // Запускаем проверку Push-уведомлений раз в минуту
  setInterval(() => {
    if (typeof checkAndSendScheduledPush === 'function') checkAndSendScheduledPush();
  }, 60000);

  sb.auth.onAuthStateChange(async (_event, session) => {
    const newUser = session?.user || null;
    if (newUser && newUser.id !== state.user?.id) {
      state.user = newUser;
      state.authLoading = true;
      if (typeof render === 'function') render();
      await ensureAndLoadFamily();
      state.authLoading = false;
      if (typeof render === 'function') render();
    } else if (!newUser) {
      state.user = null;
      state.familyId = null;
      if (realtimeChannel) sb.removeChannel(realtimeChannel);
      if (typeof render === 'function') render();
    }
  });
}

async function ensureAndLoadFamily() {
  const { data: member } = await sb
    .from('family_members')
    .select('family_id, families(invite_code)')
    .eq('user_id', state.user.id)
    .maybeSingle();

  if (member) {
    state.familyId = member.family_id;
    state.inviteCode = member.families?.invite_code || '';
    await fetchFamilyData();
    subscribeRealtime();
  } else {
    await createNewFamilyGroup();
  }
}

async function fetchFamilyData() {
  if (!state.familyId) return;

  const [stRes, itRes, mlRes] = await Promise.all([
    sb.from('storages').select('*').eq('family_id', state.familyId).order('sort_order', { ascending: true }),
    sb.from('items').select('*').eq('family_id', state.familyId),
    sb.from('day_meals').select('*').eq('family_id', state.familyId)
  ]);

  state.storages = stRes.data || [];
  if (state.storages.length && !state.storages.some(s => s.id === state.selectedStorage)) {
    state.selectedStorage = state.storages[state.storages.length - 1].id;
  }

  state.items = (itRes.data || []).map(row => ({
    id: row.id,
    storageId: row.storage_id,
    name: row.name,
    qty: row.qty,
    unit: row.unit,
    expiryDate: row.expiry_date || '',
    remindDays: row.remind_days !== null && row.remind_days !== undefined ? Number(row.remind_days) : 1
  }));

  const mealsMap = {};
  (mlRes.data || []).forEach(row => {
    mealsMap[row.day_iso] = row.meals_json || [];
  });
  state.meals = mealsMap;

  if (typeof checkAndSendScheduledPush === 'function') checkAndSendScheduledPush();
}

function subscribeRealtime() {
  if (realtimeChannel) sb.removeChannel(realtimeChannel);
  realtimeChannel = sb
    .channel('family-sync-' + state.familyId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'items', filter: `family_id=eq.${state.familyId}` }, async () => {
      await fetchFamilyData();
      if (typeof render === 'function') render(true);
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'storages', filter: `family_id=eq.${state.familyId}` }, async () => {
      await fetchFamilyData();
      if (typeof render === 'function') render(true);
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'day_meals', filter: `family_id=eq.${state.familyId}` }, async () => {
      await fetchFamilyData();
      if (typeof render === 'function') render(true);
    })
    .subscribe();
}

async function createNewFamilyGroup() {
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  const { data: fam, error } = await sb.from('families').insert({ invite_code: code }).select().single();
  if (error) throw error;

  await sb.from('family_members').upsert({
    user_id: state.user.id,
    family_id: fam.id,
    email: state.user.email
  });

  const prefix = fam.id.slice(0, 8);
  const defaultStorages = [
    { id: `${prefix}-bar`, family_id: fam.id, name: 'Бар', icon: 'bar', sort_order: 1 },
    { id: `${prefix}-sweets`, family_id: fam.id, name: 'Шкаф сладости', icon: 'sweets', sort_order: 2 },
    { id: `${prefix}-pantry`, family_id: fam.id, name: 'Шкаф крупы', icon: 'pantry', sort_order: 3 },
    { id: `${prefix}-freezer`, family_id: fam.id, name: 'Морозильник', icon: 'freezer', sort_order: 4 },
    { id: `${prefix}-fridge`, family_id: fam.id, name: 'Холодильник', icon: 'fridge', sort_order: 5 },
  ];
  await sb.from('storages').insert(defaultStorages);

  const today = getTodayISO();
  await sb.from('items').insert([
    { id: `${prefix}-p1`, family_id: fam.id, storage_id: `${prefix}-fridge`, name: 'Помидор', qty: '2', unit: 'шт', expiry_date: addDaysToDate(today, 1), remind_days: 1 },
    { id: `${prefix}-p2`, family_id: fam.id, storage_id: `${prefix}-fridge`, name: 'Молоко', qty: '500', unit: 'мл', expiry_date: addDaysToDate(today, 5), remind_days: 1 },
  ]);

  state.familyId = fam.id;
  state.inviteCode = code;
  await fetchFamilyData();
  subscribeRealtime();
}

async function switchFamilyByCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  if (!code) throw new Error('Введите код приглашения');
  if (code === state.inviteCode) throw new Error('Вы уже находитесь в этой семье');

  const { data: fam, error } = await sb.from('families').select('id').eq('invite_code', code).maybeSingle();
  if (error || !fam) throw new Error('Семья с таким кодом не найдена');

  const { error: updErr } = await sb.from('family_members').upsert({
    user_id: state.user.id,
    family_id: fam.id,
    email: state.user.email
  });
  if (updErr) throw updErr;

  state.familyId = fam.id;
  state.inviteCode = code;
  state.selectedIds.clear();
  await fetchFamilyData();
  subscribeRealtime();
}
