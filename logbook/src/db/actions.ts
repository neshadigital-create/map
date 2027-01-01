import { db } from './index';
import type { Entry, Food, Recipe, Settings } from './types';
import { per100 } from '../lib/macros';
import { uid } from '../lib/id';
import { suggestTargets } from '../lib/targets';

export async function logFood(food: Food, amount: number, day: string, mealId: string, extra: Partial<Entry> = {}) {
  const now = Date.now();
  const entry: Entry = {
    id: uid(),
    day,
    mealId,
    foodId: food.id,
    name: food.name,
    brand: food.brand,
    unit: food.unit,
    amount,
    per100: per100(food),
    isOil: food.isOil,
    loggedAt: now,
    ...extra,
  };
  await db.transaction('rw', db.entries, db.foods, async () => {
    await db.entries.add(entry);
    await db.foods.update(food.id, { lastUsedAt: now });
  });
  return entry;
}

export async function logMany(items: { food: Food; amount: number }[], day: string, mealId: string) {
  const groupId = items.length > 1 ? uid() : undefined;
  for (const it of items) await logFood(it.food, it.amount, day, mealId, { groupId });
}

/** Logs every ingredient as its own entry so oil and dressing stay editable. */
export async function logRecipe(recipe: Recipe, day: string, mealId: string, factor = 1) {
  const foods = await db.foods.bulkGet(recipe.items.map((i) => i.foodId));
  const groupId = uid();
  const now = Date.now();
  await db.transaction('rw', db.entries, db.foods, db.recipes, async () => {
    for (let i = 0; i < recipe.items.length; i++) {
      const food = foods[i];
      if (!food) continue;
      await db.entries.add({
        id: uid(),
        day,
        mealId,
        foodId: food.id,
        name: food.name,
        brand: food.brand,
        unit: food.unit,
        amount: Math.round(recipe.items[i].amount * factor * 10) / 10,
        per100: per100(food),
        isOil: food.isOil,
        recipeId: recipe.id,
        recipeName: recipe.name,
        groupId,
        loggedAt: now + i,
      });
      await db.foods.update(food.id, { lastUsedAt: now });
    }
    await db.recipes.update(recipe.id, { lastUsedAt: now });
  });
}

export async function updateEntry(id: string, patch: Partial<Entry>) {
  await db.entries.update(id, patch);
}

export async function deleteEntry(id: string) {
  await db.entries.delete(id);
}

export async function deleteGroup(groupId: string) {
  await db.entries.where('groupId').equals(groupId).delete();
}

export async function copyMeal(fromDay: string, toDay: string, fromMealId: string, toMealId = fromMealId) {
  const src = await db.entries.where('[day+mealId]').equals([fromDay, fromMealId]).toArray();
  const now = Date.now();
  const groupMap = new Map<string, string>();
  const copies = src.map((e, i) => {
    let groupId = e.groupId;
    if (groupId) {
      if (!groupMap.has(groupId)) groupMap.set(groupId, uid());
      groupId = groupMap.get(groupId);
    }
    return { ...e, id: uid(), day: toDay, mealId: toMealId, groupId, loggedAt: now + i };
  });
  await db.entries.bulkAdd(copies);
  return copies.length;
}

export async function saveFood(food: Omit<Food, 'createdAt' | 'updatedAt'> & Partial<Food>) {
  const now = Date.now();
  const existing = await db.foods.get(food.id);
  const row: Food = { ...food, createdAt: existing?.createdAt ?? now, updatedAt: now } as Food;
  await db.foods.put(row);
  return row;
}

export async function deleteFood(id: string) {
  await db.foods.delete(id);
}

export async function toggleFavorite(food: Food) {
  await db.foods.update(food.id, { favorite: !food.favorite });
}

export async function saveRecipe(recipe: Omit<Recipe, 'createdAt' | 'updatedAt'> & Partial<Recipe>) {
  const now = Date.now();
  const existing = await db.recipes.get(recipe.id);
  await db.recipes.put({ ...recipe, createdAt: existing?.createdAt ?? now, updatedAt: now } as Recipe);
}

export async function deleteRecipe(id: string) {
  await db.recipes.delete(id);
}

export async function addWater(day: string, ml: number) {
  await db.water.add({ id: uid(), day, ml, at: Date.now() });
}

export async function undoWater(day: string) {
  const last = await db.water.where('day').equals(day).sortBy('at');
  const l = last[last.length - 1];
  if (l) await db.water.delete(l.id);
}

/** Saves settings; recomputes targets from the profile when auto targets are on. */
export async function updateSettings(patch: Partial<Settings>) {
  const cur = await db.settings.get('settings');
  if (!cur) return;
  const next = { ...cur, ...patch };
  if (next.autoTargets) next.targets = suggestTargets(next).targets;
  await db.settings.put(next);
}

/**
 * One-time fix: my "Truffle Butter Penne" used 90 g of penne weighed cooked, not dry.
 * Swaps the dry penne for cooked penne in that saved recipe and in entries logged from it.
 */
export async function fixTrufflePenne() {
  const cooked = await db.foods.get('seed-penne-cooked');
  if (!cooked) return 0;
  let changed = 0;
  await db.transaction('rw', db.recipes, db.entries, async () => {
    const recipes = (await db.recipes.toArray()).filter((r) => /truffle butter penne/i.test(r.name));
    for (const r of recipes) {
      if (!r.items.some((i) => i.foodId === 'seed-penne-dry')) continue;
      await db.recipes.update(r.id, { items: r.items.map((i) => (i.foodId === 'seed-penne-dry' ? { ...i, foodId: cooked.id } : i)), updatedAt: Date.now() });
      changed++;
    }
    const entries = (await db.entries.toArray()).filter((e) => e.foodId === 'seed-penne-dry' && /truffle butter penne/i.test(e.recipeName ?? ''));
    for (const e of entries) {
      await db.entries.update(e.id, { foodId: cooked.id, name: cooked.name, per100: per100(cooked) });
      changed++;
    }
  });
  return changed;
}

/**
 * Recovery check-in: one walk per day. minutes = null removes that day's check-in
 * (other walks or treadmill sessions logged separately are kept).
 */
export async function setWalkCheckin(day: string, minutes: number | null, note?: string) {
  const existing = (await db.cardio.where('day').equals(day).toArray()).find((c) => c.checkin);
  if (minutes === null || minutes <= 0) {
    if (existing) await db.cardio.delete(existing.id);
    return;
  }
  await db.cardio.put({
    id: existing?.id ?? uid(),
    day,
    type: 'walk',
    minutes,
    note: note?.trim() || undefined,
    checkin: true,
    at: existing?.at ?? Date.now(),
  });
}

/** Pain level for a day (0-10); null clears it. */
export async function setPain(day: string, level: number | null) {
  if (level === null) await db.pain.delete(day);
  else await db.pain.put({ day, level: Math.max(0, Math.min(10, Math.round(level))), at: Date.now() });
}
