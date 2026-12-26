const BUILTIN_RECIPES = [
  {
    keys: ['суши', 'роллы', 'филадельфия'],
    name: 'Суши / Роллы домашние',
    servings: 2,
    ingredients: [
      { name: 'Рис для суши', qty: 250, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Листы нори', qty: 4, unit: 'шт', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Лосось слабосолёный', qty: 200, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 5 },
      { name: 'Сыр творожный', qty: 150, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 14 },
      { name: 'Огурец', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 5 },
      { name: 'Авокадо', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 5 },
      { name: 'Соевый соус', qty: 50, unit: 'мл', category: 'Соусы и консервы', shelf_days: 180 }
    ]
  },
  {
    keys: ['лазанья', 'лазанью'],
    name: 'Лазанья болоньезе',
    servings: 2,
    ingredients: [
      { name: 'Фарш мясной', qty: 300, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 3 },
      { name: 'Листы для лазаньи', qty: 150, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Сыр Моцарелла', qty: 150, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 14 },
      { name: 'Помидоры в собственном соку', qty: 250, unit: 'г', category: 'Соусы и консервы', shelf_days: 180 },
      { name: 'Молоко', qty: 250, unit: 'мл', category: 'Молочные продукты и яйца', shelf_days: 5 },
      { name: 'Масло сливочное', qty: 30, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 20 },
      { name: 'Лук репчатый', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 21 }
    ]
  },
  {
    keys: ['болоньезе', 'паста болоньезе', 'спагетти болоньезе'],
    name: 'Паста Болоньезе',
    servings: 2,
    ingredients: [
      { name: 'Спагетти', qty: 200, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Фарш мясной', qty: 250, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 3 },
      { name: 'Помидоры в собственном соку', qty: 200, unit: 'г', category: 'Соусы и консервы', shelf_days: 180 },
      { name: 'Лук репчатый', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Морковь', qty: 100, unit: 'г', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Чеснок', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 30 },
      { name: 'Сыр Пармезан', qty: 40, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 30 }
    ]
  },
  {
    keys: ['тирамису'],
    name: 'Тирамису классический',
    servings: 4,
    ingredients: [
      { name: 'Сыр Маскарпоне', qty: 250, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 14 },
      { name: 'Печенье Савоярди', qty: 200, unit: 'г', category: 'Сладости и снеки', shelf_days: 180 },
      { name: 'Яйца', qty: 3, unit: 'шт', category: 'Молочные продукты и яйца', shelf_days: 25 },
      { name: 'Сахар', qty: 75, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 730 },
      { name: 'Кофе молотый', qty: 30, unit: 'г', category: 'Напитки и бар', shelf_days: 180 },
      { name: 'Какао порошок', qty: 20, unit: 'г', category: 'Сладости и снеки', shelf_days: 365 }
    ]
  },
  {
    keys: ['карбонара', 'карбонару', 'паста карбонара'],
    name: 'Паста Карбонара',
    servings: 2,
    ingredients: [
      { name: 'Спагетти', qty: 200, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Бекон', qty: 120, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 10 },
      { name: 'Яйца', qty: 2, unit: 'шт', category: 'Молочные продукты и яйца', shelf_days: 25 },
      { name: 'Сыр Пармезан', qty: 60, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 30 },
      { name: 'Чеснок', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 30 }
    ]
  },
  {
    keys: ['сырники', 'сырников'],
    name: 'Сырники со сметаной',
    servings: 2,
    ingredients: [
      { name: 'Творог', qty: 350, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 7 },
      { name: 'Яйцо', qty: 1, unit: 'шт', category: 'Молочные продукты и яйца', shelf_days: 25 },
      { name: 'Мука', qty: 50, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Сахар', qty: 30, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 730 },
      { name: 'Сметана', qty: 100, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 10 }
    ]
  },
  {
    keys: ['борщ', 'борща'],
    name: 'Борщ домашний',
    servings: 4,
    ingredients: [
      { name: 'Говядина', qty: 400, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 3 },
      { name: 'Свекла', qty: 200, unit: 'г', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Капуста', qty: 300, unit: 'г', category: 'Овощи и фрукты', shelf_days: 14 },
      { name: 'Картофель', qty: 300, unit: 'г', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Морковь', qty: 100, unit: 'г', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Лук', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Сметана', qty: 100, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 10 }
    ]
  },
  {
    keys: ['плов', 'плова'],
    name: 'Плов с курицей',
    servings: 3,
    ingredients: [
      { name: 'Курица филе', qty: 450, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 3 },
      { name: 'Рис', qty: 300, unit: 'г', category: 'Бакалея, крупы и макароны', shelf_days: 365 },
      { name: 'Морковь', qty: 200, unit: 'г', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Лук', qty: 2, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 21 },
      { name: 'Чеснок', qty: 1, unit: 'шт', category: 'Овощи и фрукты', shelf_days: 30 }
    ]
  },
  {
    keys: ['омлет', 'яичница'],
    name: 'Омлет с молоком',
    servings: 2,
    ingredients: [
      { name: 'Яйца', qty: 4, unit: 'шт', category: 'Молочные продукты и яйца', shelf_days: 25 },
      { name: 'Молоко', qty: 100, unit: 'мл', category: 'Молочные продукты и яйца', shelf_days: 5 },
      { name: 'Масло сливочное', qty: 15, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 20 }
    ]
  },
  {
    keys: ['цезарь', 'салат цезарь'],
    name: 'Салат Цезарь с курицей',
    servings: 2,
    ingredients: [
      { name: 'Курица филе', qty: 250, unit: 'г', category: 'Мясо, птица и рыба', shelf_days: 3 },
      { name: 'Салат листовой', qty: 150, unit: 'г', category: 'Овощи и фрукты', shelf_days: 4 },
      { name: 'Помидоры черри', qty: 150, unit: 'г', category: 'Овощи и фрукты', shelf_days: 5 },
      { name: 'Сыр Пармезан', qty: 50, unit: 'г', category: 'Молочные продукты и яйца', shelf_days: 30 },
      { name: 'Хлеб', qty: 100, unit: 'г', category: 'Хлеб и выпечка', shelf_days: 4 }
    ]
  }
];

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

async function resolveRecipeForDish(dishName, requestedServings = 2) {
  const q = dishName.trim().toLowerCase();

  const userRec = (state.recipes || []).find(
    r => r.name.toLowerCase().includes(q) || q.includes(r.name.toLowerCase())
  );
  if (userRec && userRec.ingredients && userRec.ingredients.length > 0) {
    return {
      source: 'ваших рецептов',
      name: userRec.name,
      servings: Number(userRec.servings || 2),
      ingredients: userRec.ingredients
    };
  }

  const builtIn = BUILTIN_RECIPES.find(r => r.keys.some(k => q.includes(k)));
  if (builtIn) {
    return {
      source: 'базы рецептов',
      name: builtIn.name,
      servings: builtIn.servings,
      ingredients: builtIn.ingredients
    };
  }

  const { data, error } = await sb.functions.invoke('find-recipe', {
    body: { dishName: dishName.trim(), servings: requestedServings }
  });

  if (error) {
    throw new Error('Supabase Function error: ' + error.message);
  }
  if (data?.error) {
    const msg = typeof data.error === 'object' ? JSON.stringify(data.error) : data.error;
    throw new Error('AI error: ' + msg);
  }

  if (data && Array.isArray(data.ingredients) && data.ingredients.length > 0) {
    const cleanRec = {
      id: 'rec-ai-' + Date.now(),
      family_id: state.familyId,
      name: data.name || dishName.trim(),
      servings: Number(data.servings || requestedServings),
      ingredients: data.ingredients
    };

    state.recipes.push(cleanRec);
    await sb.from('recipes').insert(cleanRec);

    return {
      source: 'ИИ-поиска (и сохранено в Рецепты)',
      name: cleanRec.name,
      servings: cleanRec.servings,
      ingredients: cleanRec.ingredients
    };
  }

  throw new Error('Пустой ответ от ИИ: ' + JSON.stringify(data));
}

async function runMode2RecipeAnalysis(dishName, targetServings, mealDateISO) {
  const recipe = await resolveRecipeForDish(dishName, targetServings);
  if (!recipe) {
    return `Блюдо «${dishName}» добавлено в календарь.`;
  }

  const ratio = targetServings / (recipe.servings || 2);
  const baseList = state.shopLists.find(l => l.is_default) || state.shopLists[0];
  if (!baseList) return 'Ошибка: не найден базовый список покупок.';

  const addedToShop = [];
  const expiredSkipped = [];

  for (const ing of recipe.ingredients) {
    const neededNorm = normalizeQtyUnit(ing.qty * ratio, ing.unit);
    const ingLow = ing.name.toLowerCase().trim();

    let availableValid = 0;
    let hasExpiredOnMealDate = false;

    state.items.forEach(stItem => {
      const stLow = stItem.name.toLowerCase().trim();
      if (stLow.includes(ingLow) || ingLow.includes(stLow)) {
        if (stItem.expiryDate && stItem.expiryDate < mealDateISO) {
          hasExpiredOnMealDate = true;
          return;
        }
        const stNorm = normalizeQtyUnit(stItem.qty, stItem.unit);
        if (stNorm.baseUnit === neededNorm.baseUnit) {
          availableValid += stNorm.val;
        } else if (stNorm.val > 0) {
          availableValid += neededNorm.val;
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
      const finalCategory = (ing.category && SHOP_CATEGORIES.includes(ing.category)) ? ing.category : meta.category;
      const finalShelfDays = (ing.shelf_days !== undefined && ing.shelf_days !== null) ? Number(ing.shelf_days) : meta.days;
      const targetStId = findDefaultStorageForIcon(
        finalCategory === 'Заморозка' ? 'freezer' :
        finalCategory === 'Бакалея, крупы и макароны' ? 'pantry' :
        finalCategory === 'Сладости и снеки' ? 'sweets' :
        finalCategory === 'Напитки и бар' ? 'bar' : meta.icon
      );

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
          category: finalCategory,
          qty: smart.qty,
          unit: smart.unit,
          targetStorageId: targetStId,
          defaultShelfDays: finalShelfDays,
          skipStorage: false,
          checked: false
        };
        state.shopItems.push(newRow);
        await sb.from('shopping_items').insert({
          id: newId,
          family_id: state.familyId,
          list_id: baseList.id,
          name: ing.name,
          category: finalCategory,
          qty: smart.qty,
          unit: smart.unit,
          target_storage_id: targetStId,
          default_shelf_days: finalShelfDays,
          skip_storage: false,
          checked: false
        });
      }

      addedToShop.push(`${ing.name} (${smart.qty} ${smart.unit})`);
    }
  }

  let report = `Рецепт «${recipe.name}» (${targetServings} порц.) проверен по ${recipe.source}.\n`;
  if (addedToShop.length > 0) {
    report += `\nДобавлено в Базовый список покупок:\n• ` + addedToShop.join('\n• ');
  } else {
    report += `\nВсе ингредиенты уже есть в схронах и будут свежими к дате готовки!`;
  }
  if (expiredSkipped.length > 0) {
    report += `\n\nНе учтено из схронов (испортится до ${mealDateISO.split('-').reverse().join('.')}): ${expiredSkipped.join(', ')}`;
  }
  return report;
}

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

window.addRecIng = () => { state.modal.draftIngs.push({ name: '', qty: '100', unit: 'г' }); render(true); };
window.removeRecIng = (idx) => { state.modal.draftIngs.splice(idx, 1); render(true); };
window.updateRecIng = (idx, field, val) => { state.modal.draftIngs[idx][field] = val; };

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
