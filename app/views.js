// HTML for each page, built from the live state in store.js. Every figure on
// a page comes from the same transaction rows, so the pages can never disagree.

import { escape, money, pct, shortDate } from './format.js';
import { monthlyBars, spendingDonut } from './charts.js';
import { categoryById, spentByCategory, state, totalIncome, totalPlanned, totalSpent } from './store.js';

function barClass(used, planned) {
  const p = pct(used, planned);
  if (p > 100) return 'over';
  if (p >= 85) return 'warn';
  return 'good';
}

function categoryBars() {
  const spent = spentByCategory();
  return state.categories
    .map((c) => {
      const used = spent[c.id];
      const p = pct(used, c.planned);
      return `<div class="bar-row">
  <span class="bar-name"><a href="#/planner">${escape(c.name)}</a></span>
  <span class="bar-track"><span class="bar-fill ${barClass(used, c.planned)}" style="display:block;width:${Math.min(p, 100)}%"></span></span>
  <span class="bar-amount">${money(used)} of ${money(c.planned)} · ${p}%</span>
</div>`;
    })
    .join('');
}

function goalCard(g) {
  const p = pct(g.saved, g.target);
  return `<div class="goal">
  <div class="goal-head"><span>${escape(g.name)}</span><span>${money(g.saved)} of ${money(g.target)} · ${p}%</span></div>
  <p class="hint" style="margin:2px 0 6px">${escape(g.note)}</p>
  <div class="bar-track"><div class="bar-fill ${p >= 100 ? 'good' : ''}" style="width:${Math.min(p, 100)}%"></div></div>
  <p style="margin:8px 0 0"><button type="button" class="button-small button-ghost" data-add-goal="${g.id}" data-amount="50">Add $50</button>
  <button type="button" class="button-small button-ghost" data-add-goal="${g.id}" data-amount="100">Add $100</button></p>
</div>`;
}

function txRow(t) {
  const cat = categoryById(t.category);
  return `<tr>
  <td>${shortDate(t.date)}</td>
  <td>${escape(t.description)}</td>
  <td><span class="tag">${escape(cat ? cat.name : t.category)}</span></td>
  <td class="num money">${money(t.amount)}</td>
  <td class="num"><button type="button" class="button-small button-ghost" data-edit-tx="${t.id}">Edit</button>
  <button type="button" class="button-small button-danger" data-delete-tx="${t.id}">Delete</button></td>
</tr>`;
}

export function dashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const saved = spentByCategory().savings;
  const savingsRate = pct(saved, income);
  const spentSorted = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const recent = spentSorted.slice(0, 6);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);

  return `<p class="kicker">${escape(state.household.month)} · ${escape(state.household.name)}</p>
<h1>November at a glance</h1>
<p class="lede">${escape(state.household.members)}, ${escape(state.household.home.toLowerCase())}. Two days left in the month, and the plan still holds: every dollar of the ${money(income)} coming in already has a job.</p>
<div class="grid grid-4">
  <div class="card"><p class="stat-label">Income in</p><p class="stat-value">${money(income)}</p><p class="stat-note">3 paydays: two salaries + freelance</p></div>
  <div class="card"><p class="stat-label">Spent so far</p><p class="stat-value">${money(spent)}</p><p class="stat-note">${pct(spent, income)}% of income, day ${state.household.dayOfMonth} of ${state.household.daysInMonth}</p></div>
  <div class="card"><p class="stat-label">Left to spend</p><p class="stat-value ${left < 0 ? 'over' : 'good'}">${money(left)}</p><p class="stat-note">${money(unpaidTotal)} of that is bills still to pay</p></div>
  <div class="card"><p class="stat-label">Saved this month</p><p class="stat-value good">${money(saved)}</p><p class="stat-note">${savingsRate}% savings rate — target is 15%</p></div>
</div>
<div class="grid grid-main section">
  <div class="card">
    <h2>Where the money has gone</h2>
    <p class="hint">Spent against each envelope, 1–28 November. Tap a category to change its plan.</p>
    ${categoryBars()}
  </div>
  <div class="card">
    <h2>Savings goals</h2>
    <p class="hint">Three goals, one household. The emergency fund is the priority.</p>
    ${state.goals.map(goalCard).join('')}
  </div>
</div>
<div class="grid grid-2 section">
  <div class="card">
    <h2>Bills still to pay</h2>
    <p class="hint">${unpaid.length} unpaid · ${money(unpaidTotal)} due before December.</p>
    ${unpaid.map((b) => `<div class="bill-row"><span class="bill-name">${escape(b.name)}</span><span class="bill-due">due ${escape(b.due)}</span><span class="bill-amount">${money(b.amount)}</span><a class="button button-small" href="#/bills">Pay it</a></div>`).join('') || '<p class="empty-note">Nothing outstanding — every bill is paid.</p>'}
  </div>
  <div class="card">
    <h2>Latest spending</h2>
    <p class="hint">The six most recent transactions.</p>
    <table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${recent.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${escape(t.description)}</td><td><span class="tag">${escape(categoryById(t.category)?.name ?? t.category)}</span></td><td class="num money">${money(t.amount)}</td></tr>`).join('')}</tbody></table>
    <p style="margin:12px 0 0"><a href="#/transactions">See all ${state.transactions.length} transactions &rarr;</a></p>
  </div>
