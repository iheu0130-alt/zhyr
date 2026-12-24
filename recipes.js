// База популярных рецептов (на 2 порции) для мгновенного распознавания, если блюда ещё нет во вкладке «Рецепты»
const BUILTIN_RECIPES = [
  {
    keys: ['лазанья', 'лазанью'],
    name: 'Лазанья болоньезе',
    servings: 2,
    ingredients: [
      { name: 'Фарш мясной', qty: 300, unit: 'г' },
      { name: 'Листы для лазаньи', qty: 150, unit: 'г' },
      { name: 'Сыр Моцарелла', qty: 150, unit: 'г' },
      { name: 'Помидоры в собственном соку', qty: 250, unit: 'г' },
      { name: 'Молоко', qty: 250, unit: 'мл' },
      { name: 'Масло сливочное', qty: 30, unit: 'г' },
      { name: 'Лук репчатый', qty: 1, unit: 'шт' }
    ]
  },
  {
    keys: ['тирамису'],
    name: 'Тирамису классический',
    servings: 4,
    ingredients: [
      { name: 'Сыр Маскарпоне', qty: 250, unit: 'г' },
      { name: 'Печенье Савоярди', qty: 200, unit: 'г' },
      { name: 'Яйца', qty: 3, unit: 'шт' },
      { name: 'Сахар', qty: 75, unit: 'г' },
      { name: 'Кофе молотый', qty: 30, unit: 'г' },
      { name: 'Какао порошок', qty: 20, unit: 'г' }
    ]
  },
  {
    keys: ['карбонара', 'карбонару', 'паста карбонара'],
    name: 'Паста Карбонара',
    servings: 2,
    ingredients: [
      { name: 'Спагетти', qty: 200, unit: 'г' },
      { name: 'Бекон', qty: 120, unit: 'г' },
      { name: 'Яйца', qty: 2, unit: 'шт' },
      { name: 'Сыр Пармезан', qty: 60, unit: 'г' },
      { name: 'Чеснок', qty: 1, unit: 'шт' }
    ]
  },
  {
    keys: ['сырники', 'сырников'],
    name: 'Сырники со сметаной',
    servings: 2,
    ingredients: [
      { name: 'Творог', qty: 350, unit: 'г' },
      { name: 'Яйцо', qty: 1, unit: 'шт' },
      { name: 'Мука', qty: 50, unit: 'г' },
      { name: 'Сахар', qty: 30, unit: 'г' },
      { name: 'Сметана', qty: 100, unit: 'г' }
    ]
  },
  {
    keys: ['блины', 'блинчики'],
    name: 'Блины на молоке',
    servings: 3,
    ingredients: [
      { name: 'Молоко', qty: 500, unit: 'мл' },
      { name: 'Яйца', qty: 2, unit: 'шт' },
      { name: 'Мука', qty: 200, unit: 'г' },
      { name: 'Сахар', qty: 30, unit: 'г' },
      { name: 'Масло растительное', qty: 30, unit: 'мл' }
    ]
  },
  {
    keys: ['борщ', 'борща'],
    name: 'Борщ домашний',
    servings: 4,
    ingredients: [
      { name: 'Говядина', qty: 400, unit: 'г' },
      { name: 'Свекла', qty: 200, unit: 'г' },
      { name: 'Капуста', qty: 300, unit: 'г' },
      { name: 'Картофель', qty: 300, unit: 'г' },
      { name: 'Морковь', qty: 100, unit: 'г' },
      { name: 'Лук', qty: 1, unit: 'шт' },
      { name: 'Сметана', qty: 100, unit: 'г' }
    ]
  },
  {
    keys: ['плов', 'плова'],
    name: 'Плов с курицей',
    servings: 3,
    ingredients: [
      { name: 'Курица филе', qty: 450, unit: 'г' },
      { name: 'Рис', qty: 300, unit: 'г' },
      { name: 'Морковь', qty: 200, unit: 'г' },
      { name: 'Лук', qty: 2, unit: 'шт' },
      { name: 'Чеснок', qty: 1, unit: 'шт' }
    ]
  },
  {
    keys: ['омлет', 'яичница'],
    name: 'Омлет с молоком',
    servings: 2,
    ingredients: [
      { name: 'Яйца', qty: 4, unit: 'шт' },
      { name: 'Молоко', qty: 100, unit: 'мл' },
      { name: 'Масло сливочное', qty: 15, unit: 'г' }
    ]
  },
  {
    keys: ['цезарь', 'салат цезарь'],
    name: 'Салат Цезарь с курицей',
    servings: 2,
    ingredients: [
      { name: 'Курица филе', qty: 250, unit: 'г' },
      { name: 'Салат листовой', qty: 150, unit: 'г' },
      { name: 'Помидоры черри', qty: 150, unit: 'г' },
      { name: 'Сыр Пармезан', qty: 50, unit: 'г' },
      { name: 'Хлеб', qty: 100, unit: 'г' }
    ]
  },
  {
    keys: ['оливье'],
    name: 'Салат Оливье',
    servings: 4,
    ingredients: [
      { name: 'Картофель', qty: 300, unit: 'г' },
      { name: 'Морковь', qty: 150, unit: 'г' },
      { name: 'Яйца', qty: 4, unit: 'шт' },
      { name: 'Колбаса варёная', qty: 250, unit: 'г' },
      { name: 'Огурцы маринованные', qty: 150, unit: 'г' },
      { name: 'Горошек консервированный', qty: 200, unit: 'г' },
      { name: 'Майонез', qty: 100, unit: 'г' }
    ]
  },
  {
    keys: ['шарлотка', 'шарлотку'],
    name: 'Яблочная шарлотка',
    servings: 4,
    ingredients: [
      { name: 'Яблоки', qty: 400, unit: 'г' },
      { name: 'Яйца', qty: 3, unit: 'шт' },
      { name: 'Сахар', qty: 150, unit: 'г' },
      { name: 'Мука', qty: 150, unit: 'г' }
    ]
  }
];

