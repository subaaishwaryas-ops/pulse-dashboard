// src/components/RevenueChart.jsx
// Line chart (monthly trend) + Bar chart (by category) using Recharts

import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';
import { months, rev2026, rev2025, saas, services, licenses } from '../data/mockData';

// Build monthly dataset
const monthlyData = months.map((m, i) => ({
  month:    m,
  rev2026:  rev2026[i],
  rev2025:  rev2025[i],
  saas:     saas[i],
  services: services[i],
  licenses: licenses[i],
}));

const categoryData = [
  { name: 'SaaS',     value: 420 },
  { name: 'Services', value: 280 },
  { name: 'Licenses', value: 147 },
];

const tooltipStyle = {
  background:   'var(--bg2)',
  border:       '1px solid var(--border)',
  borderRadius: 8,
  fontSize:     12,
  color:        'var(--text)',
};

function fmtK(v) { return v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`; }

export default function RevenueChart() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Line chart — 12-month trend */}
      <div style={card}>
        <div style={cardTitle}>Monthly revenue — 12-month view</div>
        <div style={cardSub}>Gross revenue by calendar month, 2025 vs 2026</div>
        <div style={legendRow}>
          <LegendDot color="#f59e0b" label="2026" />
          <LegendDot color="#4b5563" label="2025" dashed />
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={monthlyData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmtK} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={fmtK} contentStyle={tooltipStyle} />
            <Line dataKey="rev2026" name="2026" stroke="#f59e0b" strokeWidth={2}
              dot={{ r: 3, fill: '#f59e0b' }} activeDot={{ r: 5 }} />
            <Line dataKey="rev2025" name="2025" stroke="#4b5563" strokeWidth={1.5}
              strokeDasharray="5 5" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stacked bar chart — by category */}
      <div style={card}>
        <div style={cardTitle}>Revenue by product / category</div>
        <div style={cardSub}>Stacked monthly — SaaS, Services, Licenses</div>
        <div style={legendRow}>
          <LegendDot color="#f59e0b" label="SaaS" />
          <LegendDot color="#3b82f6" label="Services" />
          <LegendDot color="#8b5cf6" label="Licenses" />
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmtK} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={fmtK} contentStyle={tooltipStyle} />
            <Bar dataKey="saas"     name="SaaS"     stackId="a" fill="#f59e0b" radius={[0,0,0,0]} />
            <Bar dataKey="services" name="Services" stackId="a" fill="#3b82f6" />
            <Bar dataKey="licenses" name="Licenses" stackId="a" fill="#8b5cf6" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

/* ── Shared styles ── */
const card = {
  background:   'var(--bg2)',
  border:       '1px solid var(--border)',
  borderRadius: 12,
  padding:      20,
};
const cardTitle = { fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 };
const cardSub   = { fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 14 };
const legendRow = { display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap' };

function LegendDot({ color, label, dashed }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11,
      color: 'var(--text2)', fontFamily: 'var(--mono)' }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color,
        border: dashed ? `1px dashed ${color}` : 'none', opacity: dashed ? 0.7 : 1 }} />
      {label}
    </div>
  );
}