</div>`;
}

export function transactionsPage(filter, editing) {
  const q = (filter.q ?? '').trim().toLowerCase();
  const cat = filter.category ?? '';
  const rows = state.transactions.filter((t) => {
    if (cat && t.category !== cat) return false;
    if (q && !t.description.toLowerCase().includes(q) && !shortDate(t.date).toLowerCase().includes(q)) return false;
    return true;
  });
  const options = state.categories
    .map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${escape(c.name)}</option>`)
    .join('');
  const editingTx = editing ? state.transactions.find((t) => t.id === editing) : null;

  return `<p class="kicker">Every dollar, accounted for</p>
<h1>Transactions</h1>
<p class="lede">${state.transactions.length} transactions in November. Search them, filter by envelope, fix a mistake or add the one you just made — the dashboard, planner and reports all update at once.</p>
<div class="card" style="margin-bottom:16px">
  <form id="filter-form" class="inline-form" action="#/transactions" method="get">
    <div class="field"><label for="filter-category">Envelope</label>
      <select id="filter-category" name="category"><option value="">All envelopes</option>${options}</select></div>
    <div class="field"><label for="filter-q">Search</label>
      <input id="filter-q" name="q" type="search" value="${escape(filter.q ?? '')}" placeholder="e.g. GreenMart"></div>
    <button type="submit">Filter</button>
    <a class="button button-ghost" href="#/transactions">Clear</a>
  </form>
</div>
<div class="card">
  <h2>${rows.length} transaction${rows.length === 1 ? '' : 's'} ${rows.length === state.transactions.length ? '' : `of ${state.transactions.length}`}</h2>
  ${rows.length ? `<div class="chart-wrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
  <tbody>${rows.map(txRow).join('')}</tbody></table></div>` : '<p class="empty-note">Nothing matches that filter. Try clearing it.</p>'}
</div>
<div class="card section">
  <h2>${editingTx ? 'Edit transaction' : 'Add a transaction'}</h2>
  <p class="hint">${editingTx ? `Fixing “${escape(editingTx.description)}”. Save it and every page updates.` : 'Bought something? Put it in the right envelope now, while you remember.'}</p>
  <form id="tx-form">
    <input type="hidden" name="txid" value="${editingTx ? editingTx.id : ''}">
    <div class="form-row">
      <div class="field"><label for="tx-date">Date</label><input id="tx-date" name="date" type="date" value="${editingTx ? editingTx.date : '2026-11-28'}" required></div>
      <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" name="amount" type="number" min="0.01" step="0.01" value="${editingTx ? editingTx.amount : ''}" placeholder="0.00" required></div>
    </div>
    <div class="field"><label for="tx-description">What was it?</label><input id="tx-description" name="description" type="text" value="${editingTx ? escape(editingTx.description) : ''}" placeholder="e.g. GreenMart weekly shop" maxlength="120" required></div>
    <div class="field"><label for="tx-category">Envelope</label><select id="tx-category" name="category">${state.categories.map((c) => `<option value="${c.id}" ${editingTx && editingTx.category === c.id ? 'selected' : ''}>${escape(c.name)}</option>`).join('')}</select></div>
    <button type="submit">${editingTx ? 'Save changes' : 'Add transaction'}</button>
    ${editingTx ? ' <a class="button button-ghost" href="#/transactions">Cancel</a>' : ''}
  </form>
</div>`;
}