const RU_TO_EN_DISHES = {
  'тирамису': 'Tiramisu',
  'чизкейк': 'Cheesecake',
  'брауни': 'Brownie',
  'панкейки': 'Pancakes',
  'вафли': 'Waffles',
  'бургер': 'Burger',
  'тако': 'Taco',
  'буррито': 'Burrito',
  'гуляш': 'Goulash',
  'шакшука': 'Shakshuka',
  'хумус': 'Hummus',
  'фалафель': 'Falafel',
  'рамен': 'Ramen',
  'том ям': 'Tom Yum',
  'болоньезе': 'Bolognese',
  'ризотто': 'Risotto',
  'рагу': 'Stew',
  'стейк': 'Steak',
  'лосось': 'Salmon',
  'креветки': 'Prawns'
};

const EN_TO_RU_ING = {
  'milk': 'Молоко', 'sugar': 'Сахар', 'flour': 'Мука', 'butter': 'Масло сливочное',
  'egg': 'Яйцо', 'eggs': 'Яйца', 'salt': 'Соль', 'pepper': 'Перец',
  'chicken': 'Курица', 'beef': 'Говядина', 'pork': 'Свинина', 'salmon': 'Лосось',
  'garlic': 'Чеснок', 'onion': 'Лук', 'tomato': 'Помидор', 'tomatoes': 'Помидоры',
  'potato': 'Картофель', 'potatoes': 'Картофель', 'carrot': 'Морковь', 'carrots': 'Морковь',
  'cheese': 'Сыр', 'parmesan': 'Сыр Пармезан', 'mozzarella': 'Сыр Моцарелла',
  'mascarpone': 'Сыр Маскарпоне', 'cream': 'Сливки', 'heavy cream': 'Сливки',
  'coffee': 'Кофе', 'cocoa': 'Какао', 'chocolate': 'Шоколад', 'rice': 'Рис',
  'pasta': 'Макароны', 'spaghetti': 'Спагетти', 'olive oil': 'Оливковое масло'
};

