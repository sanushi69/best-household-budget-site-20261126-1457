// HomeLedger seed data: the Marlowe household's November 2026 budget.
// One coherent household — Maya and Tom Marlowe, two children (Leo, 9 and
// June, 6), one dog (Biscuit) — renting in Maple Court. Every figure below
// is the household's real starting position; the user edits it from the site
// and changes are kept in the browser's local storage (see store.js).

export const HOUSEHOLD = {
  name: 'The Marlowe household',
  members: 'Maya & Tom, Leo (9), June (6), and Biscuit the dog',
  home: 'Renting a three-bedroom flat in Maple Court',
  month: 'November 2026',
  monthLabel: 'November 2026',
  dayOfMonth: 28,
  daysInMonth: 30,
};

export const INCOME = [
  { source: "Maya's salary — Riverside Clinic", amount: 4200, when: '1 Nov' },
  { source: "Tom's salary — Northgate Logistics", amount: 2450, when: '1 Nov' },
  { source: 'Tom’s weekend freelance — delivery routes', amount: 200, when: '15 Nov' },
];

// Planned monthly envelope per category. Planned totals equal income ($6,850),
// so every dollar has a job before the month starts.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', planned: 1950, color: '#0e5f56' },
  { id: 'groceries', name: 'Groceries', planned: 720, color: '#6f9e5a' },
  { id: 'utilities', name: 'Utilities', planned: 420, color: '#e8a33d' },
  { id: 'transport', name: 'Transport', planned: 480, color: '#4a7fa5' },
  { id: 'dining', name: 'Dining out', planned: 260, color: '#cf5b3f' },
  { id: 'kids', name: 'Kids & school', planned: 340, color: '#8a6fb8' },
  { id: 'health', name: 'Health', planned: 220, color: '#3f9e8a' },
  { id: 'entertainment', name: 'Entertainment', planned: 180, color: '#c98a3f' },
  { id: 'clothing', name: 'Clothing', planned: 150, color: '#7a6a53' },
  { id: 'savings', name: 'Savings', planned: 1200, color: '#2e7d4f' },
  { id: 'home', name: 'Home & garden', planned: 240, color: '#5a7d5a' },
  { id: 'pets', name: 'Pets', planned: 250, color: '#a55a7d' },
  { id: 'giving', name: 'Giving', planned: 150, color: '#b3382a' },
  { id: 'buffer', name: 'Buffer', planned: 290, color: '#8a8a7a' },
];