export function plannerPage() {
  const income = totalIncome();
  const planned = totalPlanned();
  const spent = spentByCategory();
  const unassigned = income - planned;
  return `<p class="kicker">Give every dollar a job</p>
<h1>Budget planner</h1>
<p class="lede">Fourteen envelopes, one for each part of the household's life. Planned: <strong>${money(planned)}</strong> of ${money(income)} income — ${unassigned === 0 ? 'every dollar is assigned.' : unassigned > 0 ? `${money(unassigned)} still unassigned.` : `${money(-unassigned)} over income — trim an envelope.`} Change a plan and the dashboard follows.</p>
<div class="card">
  <h2>Envelopes for November</h2>
  <p class="hint">“Spent” is the sum of the transactions in that envelope — never typed in by hand.</p>
  ${state.categories
    .map((c) => {
      const used = spent[c.id];
      const p = pct(used, c.planned);
      const left = c.planned - used;
      return `<div class="bill-row" style="align-items:center">
  <span class="bill-name">${escape(c.name)}</span>
  <form class="plan-form" data-plan-form="${c.id}">
    <label for="plan-${c.id}">Planned ($)</label>
    <span class="plan-controls"><input id="plan-${c.id}" name="planned" type="number" min="0" step="1" value="${c.planned}" required><button type="submit" class="button-small">Save</button></span>
  </form>
  <span class="bar-track" style="flex:1 1 140px"><span class="bar-fill ${barClass(used, c.planned)}" style="display:block;width:${Math.min(p, 100)}%"></span></span>
  <span class="bill-amount" style="min-width:170px;text-align:right">${money(used)} spent · ${left >= 0 ? money(left) + ' left' : money(-left) + ' over'}</span>
</div>`;
    })
    .join('')}
</div>
<div class="card section">
  <h2>How the Marlowe household plans</h2>
  <ul class="tip-list">
    <li><strong>Pay yourself first:</strong> the $1,200 savings transfer leaves on the 1st, before anything else can claim it.</li>
    <li><strong>Envelopes, not willpower:</strong> groceries get $720 and no more — when the envelope is empty, the household cooks from the cupboard.</li>
    <li><strong>A buffer on purpose:</strong> $290 sits unspent for the thing nobody saw coming, so a surprise never becomes debt.</li>
    <li><strong>Review on the 28th:</strong> with two days left, utilities at 92% is the only envelope to watch — the phones and the power are already paid, so it should hold.</li>
  </ul>
</div>`;
}

export function billsPage() {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) => `<div class="bill-row">
  <span class="bill-name">${escape(b.name)}</span>
  <span class="bill-due">due ${escape(b.due)}</span>
  <span class="bill-amount">${money(b.amount)}</span>
  <span class="tag ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span>
  <button type="button" class="button-small ${b.paid ? 'button-ghost' : ''}" data-toggle-bill="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
</div>`;
  return `<p class="kicker">Nothing slips through</p>
<h1>Bills &amp; recurring</h1>
<p class="lede">${paid.length} of ${state.bills.length} bills paid this month (${money(paidTotal)}), ${money(unpaidTotal)} still to go. Tick each one off as it leaves the account.</p>
<div class="grid grid-2">
  <div class="card"><h2>Due</h2><p class="hint">${unpaid.length} bill${unpaid.length === 1 ? '' : 's'} waiting.</p>
  ${unpaid.map(row).join('') || '<p class="empty-note">Nothing due — everything is paid.</p>'}</div>
  <div class="card"><h2>Paid</h2><p class="hint">${paid.length} bill${paid.length === 1 ? '' : 's'} settled in November.</p>
  ${paid.map(row).join('') || '<p class="empty-note">Nothing paid yet this month.</p>'}</div>
</div>
<div class="card section">
  <h2>Add a recurring bill</h2>
  <p class="hint">A new subscription or a yearly bill split monthly — add it and it joins the list.</p>
  <form id="bill-form" class="inline-form">
    <div class="field"><label for="bill-name">Bill</label><input id="bill-name" name="name" type="text" placeholder="e.g. Water filter service" maxlength="80" required></div>
    <div class="field"><label for="bill-amount">Amount ($)</label><input id="bill-amount" name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
    <div class="field"><label for="bill-due">Due</label><input id="bill-due" name="due" type="text" placeholder="e.g. 15 Dec" maxlength="20" required></div>
    <button type="submit">Add bill</button>
  </form>
</div>`;
}