function translateIngToRu(enName) {
  const low = enName.toLowerCase().trim();
  return EN_TO_RU_ING[low] || enName;
}

function normalizeQtyUnit(qty, unit) {
  const num = parseFloat(String(qty).replace(',', '.')) || 0;
  const u = (unit || '').toLowerCase().trim();
  if (u === 'кг') return { val: num * 1000, baseUnit: 'г' };
  if (u === 'л') return { val: num * 1000, baseUnit: 'мл' };
  return { val: num, baseUnit: u || 'шт' };
}

function formatSmartQty(val, baseUnit) {
  if (baseUnit === 'г' && val >= 1000 && val % 100 === 0) {
    return { qty: String(val / 1000), unit: 'кг' };
  }
  if (baseUnit === 'мл' && val >= 1000 && val % 100 === 0) {
    return { qty: String(val / 1000), unit: 'л' };
  }
  return { qty: String(Math.ceil(val * 10) / 10), unit: baseUnit };
}

async function resolveRecipeForDish(dishName) {
  const q = dishName.trim().toLowerCase();

  // 1. Первично ищем в личных рецептах семьи (вкладка «Рецепты»)
  const userRec = (state.recipes || []).find(r => r.name.toLowerCase().includes(q) || q.includes(r.name.toLowerCase()));
  if (userRec && userRec.ingredients && userRec.ingredients.length > 0) {
    return { source: 'ваших рецептов', name: userRec.name, servings: Number(userRec.servings || 2), ingredients: userRec.ingredients };
  }

  // 2. Ищем во встроенной базе блюд
  const builtIn = BUILTIN_RECIPES.find(r => r.keys.some(k => q.includes(k)));
  if (builtIn) {
    return { source: 'базы рецептов', name: builtIn.name, servings: builtIn.servings, ingredients: builtIn.ingredients };
  }

  // 3. Ищем в интернете (переводим ключевое слово на английский при необходимости)
  let searchTerm = dishName.trim();
  for (const [ruKey, enVal] of Object.entries(RU_TO_EN_DISHES)) {
    if (q.includes(ruKey)) {
      searchTerm = enVal;
      break;
    }
  }

  try {
    const url = 'https://' + 'themealdb.com' + '/api/json/v1/1/search.php?s=' + encodeURIComponent(searchTerm);
    const resp = await fetch(url);
    const data = await resp.json();
    if (data && data.meals && data.meals[0]) {
      const meal = data.meals[0];
      const ings = [];
      for (let i = 1; i <= 20; i++) {
        const rawName = (meal[`strIngredient${i}`] || '').trim();
        const measure = (meal[`strMeasure${i}`] || '').trim();
        if (rawName) {
          const numMatch = measure.match(/(\d+(\.\d+)?)/);
          const qty = numMatch ? Number(numMatch[1]) : 1;
          const unit = measure.toLowerCase().includes('ml') ? 'мл' : (measure.toLowerCase().includes('g') ? 'г' : 'шт');
          ings.push({ name: translateIngToRu(rawName), qty, unit });
        }
      }
      if (ings.length > 0) {
        return { source: 'интернета', name: dishName.trim(), servings: 2, ingredients: ings };
      }
    }
  } catch (e) {}

  return null;
}