// November spending so far, in the order it happened. Spent per category is
// always the sum of these rows, so the planner and the reports can never
// disagree with the transaction list.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Rent — Maple Court Apartments', category: 'housing', amount: 1950 },
  { id: 't02', date: '2026-11-01', description: 'Auto-transfer to emergency fund', category: 'savings', amount: 1200 },
  { id: 't03', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: 142 },
  { id: 't04', date: '2026-11-03', description: 'Fuel — Shell, Northgate', category: 'transport', amount: 48 },
  { id: 't05', date: '2026-11-04', description: 'Electricity bill — City Power', category: 'utilities', amount: 132 },
  { id: 't06', date: '2026-11-05', description: 'Internet — Fibre 200', category: 'utilities', amount: 79 },
  { id: 't07', date: '2026-11-06', description: 'GreenMart weekly shop', category: 'groceries', amount: 98 },
  { id: 't08', date: '2026-11-07', description: 'Bus passes — Maya & Tom', category: 'transport', amount: 96 },
  { id: 't09', date: '2026-11-07', description: 'Screws, paint & light bulbs — HandyHome', category: 'home', amount: 46 },
  { id: 't10', date: '2026-11-08', description: 'Cinema — Leo & June, Saturday matinee', category: 'entertainment', amount: 42 },
  { id: 't11', date: '2026-11-09', description: 'Pharmacy — June’s cough syrup', category: 'health', amount: 36 },
  { id: 't12', date: '2026-11-10', description: 'Takeaway pizza — Friday treat', category: 'dining', amount: 28 },
  { id: 't13', date: '2026-11-11', description: 'School lunches — Leo & June', category: 'kids', amount: 64 },
  { id: 't14', date: '2026-11-12', description: 'Water bill — City Water', category: 'utilities', amount: 64 },
  { id: 't15', date: '2026-11-13', description: 'Vet check — Biscuit’s annual visit', category: 'pets', amount: 85 },
  { id: 't16', date: '2026-11-14', description: 'GreenMart weekly shop', category: 'groceries', amount: 121 },
  { id: 't17', date: '2026-11-15', description: 'Dinner out — The Copper Kettle', category: 'dining', amount: 64 },
  { id: 't18', date: '2026-11-16', description: 'Fuel — Shell, Northgate', category: 'transport', amount: 52 },
  { id: 't19', date: '2026-11-17', description: 'Winter shoes — Leo', category: 'clothing', amount: 58 },
  { id: 't20', date: '2026-11-18', description: 'Dentist check-up — Maya', category: 'health', amount: 94 },
  { id: 't21', date: '2026-11-19', description: 'Streaming — family plan', category: 'entertainment', amount: 16 },
  { id: 't22', date: '2026-11-19', description: 'Garden centre — winter bulbs & soil', category: 'home', amount: 52 },
  { id: 't23', date: '2026-11-20', description: 'GreenMart weekly shop', category: 'groceries', amount: 104 },
  { id: 't24', date: '2026-11-21', description: 'Mobile phones — Maya & Tom', category: 'utilities', amount: 110 },
  { id: 't25', date: '2026-11-22', description: 'Car wash & city parking', category: 'transport', amount: 38 },
  { id: 't26', date: '2026-11-23', description: 'Takeaway — noodles, late shift', category: 'dining', amount: 34 },
  { id: 't27', date: '2026-11-24', description: 'School trip — Leo, science museum', category: 'kids', amount: 72 },
  { id: 't28', date: '2026-11-25', description: 'Car insurance — monthly premium', category: 'transport', amount: 186 },
  { id: 't29', date: '2026-11-26', description: 'GreenMart weekly shop', category: 'groceries', amount: 87 },
  { id: 't30', date: '2026-11-27', description: 'Donation — Riverside food bank', category: 'giving', amount: 150 },
  { id: 't31', date: '2026-11-28', description: 'Dog food & treats — Biscuit', category: 'pets', amount: 64 },
];

// Recurring bills. `paid` is this month's status; the Bills page lets the
// household tick each one off as it is paid.
export const BILLS = [
  { id: 'b01', name: 'Rent — Maple Court Apartments', amount: 1950, due: '1 Nov', paid: true },
  { id: 'b02', name: 'Internet — Fibre 200', amount: 79, due: '5 Nov', paid: true },
  { id: 'b03', name: 'Streaming — family plan', amount: 16, due: '9 Nov', paid: true },
  { id: 'b04', name: 'Electricity — City Power', amount: 132, due: '12 Nov', paid: true },
  { id: 'b05', name: 'Water — City Water', amount: 64, due: '18 Nov', paid: true },
  { id: 'b06', name: 'Mobile phones — Maya & Tom', amount: 110, due: '21 Nov', paid: true },
  { id: 'b07', name: 'Car insurance — monthly premium', amount: 186, due: '25 Nov', paid: true },
  { id: 'b08', name: 'Gym — Riverside Fitness', amount: 58, due: '28 Nov', paid: false },
  { id: 'b09', name: 'School lunches — December', amount: 64, due: '1 Dec', paid: false },
  { id: 'b10', name: 'Internet — Fibre 200 (December)', amount: 79, due: '5 Dec', paid: false },
];

// Savings goals the household is working toward.
export const GOALS = [
  { id: 'g01', name: 'Emergency fund', target: 9000, saved: 6420, note: 'Six months of essentials, for the month nobody plans.' },
  { id: 'g02', name: 'Summer holiday — July', target: 2400, saved: 1150, note: 'A week by the coast, train tickets included.' },
  { id: 'g03', name: 'Next car', target: 12000, saved: 3800, note: 'Replace the 2014 hatchback before it gives up.' },
];

// June–November, for the six-month trend on the Reports page.
export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 6650, spent: 5980 },
  { month: 'Jul', income: 6850, spent: 6310 },
  { month: 'Aug', income: 6650, spent: 6440 },
  { month: 'Sep', income: 6850, spent: 5890 },
  { month: 'Oct', income: 6850, spent: 6120 },
  { month: 'Nov', income: 6850, spent: 5412 },
];
