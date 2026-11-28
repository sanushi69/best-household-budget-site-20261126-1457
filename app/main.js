// HomeLedger router and wiring. Hash routes, one per section, each reached
// by a link in the header:
//
//   #/                dashboard — the month at a glance
//   #/transactions    every transaction, with add / edit / delete
//   #/planner         the fourteen envelopes and their plans
//   #/bills           recurring bills, ticked off as paid
//   #/reports         six-month charts and what the numbers say
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { addBill, addToGoal, addTransaction, deleteTransaction, reset, save, setPlanned, state, toggleBill, updateTransaction } from './store.js';
import { billsPage, dashboard, missing, plannerPage, reportsPage, transactionsPage } from './views.js';

const app = document.getElementById('app');
let editingTx = null;
let filter = { q: '', category: '' };

function parseHash() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(1).split('?');
  return { path, params: new URLSearchParams(query ?? '') };
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  filter = { q: params.get('q') ?? '', category: params.get('category') ?? '' };
  if (path !== '/transactions') editingTx = null;

  if (path === '/' || path === '') {
    document.title = 'HomeLedger — the Marlowe household budget';
    app.innerHTML = dashboard();
  } else if (path === '/transactions') {
    document.title = 'Transactions | HomeLedger';
    app.innerHTML = transactionsPage(filter, editingTx);
  } else if (path === '/planner') {
    document.title = 'Budget planner | HomeLedger';
    app.innerHTML = plannerPage();
  } else if (path === '/bills') {
    document.title = 'Bills & recurring | HomeLedger';
    app.innerHTML = billsPage();
  } else if (path === '/reports') {
    document.title = 'Reports | HomeLedger';
    app.innerHTML = reportsPage();
  } else {
    document.title = 'Not found | HomeLedger';
    app.innerHTML = missing();
  }

  for (const link of document.querySelectorAll('[data-nav]')) {
    const route = link.getAttribute('href').slice(1) || '/';
    link.classList.toggle('active', route === path);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

app.addEventListener('submit', (event) => {
  const form = event.target;
  const formId = form.getAttribute('id');
  if (formId === 'filter-form') {
    // Let the hash carry the filter: rebuild the route from the fields.
    event.preventDefault();
    const data = formData(form);
    const params = new URLSearchParams();
    if (data.category) params.set('category', data.category);
    if (data.q) params.set('q', data.q);
    const query = params.toString();
    location.hash = query ? `#/transactions?${query}` : '#/transactions';
    return;
  }
  if (formId === 'tx-form') {
    event.preventDefault();
    const data = formData(form);
    const amount = Number(data.amount);
    if (!data.description.trim() || !(amount > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return;
    const tx = {
      date: data.date,
      description: data.description.trim(),
      category: data.category,
      amount: Math.round(amount * 100) / 100,
    };
    if (data.txid) updateTransaction(data.txid, tx);
    else addTransaction(tx);
    editingTx = null;
    render();
    return;
  }
  if (formId === 'bill-form') {
    event.preventDefault();
    const data = formData(form);
    const amount = Number(data.amount);
    if (!data.name.trim() || !(amount > 0) || !data.due.trim()) return;
    addBill({ name: data.name.trim(), amount: Math.round(amount * 100) / 100, due: data.due.trim() });
    render();
    return;
  }
  const planId = form.getAttribute('data-plan-form');
  if (planId) {
    event.preventDefault();
    const amount = Number(formData(form).planned);
    if (Number.isFinite(amount) && amount >= 0) setPlanned(planId, Math.round(amount));
    render();
  }
});

app.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.addGoal) {
    addToGoal(button.dataset.addGoal, Number(button.dataset.amount));
    render();
    return;
  }
  if (button.dataset.toggleBill) {
    toggleBill(button.dataset.toggleBill);
    render();
    return;
  }
  if (button.dataset.deleteTx) {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(button.dataset.deleteTx);
      render();
    }
    return;
  }
  if (button.dataset.editTx) {
    editingTx = button.dataset.editTx;
    render();
    const field = document.getElementById('tx-description');
    if (field) field.focus();
  }
});

document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Reset everything to the November starting figures? Your changes will be lost.')) {
    reset();
    editingTx = null;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