async function resolveRecipeForDish(dishName) {
  const q = dishName.trim().toLowerCase();

  // 1. Первично ищем в личных рецептах семьи
  const userRec = (state.recipes || []).find(r => r.name.toLowerCase().includes(q) || q.includes(r.name.toLowerCase()));
  if (userRec && userRec.ingredients && userRec.ingredients.length > 0) {
    return { source: 'ваших рецептов', name: userRec.name, servings: Number(userRec.servings || 2), ingredients: userRec.ingredients };
  }

  // 2. Ищем во встроенной базе блюд
  const builtIn = BUILTIN_RECIPES.find(r => r.keys.some(k => q.includes(k)));
  if (builtIn) {
    return { source: 'базы рецептов', name: builtIn.name, servings: builtIn.servings, ingredients: builtIn.ingredients };
  }

  // 3. Пробуем найти в открытой базе рецептов в интернете (TheMealDB)
  try {
    const url = 'https://' + 'themealdb.com' + '/api/json/v1/1/search.php?s=' + encodeURIComponent(dishName.trim());
    const resp = await fetch(url);
    const data = await resp.json();
    if (data && data.meals && data.meals[0]) {
      const meal = data.meals[0];
      const ings = [];
      for (let i = 1; i <= 20; i++) {
        const ingName = (meal[`strIngredient${i}`] || '').trim();
        const measure = (meal[`strMeasure${i}`] || '').trim();
        if (ingName) {
          const numMatch = measure.match(/(\d+(\.\d+)?)/);
          const qty = numMatch ? Number(numMatch[1]) : 1;
          const unit = measure.toLowerCase().includes('ml') ? 'мл' : (measure.toLowerCase().includes('g') ? 'г' : 'шт');
          ings.push({ name: ingName, qty, unit });
        }
      }
      if (ings.length > 0) {
        return { source: 'интернета', name: meal.strMeal, servings: 2, ingredients: ings };
      }
    }
  } catch (e) {
    // Если нет связи с внешним API — игнорируем
  }

  return null;
}

