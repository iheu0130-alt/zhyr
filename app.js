function getDayMeals(dayId) {
  if (!state.meals[dayId]) {
    return [
      { id: dayId + '-1', title: 'Завтрак', time: '08:00', items: [] },
      { id: dayId + '-2', title: 'Обед', time: '13:00', items: [] },
      { id: dayId + '-3', title: 'Ужин', time: '19:00', items: [] },
      { id: dayId + '-4', title: '', time: '', items: [], custom: true },
    ];
  }
  return state.meals[dayId];
}

function getDaysPlural(n) {
  const abs = Math.abs(n) % 100;
  const n1 = abs % 10;
  if (abs > 10 && abs < 20) return 'дней';
  if (n1 > 1 && n1 < 5) return 'дня';
  if (n1 === 1) return 'день';
  return 'дней';
}

function getExpiryInfo(item) {
  const dateStr = item.expiryDate;
  const threshold = item.remindDays !== undefined && item.remindDays !== null ? Number(item.remindDays) : 1;

  if (!dateStr) return { text: 'Срок не указан', status: 'ok', diff: 999 };
  const t = new Date(getTodayISO() + 'T00:00:00');
  const e = new Date(dateStr + 'T00:00:00');
  const diff = Math.round((e - t) / 86400000);

  if (diff < 0) return { text: 'Уже хана. Выбросьте', status: 'expired', diff };
  if (diff === 0) return { text: 'Хана сегодня!', status: 'warning', diff };
  if (diff <= threshold) return { text: `Хана через ${diff} ${getDaysPlural(diff)}`, status: 'warning', diff };
  const [y, m, d] = dateStr.split('-');
  return { text: `Хана ${d}.${m}.${y}`, status: 'ok', diff };
}

function getNotifications() {
  const redList = [];
  const blueList = [];

  state.items.forEach(it => {
    const info = getExpiryInfo(it);
    if (info.status === 'expired') {
      redList.push({ priority: 1, diff: info.diff, text: `${it.name} — срок годности истёк`, cls: 'dot-red' });
    } else if (info.status === 'warning') {
      const whenText = info.diff === 0 ? 'заканчивается сегодня' : `заканчивается через ${info.diff} ${getDaysPlural(info.diff)}`;
      blueList.push({ priority: 2, diff: info.diff, text: `${it.name} — ${whenText}`, cls: 'dot-amber' });
    }
  });

  redList.sort((a, b) => a.diff - b.diff);
  blueList.sort((a, b) => a.diff - b.diff);

  const combined = [...redList, ...blueList];
  if (combined.length === 0) {
    combined.push({ priority: 3, text: 'Всё свежее, просрочки нет', cls: 'dot-blue' });
  }
  return combined;
}

function checkAndSendScheduledPush(forceTest = false) {
  if (!('Notification' in window)) return;
  if (!forceTest && (!state.pushEnabled || Notification.permission !== 'granted')) return;

  const notifs = getNotifications().filter(n => n.priority <= 2);
  if (notifs.length === 0) {
    if (forceTest) alert('Сейчас нет продуктов с истекающим или истёкшим сроком годности.');
    return;
  }

  if (!forceTest) {
    const todayISO = getTodayISO();
    if (state.lastPushDate === todayISO) return;
    const now = new Date();
    const curMins = now.getHours() * 60 + now.getMinutes();
    const [sh, sm] = (state.notifStart || '15:00').split(':').map(Number);
    const [eh, em] = (state.notifEnd || '17:00').split(':').map(Number);
    if (curMins < sh * 60 + sm || curMins > eh * 60 + em) return;

    state.lastPushDate = todayISO;
    saveLocalPrefs();
  }

  const bodyText = notifs.slice(0, 4).map(n => '• ' + n.text).join('\n');
  new Notification('Схроны: проверьте сроки годности', { body: bodyText });
}

function scrollActiveDayIntoView() {
  const rail = document.getElementById('days-rail');
  const activeBtn = rail ? rail.querySelector('.rail-btn.active') : null;
  if (rail && activeBtn) {
    rail.scrollTop = activeBtn.offsetTop - rail.clientHeight / 2 + activeBtn.clientHeight / 2;
  }
}

function findDefaultStorageForIcon(icon) {
  if (icon === 'none') return '';
  const exact = state.storages.find(s => s.icon === icon);
  return exact ? exact.id : (state.storages[state.storages.length - 1]?.id || '');
}