export function reportsPage() {
  const spent = spentByCategory();
  const income = totalIncome();
  const total = totalSpent();
  const slices = state.categories
    .map((c) => ({ name: c.name, amount: spent[c.id], color: c.color }))
    .filter((s) => s.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  const top = slices[0];
  const utilities = state.categories.find((c) => c.id === 'utilities');
  const utilPct = pct(spent.utilities, utilities.planned);
  const dailyAvg = Math.round(total / state.household.dayOfMonth);
  const projected = total + dailyAvg * (state.household.daysInMonth - state.household.dayOfMonth);
  const savingsRate = pct(spent.savings, income);
  const history = state.history.map((h) => (h.month === 'Nov' ? { ...h, spent: total } : h));

  return `<p class="kicker">Six months, one story</p>
<h1>Reports</h1>
<p class="lede">November is the household's steadiest month in half a year: spending is down while income held, and the savings rate is the best since June.</p>
<div class="card">
  <h2>Income vs spending, June–November</h2>
  <p class="hint">Teal is money in, amber is money out. November's spending is the lowest of the six months.</p>
  <div class="chart-wrap">${monthlyBars(history)}</div>
  <p class="legend"><span><i style="background:#0e5f56"></i>Income</span><span><i style="background:#e8a33d"></i>Spending</span></p>
</div>
<div class="grid grid-2 section">
  <div class="card">
    <h2>Where November went</h2>
    <p class="hint">Share of the ${money(total)} spent so far.</p>
    <div class="donut-side">${spendingDonut(slices)}
    <ul class="donut-legend">${slices.map((s) => `<li><i style="background:${s.color}"></i>${escape(s.name)} — ${money(s.amount)} (${pct(s.amount, total)}%)</li>`).join('')}</ul></div>
  </div>
  <div class="card">
    <h2>What the numbers say</h2>
    <div class="insight"><strong>Biggest envelope: ${escape(top.name)} (${money(top.amount)})</strong>Rent is fixed and already paid — the month's shape is set on the 1st, which is why the rest of the plan can be calm about it.</div>
    <div class="insight"><strong>Watch utilities: ${utilPct}% of its envelope</strong>The phones and the power are in, but two days remain. If the heating runs hard this weekend, move the difference out of the buffer, not the groceries.</div>
    <div class="insight"><strong>Projected month-end: ${money(projected)}</strong>At ${money(dailyAvg)} a day, November should close about ${money(income - projected)} under income — the household's best finish since June.</div>
    <div class="insight"><strong>Savings rate: ${savingsRate}%</strong>Above the 15% target. At this pace the emergency fund reaches its $9,000 goal in about four months.</div>
  </div>
</div>
<div class="card section">
  <h2>Three habits that keep this household ahead</h2>
  <ul class="tip-list">
    <li><strong>Shop once a week, same day.</strong> Four GreenMart shops totalling ${money(spent.groceries)} — the weekly rhythm is what keeps groceries inside ${money(state.categories.find((c) => c.id === 'groceries').planned)}.</li>
    <li><strong>Automate the good decisions.</strong> Savings, rent and insurance all leave without anyone remembering. The only bills left to think about are the small ones.</li>
    <li><strong>Keep a buffer, not a guilt trip.</strong> The $290 buffer exists so a vet visit or a school trip is a line in the budget, not a crisis.</li>
  </ul>
</div>`;
}

export function missing() {
  return `<h1>Not found</h1><p class="lede">There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
