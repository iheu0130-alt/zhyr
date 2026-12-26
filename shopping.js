function findDefaultStorageForIcon(icon) {
  if (icon === 'none') return '';
  const exact = state.storages.find(s => s.icon === icon);
  return exact ? exact.id : (state.storages[state.storages.length - 1]?.id || '');
}

function renderShoppingWorkspace() {
  const curList = state.shopLists.find(l => l.id === state.selectedShopList) || state.shopLists[0] || { id: '', name: 'Базовый список' };
  const listItems = state.shopItems.filter(si => si.listId === curList.id);
  const checkedItems = listItems.filter(si => si.checked);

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

  const cardContent = `
    <div class="storage-header">
      <div style="display:flex;align-items:center;gap:6px;min-width:0;">
        <div class="storage-title">${curList.name}</div>
        ${curList.id ? `<button class="icon-btn" style="padding:4px" onclick="openShopListModal('${curList.id}')" title="Настроить вид списка">${SVG.edit}</button>` : ''}
      </div>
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

  const sideRail = `
    <div class="side-rail-wrap">
      <div class="side-rail storage-rail">
        <button class="rail-btn" onclick="openShopListModal(null)" title="Новый список покупок">${SVG.plusBox}</button>
        ${state.shopLists.map(sl => {
          const isText = sl.display_mode === 'text';
          const iconSvg = SVG[sl.icon || 'bag'] || SVG.bag;
          return `
            <button class="rail-btn ${isText ? 'list-rail-btn' : ''} ${sl.id === curList.id ? 'active' : ''}"
                    onclick="selectShopList('${sl.id}')" title="${sl.name}">
              ${isText ? '<span>' + sl.name + '</span>' : iconSvg}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  return { cardContent, sideRail };
}

function renderShoppingModals() {
  if (!state.modal) return '';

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
            <label for="si-skip" style="font-size:13px;">Не добавлять в схроны после покупки</label>
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            ${si ? `<button class="danger-btn" onclick="deleteShopItem('${si.id}')">Удалить</button>` : ''}
            <button class="primary-btn" onclick="saveShopItemForm('${si ? si.id : ''}')">Сохранить</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal.type === 'shopList') {
    const sl = state.modal.listId ? state.shopLists.find(x => x.id === state.modal.listId) : null;
    const listIcons = ['bag', 'cart', 'home', 'gift', 'med', 'star'];
    return `
      <div class="modal-backdrop" onclick="closeModal(event)">
        <div class="modal-sheet" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div class="modal-title">${sl ? 'Настройки списка' : 'Новый список покупок'}</div>
            <button class="close-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="field">
            <span class="label">Название списка</span>
            <input id="sl-name" class="input" type="text" value="${sl ? sl.name : ''}" placeholder="Например: Дача, Праздник, Аптека" />
          </div>
          <div class="field">
            <span class="label">Отображение на боковой панели</span>
            <div class="seg-control">
              <button class="seg-btn ${state.newListDisplay === 'icon' ? 'active' : ''}" onclick="setListDisplayMode('icon')">Пиктограмма</button>
              <button class="seg-btn ${state.newListDisplay === 'text' ? 'active' : ''}" onclick="setListDisplayMode('text')">Подпись списка</button>
            </div>
          </div>
          ${state.newListDisplay === 'icon' ? `
            <div class="field">
              <span class="label">Выберите пиктограмму</span>
              <div class="icon-picker" style="grid-template-columns:repeat(6,1fr);">
                ${listIcons.map(ic => `
                  <button class="icon-opt ${state.newListIcon === ic ? 'active' : ''}" onclick="pickListIcon('${ic}')">${SVG[ic]}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div style="display:flex;gap:8px;margin-top:8px;">
            ${sl && !sl.is_default ? `<button class="danger-btn" onclick="deleteShopList('${sl.id}')">Удалить</button>` : ''}
            <button class="primary-btn" onclick="saveShopListForm('${sl ? sl.id : ''}')">Сохранить</button>
          </div>
        </div>
      </div>
    `;
  }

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
  return '';
}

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
    if (mode === 'product' && 'BarcodeDetector' in window) {
      const detector = new BarcodeDetector();
      const codes = await detector.detect(bmp);
      if (codes && codes.length > 0) {
        const barcode = codes[0].rawValue;
        if (statusEl) statusEl.textContent = `Штрихкод ${barcode} найден, ищем в базе...`;
        const apiUrl = 'https://' + 'world.openfoodfacts.org' + '/api/v0/product/' + barcode + '.json';
        const resp = await fetch(apiUrl);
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
    if (statusEl) {
      statusEl.textContent = mode === 'product'
        ? 'Снимок сделан. Введите название товара — категория и срок подставятся автоматически.'
        : 'Снимок этикетки сделан. Подтвердите дату окончания или срок хранения ниже.';
    }
  } catch (e) {
    if (statusEl) statusEl.textContent = 'Снимок получен. Проверьте поля ниже.';
  }
};

window.selectShopList = (id) => { state.selectedShopList = id; saveLocalPrefs(); render(); };

window.openShopListModal = (listId) => {
  const sl = listId ? state.shopLists.find(x => x.id === listId) : null;
  state.newListIcon = sl?.icon || 'bag';
  state.newListDisplay = sl?.display_mode || 'icon';
  state.modal = { type: 'shopList', listId };
  render(true);
};

window.setListDisplayMode = (mode) => { state.newListDisplay = mode; render(true); };
window.pickListIcon = (ic) => { state.newListIcon = ic; render(true); };

window.saveShopListForm = async (id) => {
  const name = document.getElementById('sl-name').value.trim();
  if (!name) return;
  const icon = state.newListIcon || 'bag';
  const display_mode = state.newListDisplay || 'icon';
  state.modal = null;

  if (id) {
    const sl = state.shopLists.find(x => x.id === id);
    if (sl) Object.assign(sl, { name, icon, display_mode });
    render();
    const { error } = await sb.from('shopping_lists').update({ name, icon, display_mode }).eq('id', id);
    if (error) alert('Ошибка обновления списка: ' + error.message);
  } else {
    const newId = 'sl-' + Date.now();
    const newList = { id: newId, family_id: state.familyId, name, icon, display_mode, is_default: false, sort_order: 0 };
    state.shopLists.unshift(newList);
    state.selectedShopList = newId;
    render();
    const { error } = await sb.from('shopping_lists').insert(newList);
    if (error) alert('Ошибка создания списка: ' + error.message);
  }
};

window.deleteShopList = async (id) => {
  state.shopLists = state.shopLists.filter(x => x.id !== id);
  state.shopItems = state.shopItems.filter(x => x.listId !== id);
  state.selectedShopList = state.shopLists[state.shopLists.length - 1]?.id || '';
  state.modal = null;
  render();
  await sb.from('shopping_lists').delete().eq('id', id);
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
    const { error } = await sb.from('shopping_items').update({
      name, category, qty, unit, target_storage_id: targetStorageId,
      default_shelf_days: defaultShelfDays, skip_storage: skipStorage
    }).eq('id', id);
    if (error) alert('Ошибка обновления товара: ' + error.message);
  } else {
    const newId = 'si-' + Date.now();
    const curListId = state.selectedShopList || state.shopLists[0]?.id;
    state.shopItems.push({
      id: newId, listId: curListId, name, category, qty, unit,
      targetStorageId, defaultShelfDays, skipStorage, checked: false
    });
    render();
    const { error } = await sb.from('shopping_items').insert({
      id: newId, family_id: state.familyId, list_id: curListId,
      name, category, qty, unit, target_storage_id: targetStorageId,
      default_shelf_days: defaultShelfDays, skip_storage: skipStorage, checked: false
    });
    if (error) alert('Ошибка добавления товара: ' + error.message);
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

window.toggleDraftSkip = (idx, val) => { state.modal.drafts[idx].skipStorage = val; render(true); };
window.setDraftDateMode = (idx, mode) => { state.modal.drafts[idx].dateMode = mode; render(true); };
window.updateDraftField = (idx, field, val) => { state.modal.drafts[idx][field] = val; };

window.updateDraftCalc = (idx, field, val) => {
  const dr = state.modal.drafts[idx];
  dr[field] = val;
  if (dr.prodDate) dr.expiryDate = addDaysToDate(dr.prodDate, Number(dr.shelfDays || 0));
};

window.addSplitRow = (idx) => {
  const dr = state.modal.drafts[idx];
  const altSt = state.storages.find(s => s.id !== dr.splits[0]?.storageId)?.id || state.storages[0]?.id || '';
  dr.splits.push({ storageId: altSt, qty: '1' });
  render(true);
};

window.removeSplitRow = (idx, sIdx) => { state.modal.drafts[idx].splits.splice(sIdx, 1); render(true); };
window.updateSplitRow = (idx, sIdx, field, val) => { state.modal.drafts[idx].splits[sIdx][field] = val; };

window.confirmDistributeToStorages = async () => {
  const drafts = state.modal.drafts || [];
  const rowsToInsert = [];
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
        state.items.unshift({
          id: newId,
          storageId: sp.storageId,
          name: dr.name,
          qty: cleanQty,
          unit: dr.unit,
          expiryDate: exp,
          remindDays: 1
        });
        rowsToInsert.push({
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

  if (rowsToInsert.length > 0) {
    await sb.from('items').insert(rowsToInsert);
  }
  if (shopIdsToDelete.length > 0) {
    await sb.from('shopping_items').delete().in('id', shopIdsToDelete);
  }
};
