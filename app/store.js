// HomeLedger state: the seed data from data.js, kept in the browser's local
// storage once the household changes anything. Every page reads through this
// one module, so a transaction added on one page updates the dashboard, the
// planner and the reports together. Nothing leaves the browser.

import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, INCOME, MONTHLY_HISTORY, TRANSACTIONS } from './data.js';

const KEY = 'homeledger-v1';

function seed() {
  return {
    household: HOUSEHOLD,
    income: INCOME,
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    history: MONTHLY_HISTORY.map((h) => ({ ...h })),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the site still works for this visit.
  }
}

export function reset() {
  const fresh = seed();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
  save();
}

// ---- derived figures, computed from the same rows every page shows ----

export function totalIncome() {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalPlanned() {
  return state.categories.reduce((sum, c) => sum + c.planned, 0);
}

export function spentByCategory() {
  const spent = {};
  for (const c of state.categories) spent[c.id] = 0;
  for (const t of state.transactions) {
    if (t.category in spent) spent[t.category] += t.amount;
  }
  return spent;
}

export function totalSpent() {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function categoryById(id) {
  return state.categories.find((c) => c.id === id);
}

export function addTransaction(tx) {
  const id = `u${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  state.transactions.push({ id, ...tx });
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : 1));
  save();
}

export function updateTransaction(id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;
  Object.assign(tx, patch);
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : 1));
  save();
}

export function deleteTransaction(id) {
  const at = state.transactions.findIndex((t) => t.id === id);
  if (at >= 0) state.transactions.splice(at, 1);
  save();
}

export function setPlanned(categoryId, amount) {
  const cat = categoryById(categoryId);
  if (cat) cat.planned = amount;
  save();
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  save();
}

export function addBill(bill) {
  const id = `b${Date.now().toString(36)}`;
  state.bills.push({ id, paid: false, ...bill });
  save();
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
  save();
}