function render(keepRailScroll = false) {
  const prevScroll = document.getElementById('days-rail')?.scrollTop || 0;
  const root = document.getElementById('app');
  root.className = 'phone';

  const darkCard = isDarkColor(state.cardColor);
  root.style.setProperty('--bg-main', state.bgColor);
  root.style.setProperty('--bg-card', state.cardColor);
  root.style.setProperty('--text-main', darkCard ? '#FFFFFF' : '#1C1B1A');
  root.style.setProperty('--text-muted', darkCard ? 'rgba(255,255,255,0.65)' : '#6B7280');
  root.style.setProperty('--border-soft', darkCard ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)');
  root.style.setProperty('--pill-bg', darkCard ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.06)');

  if (state.authLoading) {
    root.innerHTML = `<div style="flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-muted);font-size:15px;">Загрузка данных...</div>`;
    return;
  }

  if (!state.user) {
    const isLogin = state.authMode === 'login';
    root.innerHTML = `
      <div class="auth-screen">
        <div class="auth-card">
          <div class="auth-title">Схроны и Календарь</div>
          <div class="auth-sub">Войдите через Google, чтобы хранить продукты и синхронизировать меню с партнёром</div>
          ${state.authError ? `<div class="auth-error">${state.authError}</div>` : ''}
          <button class="google-btn" onclick="loginWithGoogle()">${SVG.google}<span>Продолжить с Google</span></button>
          <div class="divider-text">или по почте</div>
          <div class="field"><input id="auth-email" class="input" type="email" placeholder="Ваш Email" /></div>
          <div class="field"><input id="auth-pass" class="input" type="password" placeholder="Пароль (от 6 символов)" /></div>
          <button class="primary-btn" onclick="submitEmailAuth()" style="margin-bottom:10px">${isLogin ? 'Войти' : 'Зарегистрироваться'}</button>
          <button class="secondary-btn" onclick="toggleAuthMode()">${isLogin ? 'Создать аккаунт по почте' : 'Уже есть аккаунт? Войти'}</button>
        </div>
      </div>
    `;
    return;
  }

  const isLeft = state.handedness === 'left';
  const todayISO = getTodayISO();
  const notifs = getNotifications();
  const visibleNotifs = state.notifExpanded ? notifs : notifs.slice(0, 1);
  const q = state.search.trim().toLowerCase();

  let workspaceHTML = '';

  if (q) {
    // СКВОЗНОЙ ПОИСК ПО СХРОНАМ, ПОКУПКАМ И БУДУЩИМ ДНЯМ КАЛЕНДАРЯ
    const statusWeight = { expired: 1, warning: 2, ok: 3 };
    const foundItems = state.items
      .filter(it => it.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const stA = getExpiryInfo(a).status;
        const stB = getExpiryInfo(b).status;
        if (statusWeight[stA] !== statusWeight[stB]) return statusWeight[stA] - statusWeight[stB];
        return a.name.toLowerCase().localeCompare(b.name.toLowerCase(), 'ru');
      });

    const foundShop = state.shopItems
      .filter(si => si.name.toLowerCase().includes(q))
      .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase(), 'ru'));

    const foundMeals = [];
    Object.entries(state.meals).forEach(([dayIso, mealsArr]) => {
      if (dayIso < todayISO) return;
      (mealsArr || []).forEach(m => {
        (m.items || []).forEach(dish => {
          if (dish.toLowerCase().includes(q) || (m.title && m.title.toLowerCase().includes(q))) {
            foundMeals.push({ dayIso, mealTitle: m.title || 'Приём пищи', time: m.time || '', dish });
          }
        });
      });
    });
    foundMeals.sort((a, b) => a.dayIso.localeCompare(b.dayIso));

    const totalFound = foundItems.length + foundShop.length + foundMeals.length;

    workspaceHTML = `
      <div class="workspace">
        <div class="main-card">
          <div class="storage-header">
            <div class="storage-title">Найдено: ${totalFound}</div>
          </div>
          <div class="scroll-area" style="padding:12px">
            ${totalFound === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:14px;padding:40px 0">Ничего не найдено</div>` : ''}

            ${foundItems.length > 0 ? `
              <div class="shop-cat-header">В схронах (${foundItems.length})</div>
              ${foundItems.map(it => {
                const exp = getExpiryInfo(it);
                const stName = state.storages.find(s => s.id === it.storageId)?.name || 'Схрон';
                return `
                  <div class="prod-card">
                    <div class="prod-top">
                      <div class="prod-left" style="flex-direction:column;align-items:flex-start;gap:2px;">
                        <div class="prod-name">${it.name}</div>
                        <span style="font-size:11.5px;color:var(--text-muted);">${stName}</span>
                      </div>
                      <div class="prod-qty">${it.qty} ${it.unit}</div>
                    </div>
                    <div class="prod-bottom" style="padding-left:0;">
                      <div class="prod-exp ${exp.status}">${exp.text}</div>
                      <button class="icon-btn" style="padding:4px" onclick="openProductModal('${it.id}')">${SVG.edit}</button>
                    </div>
                  </div>
                `;
              }).join('')}
            ` : ''}

            ${foundShop.length > 0 ? `
              <div class="shop-cat-header">В покупках (${foundShop.length})</div>
              ${foundShop.map(si => {
                const listName = state.shopLists.find(l => l.id === si.listId)?.name || 'Список';
                return `
                  <div class="prod-card" style="cursor:pointer;" onclick="state.search='';state.tab='shopping';selectShopList('${si.listId}');">
                    <div class="prod-top">
                      <div class="prod-name">${si.name}</div>
                      <div class="prod-qty">${si.qty} ${si.unit}</div>
                    </div>
                    <div class="shop-meta-badge">${listName} · ${si.category}</div>
                  </div>
                `;
              }).join('')}
            ` : ''}

            ${foundMeals.length > 0 ? `
              <div class="shop-cat-header">В календаре (${foundMeals.length})</div>
              ${foundMeals.map(fm => `
                <div class="prod-card" style="cursor:pointer;" onclick="state.search='';state.tab='calendar';jumpToDate('${fm.dayIso}');">
                  <div class="prod-top">
                    <div class="prod-name">${fm.dish}</div>
                    <div style="font-size:12px;color:var(--text-muted);">${fm.time}</div>
                  </div>
                  <div class="shop-meta-badge">${formatFullDateTitle(fm.dayIso)} · ${fm.mealTitle}</div>
                </div>
              `).join('')}
            ` : ''}
          </div>
        </div>
      </div>
    `;
  } else if (state.tab === 'calendar' || state.tab === 'storage' || state.tab === 'shopping') {
    let cardContent = '';
    let sideRail = '';

    if (state.tab === 'calendar') {
      const meals = getDayMeals(state.selectedDay);
      const isNotToday = state.selectedDay !== todayISO;

      cardContent = `
        <div class="day-banner">
          <span>${formatFullDateTitle(state.selectedDay)}</span>
          ${isNotToday ? `<button class="today-pill" onclick="jumpToDate('${todayISO}')">Сегодня</button>` : ''}
        </div>
        <div class="scroll-area">
          ${meals.map(m => {
            const dishes = m.items;
            const title = m.custom && !m.title ? '...' : m.title;
            const time = m.custom && !m.time ? '.....' : m.time;

            return `
              <div class="meal-slot">
                <div class="meal-header"><span>${title}</span><span>${time}</span></div>
                ${dishes.length ? `
                  <div>
                    ${dishes.map((d, i) => `
                      <div class="dish-row">
                        <div class="dish-text">${d}</div>
                        <button class="del-dish" onclick="removeDish('${m.id}', ${i})">×</button>
                      </div>
                    `).join('')}
                    <button class="add-more-link" onclick="openMealModal('${m.id}')">+ добавить ещё</button>
                  </div>
                ` : `
                  <div class="center-plus-wrap">
                    <button class="icon-btn" onclick="openMealModal('${m.id}')">${SVG.plusBox}</button>
                  </div>
                `}
              </div>
            `;
          }).join('')}
        </div>
      `;

      sideRail = `
        <div class="side-rail-wrap">
          <div class="side-rail" id="days-rail">
            ${state.days.map(d => `
              <button class="rail-btn ${d.id === state.selectedDay ? 'active' : ''} ${d.isToday ? 'is-today' : ''}"
                      onclick="selectDay('${d.id}')">
                <span style="font-size:15px">${d.dow}</span>
                <span style="font-size:16px">${d.date}</span>
              </button>
            `).join('')}
          </div>
          <div class="rail-date-pick" title="Выбрать любую дату">
            ${SVG.calendar}
            <input type="date" class="hidden-date-input" value="${state.selectedDay}" onchange="jumpToDate(this.value)" />
          </div>
        </div>
      `;
    } else if (state.tab === 'storage') {
      const currentSt = state.storages.find(s => s.id === state.selectedStorage) || state.storages[0] || { name: 'Схрон' };
      const statusWeight = { expired: 1, warning: 2, ok: 3 };

      const filtered = state.items
        .filter(it => it.storageId === state.selectedStorage)
        .sort((a, b) => {
          const stA = getExpiryInfo(a).status;
          const stB = getExpiryInfo(b).status;
          if (statusWeight[stA] !== statusWeight[stB]) {
            return statusWeight[stA] - statusWeight[stB];
          }
          return a.name.toLowerCase().localeCompare(b.name.toLowerCase(), 'ru');
        });

      const selCount = state.selectedIds.size;

      cardContent = `
        <div class="storage-header">
          <div class="storage-title">${currentSt.name}</div>
          ${selCount > 0 ? `<button class="bulk-del-btn" onclick="deleteSelected()">Удалить (${selCount})</button>` : ''}
        </div>
        <div class="scroll-area" style="padding:12px">
          ${filtered.length === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:14px;padding:40px 0">В этой ячейке пока пусто</div>` : ''}
          ${filtered.map(it => {
            const exp = getExpiryInfo(it);
            const isChecked = state.selectedIds.has(it.id);
            return `
              <div class="prod-card">
                <div class="prod-top">
                  <div class="prod-left">
                    <button class="checkbox ${isChecked ? 'checked' : ''}" onclick="toggleSelect('${it.id}')">${isChecked ? SVG.check : ''}</button>
                    <div class="prod-name">${it.name}</div>
                  </div>
                  <div class="prod-qty">${it.qty} ${it.unit}</div>
                </div>
                <div class="prod-bottom">
                  <div class="prod-exp ${exp.status}">${exp.text}</div>
                  <button class="icon-btn" style="padding:4px" onclick="openProductModal('${it.id}')">${SVG.edit}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="storage-footer">
          <button class="icon-btn" onclick="openProductModal(null)">
            ${SVG.plusBox} <span style="font-size:14px;font-weight:600">Добавить продукт</span>
          </button>
        </div>
      `;

      sideRail = `
        <div class="side-rail-wrap">
          <div class="side-rail storage-rail">
            <button class="rail-btn" onclick="openNewStorageModal()" title="Новая ячейка">${SVG.plusBox}</button>
            ${state.storages.map(st => `
              <button class="rail-btn ${st.id === state.selectedStorage ? 'active' : ''}"
                      onclick="selectStorage('${st.id}')" title="${st.name}">
                ${SVG[st.icon] || SVG.fridge}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.tab === 'shopping') {
      // ЭКРАН ПОКУПКИ (в стиле холодильника: списки сбоку, категории магазина внутри)
      const curList = state.shopLists.find(l => l.id === state.selectedShopList) || state.shopLists[0] || { name: 'Базовый список' };
      const listItems = state.shopItems.filter(si => si.listId === curList.id);
      const checkedItems = listItems.filter(si => si.checked);

      // Группировка по категориям в порядке обхода магазина
      const byCat = {};
      listItems.forEach(si => {
        const c = si.category || 'Хозтовары и прочее';
        if (!byCat[c]) byCat[c] = [];
        byCat[c].push(si);
      });

      const orderedCats = Object.keys(byCat).sort((a, b) => {
        const ia = SHOP_CATEGORIES.indexOf(a);
        const ib = SHOP_CATEGORIES.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

      cardContent = `
        <div class="storage-header">
          <div class="storage-title">${curList.name}</div>
          ${checkedItems.length > 0 ? `
            <button class="today-pill" style="background:var(--text-main) !important;color:var(--bg-card) !important;" onclick="openDistributeModal()">
              В схроны (${checkedItems.length})
            </button>
          ` : ''}
        </div>
        <div class="scroll-area" style="padding:10px 12px">
          ${listItems.length === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:14px;padding:40px 0">Список покупок пуст</div>` : ''}
          ${orderedCats.map(cat => {
            const catItems = byCat[cat].sort((a, b) => {
              if (a.checked !== b.checked) return a.checked ? 1 : -1;
              return a.name.toLowerCase().localeCompare(b.name.toLowerCase(), 'ru');
            });
            return `
              <div class="shop-cat-header">${cat}</div>
              ${catItems.map(si => {
                const stName = si.skipStorage
                  ? 'Не добавлять в схроны'
                  : (state.storages.find(s => s.id === si.targetStorageId)?.name || 'Автовыбор схрона');
                return `
                  <div class="shop-row ${si.checked ? 'is-bought' : ''}">
                    <div class="prod-left" style="flex:1;">
                      <button class="checkbox ${si.checked ? 'checked' : ''}" onclick="toggleShopCheck('${si.id}')">
                        ${si.checked ? SVG.check : ''}
                      </button>
                      <div style="min-width:0;flex:1;">
                        <div class="prod-name">${si.name}</div>
                        <div class="shop-meta-badge">${stName} · срок ~${si.defaultShelfDays} дн.</div>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <div class="prod-qty">${si.qty} ${si.unit}</div>
                      <button class="icon-btn" style="padding:4px" onclick="openShopItemModal('${si.id}')">${SVG.edit}</button>
                    </div>
                  </div>
                `;
              }).join('')}
            `;
          }).join('')}
        </div>
        <div class="storage-footer">
          <button class="icon-btn" onclick="openShopItemModal(null)">
            ${SVG.plusBox} <span style="font-size:14px;font-weight:600">Добавить в список</span>
          </button>
        </div>
      `;

      sideRail = `
        <div class="side-rail-wrap">
          <div class="side-rail storage-rail">
            <button class="rail-btn" onclick="openNewShopListModal()" title="Новый список покупок">${SVG.plusBox}</button>
            ${state.shopLists.map(sl => `
              <button class="rail-btn list-rail-btn ${sl.id === curList.id ? 'active' : ''}"
                      onclick="selectShopList('${sl.id}')" title="${sl.name}">
                ${sl.name}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    workspaceHTML = `
      <div class="workspace ${isLeft ? 'left-hand' : ''}">
        <div class="main-card">${cardContent}</div>
        ${sideRail}
      </div>
    `;
  } else {
    workspaceHTML = `
      <div class="workspace">
        <div class="main-card">
          <div class="placeholder-box">
            <div style="background:var(--pill-bg);padding:16px;border-radius:18px;margin-bottom:12px">
              ${SVG.recipes}
            </div>
            <div style="font-size:18px;font-weight:700;margin-bottom:6px">
              Раздел «Рецепты»
            </div>
            <div style="font-size:13.5px;color:var(--text-muted);max-width:240px">
              Спроектируем следующим шагом — и свяжем его с авторасчётом ингредиентов в Календаре и Покупках!
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    ${state.notifExpanded ? `<div class="notif-backdrop" onclick="toggleNotif()"></div>` : ''}

    <div class="top-bar ${isLeft ? 'left-hand' : ''}">
      <div class="notif-slot">
        <div class="notif-card ${state.notifExpanded ? 'is-open' : ''}" onclick="toggleNotif()">
          <div class="notif-left">
            <div style="flex-shrink:0;position:relative;margin-top:${state.notifExpanded ? '2px' : '0'};">
              ${SVG.bell}
              ${notifs.length > 1 && !state.notifExpanded ? `<span style="position:absolute;top:-4px;right:-6px;background:#EF4444;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:10px;">${notifs.length}</span>` : ''}
            </div>
            <div class="notif-list ${state.notifExpanded ? 'expanded' : ''}" onclick="${state.notifExpanded ? 'event.stopPropagation()' : ''}">
              ${visibleNotifs.map(n => `
                <div class="notif-item">
                  <span class="dot ${n.cls}"></span>
                  <span>${n.text}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div style="flex-shrink:0;padding:4px;transform:${state.notifExpanded ? 'rotate(180deg)' : 'none'}">${SVG.chevron}</div>
        </div>
      </div>
      <button class="settings-btn" onclick="openSettings()">${SVG.settings}</button>
    </div>

    ${workspaceHTML}

    <div class="search-wrap">
      <div class="search-box">
        ${SVG.search}
        <input class="search-input" type="text" placeholder="Найти по всем схронам, покупкам и дням..."
               value="${state.search}" oninput="updateSearch(this.value)" />
        ${state.search ? `<button class="close-btn" style="font-size:14px" onclick="updateSearch('')">✕</button>` : ''}
      </div>
    </div>

    <div class="bottom-nav">
      <button class="nav-btn ${state.tab === 'recipes' ? 'active' : ''}" onclick="switchTab('recipes')">${SVG.recipes}<span>Рецепты</span></button>
      <button class="nav-btn ${state.tab === 'calendar' ? 'active' : ''}" onclick="switchTab('calendar')">${SVG.calendar}<span>Календарь</span></button>
      <button class="nav-btn ${state.tab === 'shopping' ? 'active' : ''}" onclick="switchTab('shopping')">${SVG.shopping}<span>Покупки</span></button>
      <button class="nav-btn ${state.tab === 'storage' ? 'active' : ''}" onclick="switchTab('storage')">${SVG.fridge}<span>Схроны</span></button>
    </div>

    ${renderModal()}
  `;

  if (!q && state.tab === 'calendar') {
    if (keepRailScroll && document.getElementById('days-rail')) {
      document.getElementById('days-rail').scrollTop = prevScroll;
    } else {
      scrollActiveDayIntoView();
    }
  }
}

function renderModal() {
  if (!state.modal) return '';

  if (state.modal.type === 'settings') {
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">Настройки и Семья</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>

          ${state.familyNotice ? `<div class="auth-error" style="background:#ECFDF5;color:#059669;">${state.familyNotice}</div>` : ''}
          ${state.authError ? `<div class="auth-error">${state.authError}</div>` : ''}

          <div class="field" style="background:var(--pill-bg);padding:12px 14px;border-radius:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:13.5px;font-weight:700;">Базовое количество порций</span>
              <input type="number" min="1" max="20" class="input" style="width:74px;text-align:center;font-weight:700;"
                     value="${state.defaultServings}" onchange="updateDefaultServings(this.value)" />
            </div>
          </div>

          <div style="background:var(--pill-bg);padding:14px;border-radius:16px;margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span style="font-size:13.5px;font-weight:700;">Push-уведомления о сроках</span>
              <button class="seg-btn ${state.pushEnabled ? 'active' : ''}" style="padding:5px 12px;" onclick="togglePushNotifications()">
                ${state.pushEnabled ? 'Включены' : 'Включить'}
              </button>
            </div>
            <span class="label">Период отправки уведомлений:</span>
            <div class="row-2">
              <div>
                <span class="label">С</span>
                <input type="time" class="input" value="${state.notifStart}" onchange="updateNotifWindow('start', this.value)" />
              </div>
              <div>
                <span class="label">До</span>
                <input type="time" class="input" value="${state.notifEnd}" onchange="updateNotifWindow('end', this.value)" />
              </div>
            </div>
            ${state.pushEnabled ? `<button class="add-more-link" style="margin-top:6px;" onclick="testPushNow()">Проверить уведомление сейчас</button>` : ''}
          </div>

          <div class="invite-box">
            <div style="font-size:12px;color:var(--text-muted);">Код приглашения вашей текущей семьи:</div>
            <div class="invite-code">${state.inviteCode || '—'}</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">Отправьте этот код партнёру, чтобы вести общие схроны и покупки</div>
          </div>

          <div class="field" style="margin-top:12px;">
            <span class="label">Присоединиться к семье партнёра по коду:</span>
            <div style="display:flex;gap:8px;">
              <input id="join-code-input" class="input" type="text" placeholder="Код (например: A7X9K2)" style="text-transform:uppercase;font-weight:700;letter-spacing:1.5px;" />
              <button class="primary-btn" style="width:auto;padding:0 16px;" onclick="handleJoinFamily()">Войти</button>
            </div>
          </div>

          <div class="field" style="margin-top:10px;">
            <button class="secondary-btn" onclick="handleCreateNewFamily()">+ Создать новую отдельную семью</button>
          </div>

          <div class="field" style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="label" style="margin:0;">Цветовая схема (2 цвета)</span>
              <button class="add-more-link" style="padding:0;" onclick="resetColors()">Сбросить (бежевый/белый)</button>
            </div>
            <div class="row-2">
              <div style="display:flex;align-items:center;justify-content:space-between;background:var(--pill-bg);padding:8px 12px;border-radius:12px;">
                <span style="font-size:12.5px;">Фон</span>
                <input type="color" value="${state.bgColor}" onchange="updateColors('bg', this.value)" style="width:28px;height:28px;border:none;background:none;cursor:pointer;" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;background:var(--pill-bg);padding:8px 12px;border-radius:12px;">
                <span style="font-size:12.5px;">Карточки</span>
                <input type="color" value="${state.cardColor}" onchange="updateColors('card', this.value)" style="width:28px;height:28px;border:none;background:none;cursor:pointer;" />
              </div>
            </div>
          </div>

          <div class="field" style="margin-top:10px;">
            <span class="label">Режим управления одной рукой</span>
            <div class="seg-control">
              <button class="seg-btn ${state.handedness === 'left' ? 'active' : ''}" onclick="setHand('left')">Левша (слева)</button>
              <button class="seg-btn ${state.handedness === 'right' ? 'active' : ''}" onclick="setHand('right')">Правша (справа)</button>
            </div>
          </div>

          <div style="font-size:12px;color:var(--text-muted);margin-bottom:14px;text-align:center;">
            Аккаунт: <b>${state.user.email}</b>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            <button class="primary-btn" onclick="closeModal()">Готово</button>
            <button class="secondary-btn" style="color:#DC2626 !important;" onclick="logoutUser()">Выйти из аккаунта</button>
          </div>
        </div>
      </div>
    `;
  }

  // МОДАЛКА ДОБАВЛЕНИЯ / РЕДАКТИРОВАНИЯ ТОВАРА В СПИСКЕ ПОКУПОК
  if (state.modal.type === 'shopItem') {
    const si = state.modal.itemId ? state.shopItems.find(x => x.id === state.modal.itemId) : null;
    const defCat = si ? si.category : 'Овощи и фрукты';
    const defDays = si ? si.defaultShelfDays : 7;
    const defSkip = si ? si.skipStorage : false;
    const defTargetSt = si ? si.targetStorageId : (state.storages[state.storages.length - 1]?.id || '');

    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">${si ? 'Редактировать покупку' : 'Добавить в покупки'}</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>

          <div class="field">
            <button class="cam-btn" onclick="scanBarcodeOrLabel()">
              ${SVG.camera}
              <span>Считать упаковку / штрихкод камерой</span>
            </button>
            <input id="cam-file-input" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleCameraPhoto(this, 'product')" />
            <div id="cam-status" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;text-align:center;"></div>
          </div>

          <div class="field">
            <span class="label">Название товара</span>
            <input id="si-name" class="input" type="text" value="${si ? si.name : ''}" placeholder="Например: Молоко, Курица, Губки" oninput="autoFillShopMeta(this.value)" />
          </div>

          <div class="row-2 field">
            <div>
              <span class="label">Категория в магазине</span>
              <select id="si-cat" class="select">
                ${SHOP_CATEGORIES.map(c => `<option value="${c}" ${defCat === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div class="row-2">
              <div>
                <span class="label">Кол-во</span>
                <input id="si-qty" class="input" type="text" value="${si ? si.qty : '1'}" />
              </div>
              <div>
                <span class="label">Ед.</span>
                <select id="si-unit" class="select">
                  ${['шт','г','кг','мл','л'].map(u => `<option value="${u}" ${(si ? si.unit : 'шт') === u ? 'selected' : ''}>${u}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="row-2 field">
            <div>
              <span class="label">Ячейка схрона по умолч.</span>
              <select id="si-storage" class="select">
                ${state.storages.map(s => `<option value="${s.id}" ${defTargetSt === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <span class="label">Типовой срок (дней)</span>
              <input id="si-days" class="input" type="number" min="0" value="${defDays}" />
            </div>
          </div>

          <div class="field" style="display:flex;align-items:center;gap:8px;padding:4px 0;">
            <input id="si-skip" type="checkbox" ${defSkip ? 'checked' : ''} style="width:18px;height:18px;" />
            <label for="si-skip" style="font-size:13px;">Не добавлять в схроны после покупки (расходник)</label>
          </div>

          <div style="display:flex;gap:8px;margin-top:8px;">
            ${si ? `<button class="danger-btn" onclick="deleteShopItem('${si.id}')">Удалить</button>` : ''}
            <button class="primary-btn" onclick="saveShopItemForm('${si ? si.id : ''}')">Сохранить</button>
          </div>
        </div>
      </div>
    `;
  }

  // МОДАЛКА НОВОГО СПИСКА ПОКУПОК
  if (state.modal.type === 'newShopList') {
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">Новый список покупок</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="field">
            <span class="label">Название списка</span>
            <input id="sl-name" class="input" type="text" placeholder="Например: Дача, Праздник, Аптека" />
          </div>
          <button class="primary-btn" onclick="createShopList()">Создать список</button>
        </div>
      </div>
    `;
  }

  // МОДАЛКА РАСПРЕДЕЛЕНИЯ КУПЛЕННОГО ПО СХРОНАМ (с разделением по нескольким ячейкам и датами)
  if (state.modal.type === 'distribute') {
    const drafts = state.modal.drafts || [];
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">Распределить по схронам</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>

          <div class="field">
            <button class="cam-btn" onclick="document.getElementById('cam-expiry-input').click()">
              ${SVG.camera}
              <span>Сфотографировать сроки годности на этикетке</span>
            </button>
            <input id="cam-expiry-input" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleCameraPhoto(this, 'expiry')" />
            <div id="cam-exp-status" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;text-align:center;"></div>
          </div>

          ${drafts.map((dr, idx) => `
            <div class="split-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <b style="font-size:15px;">${dr.name} (${dr.totalQty} ${dr.unit})</b>
                <label style="font-size:11.5px;display:flex;align-items:center;gap:4px;">
                  <input type="checkbox" ${dr.skipStorage ? 'checked' : ''} onchange="toggleDraftSkip(${idx}, this.checked)" />
                  Не в схрон
                </label>
              </div>

              ${!dr.skipStorage ? `
                <div style="margin-bottom:8px;">
                  <div class="seg-control" style="margin-bottom:6px;">
                    <button class="seg-btn ${dr.dateMode === 'direct' ? 'active' : ''}" onclick="setDraftDateMode(${idx}, 'direct')">Годен до</button>
                    <button class="seg-btn ${dr.dateMode === 'calc' ? 'active' : ''}" onclick="setDraftDateMode(${idx}, 'calc')">Производство + дней</button>
                  </div>
                  ${dr.dateMode === 'direct' ? `
                    <input type="date" class="input" value="${dr.expiryDate}" onchange="updateDraftField(${idx}, 'expiryDate', this.value)" />
                  ` : `
                    <div class="row-2">
                      <input type="date" class="input" value="${dr.prodDate}" onchange="updateDraftCalc(${idx}, 'prodDate', this.value)" />
                      <input type="number" class="input" value="${dr.shelfDays}" placeholder="Дней" onchange="updateDraftCalc(${idx}, 'shelfDays', this.value)" />
                    </div>
                  `}
                </div>

                <span class="label">Распределение по ячейкам:</span>
                ${dr.splits.map((sp, sIdx) => `
                  <div class="split-row">
                    <select class="select" style="padding:8px;" onchange="updateSplitRow(${idx}, ${sIdx}, 'storageId', this.value)">
                      ${state.storages.map(s => `<option value="${s.id}" ${sp.storageId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
                    </select>
                    <input type="text" class="input" style="padding:8px;text-align:center;" value="${sp.qty}" onchange="updateSplitRow(${idx}, ${sIdx}, 'qty', this.value)" />
                    ${dr.splits.length > 1 ? `<button class="del-dish" onclick="removeSplitRow(${idx}, ${sIdx})">×</button>` : '<span></span>'}
                  </div>
                `).join('')}

                <button class="add-more-link" style="margin-top:6px;" onclick="addSplitRow(${idx})">+ разделить на ещё одну ячейку</button>
              ` : `<div style="font-size:12px;color:var(--text-muted);">Будет просто вычеркнуто из списка покупок</div>`}
            </div>
          `).join('')}

          <button class="primary-btn" onclick="confirmDistributeToStorages()">Подтвердить и убрать из покупок</button>
        </div>
      </div>
    `;
  }

  if (state.modal.type === 'meal') {
    const meal = getDayMeals(state.selectedDay).find(m => m.id === state.modal.mealId);
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">Приём пищи</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="row-3 field">
            <div>
              <span class="label">Название</span>
              <input id="m-title" class="input" type="text" value="${meal.title}" placeholder="Например: Перекус" />
            </div>
            <div>
              <span class="label">Время</span>
              <input id="m-time" class="input" type="time" value="${meal.time || '16:00'}" />
            </div>
          </div>
          <div class="field">
            <span class="label">Блюдо или напиток (можно несколько с новой строки)</span>
            <textarea id="m-dish" class="textarea" rows="3" placeholder="Например: Сырники со сметаной"></textarea>
          </div>
          <button class="primary-btn" onclick="saveMealForm('${meal.id}')">Сохранить в календарь</button>
        </div>
      </div>
    `;
  }

  if (state.modal.type === 'product') {
    const it = state.modal.itemId ? state.items.find(i => i.id === state.modal.itemId) : null;
    const remVal = it && it.remindDays !== undefined ? it.remindDays : 1;

    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">${it ? 'Редактировать продукт' : 'Новый продукт'}</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="field">
            <span class="label">Название продукта</span>
            <input id="p-name" class="input" type="text" value="${it ? it.name : ''}" placeholder="Например: Сыр Моцарелла" />
          </div>
          <div class="row-2 field">
            <div>
              <span class="label">Ячейка хранения</span>
              <select id="p-storage" class="select">
                ${state.storages.map(s => `<option value="${s.id}" ${(it ? it.storageId : state.selectedStorage) === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
            <div class="row-2">
              <div>
                <span class="label">Кол-во</span>
                <input id="p-qty" class="input" type="text" value="${it ? it.qty : '1'}" />
              </div>
              <div>
                <span class="label">Ед.</span>
                <select id="p-unit" class="select">
                  ${['шт','г','кг','мл','л'].map(u => `<option value="${u}" ${(it ? it.unit : 'шт') === u ? 'selected' : ''}>${u}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div style="background:var(--pill-bg);padding:14px;border-radius:16px;margin-bottom:14px;">
            <div class="seg-control">
              <button class="seg-btn ${state.expiryMode === 'direct' ? 'active' : ''}" onclick="setExpMode('direct')">Дата окончания</button>
              <button class="seg-btn ${state.expiryMode === 'calc' ? 'active' : ''}" onclick="setExpMode('calc')">Производство + срок</button>
            </div>
            ${state.expiryMode === 'direct' ? `
              <div>
                <span class="label">Годен до</span>
                <input id="p-exp" class="input" type="date" value="${it ? it.expiryDate : addDaysToDate(getTodayISO(), 3)}" />
              </div>
            ` : `
              <div class="row-2">
                <div>
                  <span class="label">Дата производства</span>
                  <input id="p-prod" class="input" type="date" value="${getTodayISO()}" />
                </div>
                <div>
                  <span class="label">Срок (дней)</span>
                  <input id="p-days" class="input" type="number" value="5" />
                </div>
              </div>
            `}
          </div>

          <div class="field">
            <span class="label">Уведомить за сколько дней до окончания:</span>
            <input id="p-remind" class="input" type="number" min="0" max="60" value="${remVal}" />
          </div>

          <div style="display:flex;gap:8px">
            ${it ? `<button class="danger-btn" onclick="deleteProduct('${it.id}')">Удалить</button>` : ''}
            <button class="primary-btn" onclick="saveProductForm('${it ? it.id : ''}')">Сохранить</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal.type === 'newStorage') {
    const icons = ['fridge', 'freezer', 'pantry', 'sweets', 'bar'];
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">Новая ячейка хранения</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="field">
            <span class="label">Название ячейки</span>
            <input id="st-name" class="input" type="text" placeholder="Например: Полка соусов" />
          </div>
          <div class="field">
            <span class="label">Значок хранилища</span>
            <div class="icon-picker">
              ${icons.map(ic => `
                <button class="icon-opt ${state.newStorageIcon === ic ? 'active' : ''}" onclick="pickStIcon('${ic}')">${SVG[ic]}</button>
              `).join('')}
            </div>
          </div>
          <button class="primary-btn" onclick="createStorage()">Создать ячейку</button>
        </div>
      </div>
    `;
  }
  return '';
}

// КАМЕРА И РАСПОЗНАВАНИЕ УПАКОВКИ / ШТРИХКОДА / ДАТ
window.scanBarcodeOrLabel = () => {
  const inp = document.getElementById('cam-file-input');
  if (inp) inp.click();
};

window.handleCameraPhoto = async (input, mode) => {
  const file = input.files && input.files[0];
  if (!file) return;

  const statusEl = document.getElementById(mode === 'product' ? 'cam-status' : 'cam-exp-status');
  if (statusEl) statusEl.textContent = 'Анализ снимка с камеры...';

  try {
    const bmp = await createImageBitmap(file);

    // 1. Попытка считать штрихкод нативного API (Android Chrome / современные браузеры)
    if (mode === 'product' && 'BarcodeDetector' in window) {
      const detector = new BarcodeDetector();
      const codes = await detector.detect(bmp);
      if (codes && codes.length > 0) {
        const barcode = codes[0].rawValue;
        if (statusEl) statusEl.textContent = `Штрихкод ${barcode} найден, ищем в базе...`;
        const resp = await fetch(`https://openfoodfacts.org{barcode}.json`);
        const json = await resp.json();
        if (json.status === 1 && json.product) {
          const pName = json.product.product_name_ru || json.product.product_name || '';
          if (pName) {
            const nameInp = document.getElementById('si-name');
            if (nameInp) { nameInp.value = pName; autoFillShopMeta(pName); }
            if (statusEl) statusEl.textContent = `Распознано: ${pName}`;
            return;
          }
        }
        if (statusEl) statusEl.textContent = `Штрихкод ${barcode} считан, введите название вручную`;
        return;
      }
    }

    // 2. Попытка распознать текст/дату с этикетки, если доступен TextDetector
    if ('TextDetector' in window) {
      const td = new TextDetector();
      const texts = await td.detect(bmp);
      const fullText = texts.map(t => t.rawValue).join(' ');
      if (mode === 'expiry') {
        const match = fullText.match(/(\d{2})[./-](\d{2})[./-](\d{2,4})/);
        if (match) {
          const day = match[1];
          const mon = match[2];
          const yr = match[3].length === 2 ? '20' + match[3] : match[3];
          const iso = `${yr}-${mon}-${day}`;
          if (state.modal?.drafts?.[0]) {
            state.modal.drafts[0].expiryDate = iso;
            render(true);
          }
          if (statusEl) statusEl.textContent = `Найдена дата: ${day}.${mon}.${yr}`;
          return;
        }
      }
    }

    if (statusEl) {
      statusEl.textContent = mode === 'product'
        ? 'Снимок сделан. Введите название товара ниже — категория и срок подставятся автоматически.'
        : 'Снимок этикетки сделан. Подтвердите дату окончания или срок хранения ниже.';
    }
  } catch (e) {
    if (statusEl) statusEl.textContent = 'Снимок получен. Проверьте поля ниже.';
  }
};

// ЛОГИКА ЭКРАНА ПОКУПОК
window.selectShopList = (id) => {
  state.selectedShopList = id;
  saveLocalPrefs();
  render();
};

window.openNewShopListModal = () => {
  state.modal = { type: 'newShopList' };
  render(true);
};

window.createShopList = async () => {
  const name = document.getElementById('sl-name').value.trim();
  if (!name) return;
  const id = 'sl-' + Date.now();
  const newList = { id, family_id: state.familyId, name, is_default: false, sort_order: 0 };
  state.shopLists.unshift(newList);
  state.selectedShopList = id;
  state.modal = null;
  render();
  await sb.from('shopping_lists').insert(newList);
};

window.openShopItemModal = (itemId) => {
  state.modal = { type: 'shopItem', itemId };
  render(true);
};

window.autoFillShopMeta = (name) => {
  const meta = guessProductMeta(name);
  const catEl = document.getElementById('si-cat');
  const daysEl = document.getElementById('si-days');
  const unitEl = document.getElementById('si-unit');
  const stEl = document.getElementById('si-storage');
  const skipEl = document.getElementById('si-skip');

  if (catEl) catEl.value = meta.category;
  if (daysEl) daysEl.value = meta.days;
  if (unitEl) unitEl.value = meta.unit;
  if (skipEl) skipEl.checked = meta.icon === 'none';
  if (stEl && meta.icon !== 'none') {
    const targetId = findDefaultStorageForIcon(meta.icon);
    if (targetId) stEl.value = targetId;
  }
};

window.saveShopItemForm = async (id) => {
  const name = document.getElementById('si-name').value.trim();
  if (!name) return;
  const category = document.getElementById('si-cat').value;
  const qty = document.getElementById('si-qty').value.trim() || '1';
  const unit = document.getElementById('si-unit').value;
  const targetStorageId = document.getElementById('si-storage').value;
  const defaultShelfDays = Math.max(0, Number(document.getElementById('si-days').value || 0));
  const skipStorage = document.getElementById('si-skip').checked;

  state.modal = null;

  if (id) {
    const it = state.shopItems.find(x => x.id === id);
    if (it) Object.assign(it, { name, category, qty, unit, targetStorageId, defaultShelfDays, skipStorage });
    render();
    await sb.from('shopping_items').update({
      name, category, qty, unit, target_storage_id: targetStorageId,
      default_shelf_days: defaultShelfDays, skip_storage: skipStorage
    }).eq('id', id);
  } else {
    const newId = 'si-' + Date.now();
    const curListId = state.selectedShopList || state.shopLists[0]?.id;
    state.shopItems.push({
      id: newId, listId: curListId, name, category, qty, unit,
      targetStorageId, defaultShelfDays, skipStorage, checked: false
    });
    render();
    await sb.from('shopping_items').insert({
      id: newId, family_id: state.familyId, list_id: curListId,
      name, category, qty, unit, target_storage_id: targetStorageId,
      default_shelf_days: defaultShelfDays, skip_storage: skipStorage, checked: false
    });
  }
};

window.deleteShopItem = async (id) => {
  state.shopItems = state.shopItems.filter(x => x.id !== id);
  state.modal = null;
  render();
  await sb.from('shopping_items').delete().eq('id', id);
};

window.toggleShopCheck = async (id) => {
  const it = state.shopItems.find(x => x.id === id);
  if (!it) return;
  it.checked = !it.checked;
  render(true);
  await sb.from('shopping_items').update({ checked: it.checked }).eq('id', id);
};

// РАСПРЕДЕЛЕНИЕ КУПЛЕННОГО ПО СХРОНАМ (С РАЗДЕЛЕНИЕМ НА НЕСКОЛЬКО ЯЧЕЕК)
window.openDistributeModal = () => {
  const curListId = state.selectedShopList || state.shopLists[0]?.id;
  const bought = state.shopItems.filter(si => si.listId === curListId && si.checked);
  if (!bought.length) return;

  const today = getTodayISO();
  const fallbackSt = state.storages[state.storages.length - 1]?.id || '';

  const drafts = bought.map(si => {
    const stId = si.targetStorageId || fallbackSt;
    const shelfDays = si.defaultShelfDays || 7;
    return {
      shopItemId: si.id,
      name: si.name,
      totalQty: si.qty,
      unit: si.unit,
      skipStorage: si.skipStorage,
      dateMode: 'direct',
      expiryDate: shelfDays > 0 ? addDaysToDate(today, shelfDays) : '',
      prodDate: today,
      shelfDays,
      splits: [{ storageId: stId, qty: si.qty }]
    };
  });

  state.modal = { type: 'distribute', drafts };
  render(true);
};

window.toggleDraftSkip = (idx, val) => {
  state.modal.drafts[idx].skipStorage = val;
  render(true);
};

window.setDraftDateMode = (idx, mode) => {
  state.modal.drafts[idx].dateMode = mode;
  render(true);
};

window.updateDraftField = (idx, field, val) => {
  state.modal.drafts[idx][field] = val;
};

window.updateDraftCalc = (idx, field, val) => {
  const dr = state.modal.drafts[idx];
  dr[field] = val;
  if (dr.prodDate) {
    dr.expiryDate = addDaysToDate(dr.prodDate, Number(dr.shelfDays || 0));
  }
};

window.addSplitRow = (idx) => {
  const dr = state.modal.drafts[idx];
  const altSt = state.storages.find(s => s.id !== dr.splits[0]?.storageId)?.id || state.storages[0]?.id || '';
  dr.splits.push({ storageId: altSt, qty: '1' });
  render(true);
};

window.removeSplitRow = (idx, sIdx) => {
  state.modal.drafts[idx].splits.splice(sIdx, 1);
  render(true);
};

window.updateSplitRow = (idx, sIdx, field, val) => {
  state.modal.drafts[idx].splits[sIdx][field] = val;
};

window.confirmDistributeToStorages = async () => {
  const drafts = state.modal.drafts || [];
  const newItemsToInsert = [];
  const shopIdsToDelete = [];

  drafts.forEach((dr, i) => {
    shopIdsToDelete.push(dr.shopItemId);
    if (!dr.skipStorage) {
      const exp = dr.dateMode === 'direct'
        ? dr.expiryDate
        : (dr.prodDate ? addDaysToDate(dr.prodDate, Number(dr.shelfDays || 0)) : '');

      dr.splits.forEach((sp, sIdx) => {
        const cleanQty = String(sp.qty || '').trim();
        if (!cleanQty || cleanQty === '0') return;
        const newId = `p-${Date.now()}-${i}-${sIdx}`;
        const itemObj = {
          id: newId,
          storageId: sp.storageId,
          name: dr.name,
          qty: cleanQty,
          unit: dr.unit,
          expiryDate: exp,
          remindDays: 1
        };
        state.items.unshift(itemObj);
        newItemsToInsert.push({
          id: newId,
          family_id: state.familyId,
          storage_id: sp.storageId,
          name: dr.name,
          qty: cleanQty,
          unit: dr.unit,
          expiry_date: exp,
          remind_days: 1
        });
      });
    }
  });

  state.shopItems = state.shopItems.filter(si => !shopIdsToDelete.includes(si.id));
  state.modal = null;
  render();

  if (newItemsToInsert.length > 0) {
    await sb.from('items').insert(new
ItemsToInsert);
}
if (shopIdsToDelete.length > 0) {
await sb.from('shopping_items').delete().in('id', shopIdsToDelete);
}
};
// АВТОРИЗАЦИЯ И СЕМЬЯ
window.loginWithGoogle = async () => {
state.authError = '';
const redirectUrl = window.location.origin + window.location.pathname;
const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectUrl } });
if (error) { state.authError = error.message; render(); }
};
window.toggleAuthMode = () => {
state.authMode = state.authMode === 'login' ? 'signup' : 'login';
state.authError = '';
render();
};
window.submitEmailAuth = async () => {
const email = document.getElementById('auth-email').value.trim();
const password = document.getElementById('auth-pass').value;
if (!email || password.length < 6) {
state.authError = 'Введите корректный Email и пароль от 6 символов';
render();
return;
}
state.authError = '';
state.authLoading = true;
render();
const res = state.authMode === 'login'
? await sb.auth.signInWithPassword({ email, password })
: await sb.auth.signUp({ email, password });
if (res.error) {
state.authLoading = false;
state.authError = res.error.message;
render();
} else if (res.data?.user && !res.data?.session) {
state.authLoading = false;
state.authError = 'Проверьте почту для подтверждения регистрации';
render();
}
};
window.handleJoinFamily = async () => {
const code = document.getElementById('join-code-input').value;
try {
state.authError = '';
state.familyNotice = '';
await switchFamilyByCode(code);
state.familyNotice = 'Вы успешно подключились к общей семье!';
render(true);
} catch (e) {
state.authError = e.message || 'Неверный код';
render(true);
}
};
window.handleCreateNewFamily = async () => {
if (!confirm('Создать новое чистое семейное пространство с новым кодом приглашения?')) return;
try {
state.authError = '';
state.familyNotice = '';
await createNewFamilyGroup();
state.familyNotice = 'Создана новая семья! Новый код приглашения готов.';
render(true);
} catch (e) {
state.authError = e.message || 'Ошибка создания семьи';
render(true);
}
};
window.logoutUser = async () => {
state.modal = null;
await sb.auth.signOut();
};
window.updateDefaultServings = (val) => {
state.defaultServings = Math.max(1, Number(val || 2));
saveLocalPrefs();
};
window.togglePushNotifications = async () => {
if (!('Notification' in window)) {
alert('Ваш браузер не поддерживает Push-уведомления. На iPhone сначала добавьте сайт на экран «Домой».');
return;
}
if (!state.pushEnabled) {
const perm = await Notification.requestPermission();
if (perm === 'granted') {
state.pushEnabled = true;
saveLocalPrefs();
checkAndSendScheduledPush(false);
} else {
alert('Разрешение на уведомления отклонено в настройках браузера.');
}
} else {
state.pushEnabled = false;
saveLocalPrefs();
}
render(true);
};
window.updateNotifWindow = (which, val) => {
if (which === 'start') state.notifStart = val;
if (which === 'end') state.notifEnd = val;
state.lastPushDate = '';
saveLocalPrefs();
checkAndSendScheduledPush(false);
};
window.testPushNow = () => { checkAndSendScheduledPush(true); };
window.switchTab = (t) => { state.tab = t; state.search = ''; saveLocalPrefs(); render(); };
window.selectDay = (iso) => {
state.selectedDay = iso;
const idx = state.days.findIndex(d => d.id === iso);
if (idx <= 3 || idx >= state.days.length - 4) {
state.days = buildDaysList(iso);
render(false);
} else {
render(true);
}
};
window.jumpToDate = (iso) => {
if (!iso) return;
state.selectedDay = iso;
state.days = buildDaysList(iso);
render(false);
};
window.selectStorage = (s) => { state.search = ''; state.selectedStorage = s; saveLocalPrefs(); render(); };
window.toggleNotif = () => { state.notifExpanded = !state.notifExpanded; render(true); };
window.openSettings = () => { state.authError = ''; state.familyNotice = ''; state.modal = { type: 'settings' }; render(true); };
window.setHand = (h) => { state.handedness = h; saveLocalPrefs(); render(true); };
window.updateColors = (which, hex) => {
if (which === 'bg') state.bgColor = hex;
if (which === 'card') state.cardColor = hex;
saveLocalPrefs();
render(true);
};
window.resetColors = () => {
state.bgColor = '#F4F2ED';
state.cardColor = '#FFFFFF';
saveLocalPrefs();
render(true);
};
window.closeModal = () => { state.modal = null; render(true); };
window.openMealModal = (mealId) => { state.modal = { type: 'meal', mealId }; render(true); };
window.openProductModal = (itemId) => { state.expiryMode = 'direct'; state.modal = { type: 'product', itemId }; render(true); };
window.setExpMode = (m) => { state.expiryMode = m; render(true); };
window.openNewStorageModal = () => { state.newStorageIcon = 'fridge'; state.modal = { type: 'newStorage' }; render(true); };
window.pickStIcon = (ic) => { state.newStorageIcon = ic; render(true); };
window.updateSearch = (val) => {
state.search = val;
render(true);
const inp = document.querySelector('.search-input');
if (inp) { inp.focus(); inp.setSelectionRange(val.length, val.length); }
};
async function syncDayMealsToCloud(dayIso, mealsArr) {
state.meals[dayIso] = mealsArr;
render(true);
const rowId = ${state.familyId}_${dayIso};
const { error } = await sb.from('day_meals').upsert({
id: rowId, family_id: state.familyId, day_iso: dayIso, meals_json: mealsArr
});
if (error) alert('Ошибка сохранения расписания: ' + error.message);
}
window.saveMealForm = async (mealId) => {
const title = document.getElementById('m-title').value.trim();
const time = document.getElementById('m-time').value;
const dishRaw = document.getElementById('m-dish').value;
const meals = JSON.parse(JSON.stringify(getDayMeals(state.selectedDay)));
const m = meals.find(x => x.id === mealId);
if (m) {
m.title = title || m.title || 'Перекус';
m.time = time || m.time || '16:00';
m.custom = false;
const lines = dishRaw.split('\n').map(s => s.trim()).filter(Boolean);
m.items.push(...lines);
}
state.modal = null;
await syncDayMealsToCloud(state.selectedDay, meals);
};
window.removeDish = async (mealId, idx) => {
const meals = JSON.parse(JSON.stringify(getDayMeals(state.selectedDay)));
const m = meals.find(x => x.id === mealId);
if (m) m.items.splice(idx, 1);
await syncDayMealsToCloud(state.selectedDay, meals);
};
window.toggleSelect = (id) => {
if (state.selectedIds.has(id)) state.selectedIds.delete(id);
else state.selectedIds.add(id);
render();
};
window.deleteSelected = async () => {
const ids = Array.from(state.selectedIds);
state.items = state.items.filter(x => !state.selectedIds.has(x.id));
state.selectedIds.clear();
render();
const { error } = await sb.from('items').delete().in('id', ids);
if (error) alert('Ошибка удаления: ' + error.message);
};
window.saveProductForm = async (id) => {
const name = document.getElementById('p-name').value.trim();
if (!name) return;
const storageId = document.getElementById('p-storage').value;
const qty = document.getElementById('p-qty').value.trim() || '1';
const unit = document.getElementById('p-unit').value;
const remindDays = Math.max(0, Number(document.getElementById('p-remind').value ?? 1));
let expiryDate = '';
if (state.expiryMode === 'direct') {
expiryDate = document.getElementById('p-exp').value;
} else {
const prod = document.getElementById('p-prod').value;
const days = Number(document.getElementById('p-days').value || 0);
if (prod) expiryDate = addDaysToDate(prod, days);
}
state.modal = null;
if (id) {
const it = state.items.find(x => x.id === id);
if (it) Object.assign(it, { name, storageId, qty, unit, expiryDate, remindDays });
render();
const { error } = await sb.from('items').update({
name, storage_id: storageId, qty, unit, expiry_date: expiryDate, remind_days: remindDays
}).eq('id', id);
if (error) alert('Ошибка обновления продукта: ' + error.message);
} else {
const newId = 'p-' + Date.now();
state.items.unshift({ id: newId, name, storageId, qty, unit, expiryDate, remindDays });
render();
const { error } = await sb.from('items').insert({
id: newId, family_id: state.familyId, storage_id: storageId,
name, qty, unit, expiry_date: expiryDate, remind_days: remindDays
});
if (error) alert('Ошибка добавления продукта: ' + error.message);
}
};
window.deleteProduct = async (id) => {
state.items = state.items.filter(x => x.id !== id);
state.modal = null;
render();
const { error } = await sb.from('items').delete().eq('id', id);
if (error) alert('Ошибка удаления: ' + error.message);
};
window.createStorage = async () => {
const name = document.getElementById('st-name').value.trim();
if (!name) return;
const id = 'st-' + Date.now();
const newSt = { id, name, icon: state.newStorageIcon };
state.storages.unshift(newSt);
state.selectedStorage = id;
state.modal = null;
render();
const { error } = await sb.from('storages').insert({
id, family_id: state.familyId, name, icon: state.newStorageIcon, sort_order: 0
});
if (error) alert('Ошибка создания ячейки: ' + error.message);
};
initAuthAndData();