// Главный алгоритм Режима 2: анализ рецепта + сверка со схронами (с учётом сроков годности) + добавление в Базовый список
async function runMode2RecipeAnalysis(dishName, targetServings, mealDateISO) {
  const recipe = await resolveRecipeForDish(dishName);
  if (!recipe) {
    return `Блюдо «${dishName}» добавлено в календарь. Рецепт не найден автоматически — вы можете завести его во вкладке «Рецепты».`;
  }

  const ratio = targetServings / (recipe.servings || 2);
  const baseList = state.shopLists.find(l => l.is_default) || state.shopLists[0];
  if (!baseList) return 'Ошибка: не найден базовый список покупок.';

  const addedToShop = [];
  const coveredByStorage = [];
  const expiredSkipped = [];

  for (const ing of recipe.ingredients) {
    const neededNorm = normalizeQtyUnit(ing.qty * ratio, ing.unit);
    const ingLow = ing.name.toLowerCase().trim();

    // Ищем подходящий продукт во всех схронах
    let availableValid = 0;
    let hasExpiredOnMealDate = false;

    state.items.forEach(stItem => {
      const stLow = stItem.name.toLowerCase().trim();
      if (stLow.includes(ingLow) || ingLow.includes(stLow)) {
        // Проверяем срок годности на дату запланированной трапезы!
        if (stItem.expiryDate && stItem.expiryDate < mealDateISO) {
          hasExpiredOnMealDate = true;
          return; // К дате трапезы этот продукт уже испортится — не засчитываем
        }
        const stNorm = normalizeQtyUnit(stItem.qty, stItem.unit);
        if (stNorm.baseUnit === neededNorm.baseUnit) {
          availableValid += stNorm.val;
        } else {
          // Если единицы разные (например, в рецепте 1 шт, а в схроне 500 г) — считаем что покрыто, если в схроне не пусто
          if (stNorm.val > 0) availableValid += neededNorm.val;
        }
      }
    });

    if (hasExpiredOnMealDate && availableValid === 0) {
      expiredSkipped.push(ing.name);
    }

    const deficit = neededNorm.val - availableValid;

    if (deficit > 0.01) {
      const smart = formatSmartQty(deficit, neededNorm.baseUnit);
      const meta = guessProductMeta(ing.name);
      const targetStId = findDefaultStorageForIcon(meta.icon);

      // Проверяем, нет ли уже такого товара в Базовом списке покупок — если есть, суммируем
      const existingShop = state.shopItems.find(
        si => si.listId === baseList.id && !si.checked && si.name.toLowerCase() === ingLow
      );

      if (existingShop) {
        const curNorm = normalizeQtyUnit(existingShop.qty, existingShop.unit);
        const sumSmart = curNorm.baseUnit === neededNorm.baseUnit
          ? formatSmartQty(curNorm.val + deficit, neededNorm.baseUnit)
          : { qty: String((parseFloat(existingShop.qty) || 1) + Number(smart.qty)), unit: existingShop.unit };

        existingShop.qty = sumSmart.qty;
        existingShop.unit = sumSmart.unit;
        await sb.from('shopping_items').update({ qty: sumSmart.qty, unit: sumSmart.unit }).eq('id', existingShop.id);
      } else {
        const newId = `si-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const newRow = {
          id: newId,
          listId: baseList.id,
          name: ing.name,
          category: meta.category,
          qty: smart.qty,
          unit: smart.unit,
          targetStorageId: targetStId,
          defaultShelfDays: meta.days,
          skipStorage: false,
          checked: false
        };
        state.shopItems.push(newRow);
        await sb.from('shopping_items').insert({
          id: newId,
          family_id: state.familyId,
          list_id: baseList.id,
          name: ing.name,
          category: meta.category,
          qty: smart.qty,
          unit: smart.unit,
          target_storage_id: targetStId,
          default_shelf_days: meta.days,
          skip_storage: false,
          checked: false
        });
      }

      addedToShop.push(`${ing.name} (${smart.qty} ${smart.unit})`);
    } else {
      coveredByStorage.push(ing.name);
    }
  }

  let report = `Рецепт «${recipe.name}» (${targetServings} порц.) проверен по ${recipe.source}.\n`;
  if (addedToShop.length > 0) {
    report += `\n🛒 Добавлено в Базовый список:\n• ` + addedToShop.join('\n• ');
  } else {
    report += `\n✅ Все ингредиенты уже есть в схронах и будут свежими к дате готовки!`;
  }
  if (expiredSkipped.length > 0) {
    report += `\n\n⚠️ Не учтено из схронов (испортится до ${mealDateISO.split('-').reverse().join('.')}): ${expiredSkipped.join(', ')}`;
  }
  return report;
}

// ОТРИСОВКА ВКЛАДКИ «РЕЦЕПТЫ»
function renderRecipesWorkspace() {
  const recipes = (state.recipes || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'ru'));

  const cardContent = `
    <div class="storage-header">
      <div class="storage-title">Книга рецептов</div>
    </div>
    <div class="scroll-area" style="padding:12px">
      ${recipes.length === 0 ? `
        <div style="text-align:center;color:var(--text-muted);font-size:13.5px;padding:30px 12px;line-height:1.5;">
          Здесь хранятся ваши семейные рецепты.<br/>
          При добавлении блюда в Календарь программа в первую очередь берёт ингредиенты отсюда!
        </div>
      ` : ''}
      ${recipes.map(r => `
        <div class="prod-card">
          <div class="prod-top">
            <div class="prod-name">${r.name}</div>
            <div class="prod-qty">${r.servings} порц.</div>
          </div>
          <div class="prod-bottom" style="padding-left:0;">
            <div class="shop-meta-badge">
              ${(r.ingredients || []).map(i => `${i.name} (${i.qty} ${i.unit})`).join(', ') || 'Без ингредиентов'}
            </div>
            <button class="icon-btn" style="padding:4px" onclick="openRecipeModal('${r.id}')">${SVG.edit}</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="storage-footer">
      <button class="icon-btn" onclick="openRecipeModal(null)">
        ${SVG.plusBox} <span style="font-size:14px;font-weight:600">Новый рецепт</span>
      </button>
    </div>
  `;

  return { cardContent, sideRail: '' };
}

function renderRecipeModal() {
  if (state.modal?.type !== 'recipe') return '';
  const r = state.modal.recipeId ? (state.recipes || []).find(x => x.id === state.modal.recipeId) : null;
  const draftIngs = state.modal.draftIngs || [];

  return `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div class="modal-title">${r ? 'Редактировать рецепт' : 'Новый рецепт'}</div>
          <button class="close-btn" onclick="closeModal()">✕</button>
        </div>
        <div class="row-3 field">
          <div>
            <span class="label">Название блюда</span>
            <input id="rec-name" class="input" type="text" value="${r ? r.name : ''}" placeholder="Например: Лазанья" />
          </div>
          <div>
            <span class="label">Порций</span>
            <input id="rec-serv" class="input" type="number" min="1" value="${r ? r.servings : state.defaultServings}" />
          </div>
        </div>

        <span class="label">Ингредиенты:</span>
        ${draftIngs.map((ing, idx) => `
          <div class="split-row" style="margin-bottom:6px;">
            <input type="text" class="input" style="padding:8px;" placeholder="Продукт" value="${ing.name}" onchange="updateRecIng(${idx}, 'name', this.value)" />
            <div style="display:flex;gap:4px;">
              <input type="text" class="input" style="padding:8px;text-align:center;" value="${ing.qty}" onchange="updateRecIng(${idx}, 'qty', this.value)" />
              <select class="select" style="padding:8px 4px;" onchange="updateRecIng(${idx}, 'unit', this.value)">
                ${['г','кг','мл','л','шт'].map(u => `<option value="${u}" ${ing.unit === u ? 'selected' : ''}>${u}</option>`).join('')}
              </select>
            </div>
            <button class="del-dish" onclick="removeRecIng(${idx})">×</button>
          </div>
        `).join('')}

        <button class="add-more-link" style="margin-bottom:14px;" onclick="addRecIng()">+ добавить ингредиент</button>

        <div style="display:flex;gap:8px;">
          ${r ? `<button class="danger-btn" onclick="deleteRecipe('${r.id}')">Удалить</button>` : ''}
          <button class="primary-btn" onclick="saveRecipeForm('${r ? r.id : ''}')">Сохранить рецепт</button>
        </div>
      </div>
    </div>
  `;
}

window.openRecipeModal = (recipeId) => {
  const r = recipeId ? (state.recipes || []).find(x => x.id === recipeId) : null;
  const draftIngs = r && r.ingredients?.length
    ? JSON.parse(JSON.stringify(r.ingredients))
    : [{ name: '', qty: '200', unit: 'г' }];
  state.modal = { type: 'recipe', recipeId, draftIngs };
  render(true);
};

window.addRecIng = () => {
  state.modal.draftIngs.push({ name: '', qty: '100', unit: 'г' });
  render(true);
};

window.removeRecIng = (idx) => {
  state.modal.draftIngs.splice(idx, 1);
  render(true);
};

window.updateRecIng = (idx, field, val) => {
  state.modal.draftIngs[idx][field] = val;
};

window.saveRecipeForm = async (id) => {
  const name = document.getElementById('rec-name').value.trim();
  if (!name) return;
  const servings = Math.max(1, Number(document.getElementById('rec-serv').value || 2));
  const ingredients = (state.modal.draftIngs || [])
    .filter(i => i.name.trim())
    .map(i => ({ name: i.name.trim(), qty: parseFloat(String(i.qty).replace(',', '.')) || 1, unit: i.unit || 'г' }));

  state.modal = null;

  if (id) {
    const rec = state.recipes.find(x => x.id === id);
    if (rec) Object.assign(rec, { name, servings, ingredients });
    render();
    await sb.from('recipes').update({ name, servings, ingredients }).eq('id', id);
  } else {
    const newId = 'rec-' + Date.now();
    state.recipes.push({ id: newId, name, servings, ingredients });
    render();
    await sb.from('recipes').insert({ id: newId, family_id: state.familyId, name, servings, ingredients });
  }
};

window.deleteRecipe = async (id) => {
  state.recipes = state.recipes.filter(x => x.id !== id);
  state.modal = null;
  render();
  await sb.from('recipes').delete().eq('id', id);
};
