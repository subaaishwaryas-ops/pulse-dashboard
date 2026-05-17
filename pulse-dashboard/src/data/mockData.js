// src/data/mockData.js
// Swap this out with real API calls for Version B, or CSV parsing for Version C

export const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export const statCards = [
  { label: 'Total Revenue',  value: '$847K', change: '+12.4%', trend: 'up',   accent: 'amber'  },
  { label: 'Active Users',   value: '24,391',change: '+8.1%',  trend: 'up',   accent: 'green'  },
  { label: 'New Signups',    value: '1,842', change: '+3.7%',  trend: 'up',   accent: 'blue'   },
  { label: 'Churn Rate',     value: '2.3%',  change: '-0.4%',  trend: 'down', accent: 'purple' },
];

export const rev2026 = [580,620,695,760,847,910,875,930,980,1020,1090,1140];
export const rev2025 = [420,460,510,540,590,610,640,680,710,740,780,820];
export const saas     = [300,330,360,400,420,480,460,490,520,550,590,620];
export const services = [180,190,220,240,280,290,270,300,310,320,340,360];
export const licenses = [100,100,115,120,147,140,145,140,150,150,160,160];

export const dau = Array.from({ length: 30 }, (_, i) =>
  ({ day: i + 1, users: Math.round(18000 + i * 200 + Math.sin(i) * 400) })
);

export const planDistribution = [
  { name: 'Free',       value: 52, color: '#4b5563' },
  { name: 'Pro',        value: 34, color: '#f59e0b' },
  { name: 'Enterprise', value: 14, color: '#8b5cf6' },
];

export const topUsers = [
  { rank: 1,  name: 'sarah.chen',   plan: 'Enterprise', events: 4280, pct: 92 },
  { rank: 2,  name: 'm.rodriguez',  plan: 'Pro',        events: 3840, pct: 83 },
  { rank: 3,  name: 'dev.patel',    plan: 'Enterprise', events: 3510, pct: 76 },
  { rank: 4,  name: 'jessica.wu',   plan: 'Pro',        events: 3190, pct: 69 },
  { rank: 5,  name: 'alex.kim',     plan: 'Pro',        events: 2980, pct: 64 },
  { rank: 6,  name: 'raj.singh',    plan: 'Enterprise', events: 2740, pct: 59 },
  { rank: 7,  name: 'lucy.brown',   plan: 'Pro',        events: 2510, pct: 54 },
  { rank: 8,  name: 'omar.ali',     plan: 'Free',       events: 2200, pct: 47 },
  { rank: 9,  name: 'priya.n',      plan: 'Pro',        events: 1980, pct: 43 },
  { rank: 10, name: 'hans.m',       plan: 'Free',       events: 1740, pct: 37 },
];

export const plRevenue  = [580, 620, 695, 760, 847];
export const plExpenses = [390, 420, 465, 510, 560];

export const plRows = plRevenue.map((r, i) => ({
  month:    months[i] + ' 2026',
  revenue:  r,
  expenses: plExpenses[i],
  profit:   r - plExpenses[i],
  margin:   Math.round(((r - plExpenses[i]) / r) * 100),
}));
