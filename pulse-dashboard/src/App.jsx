// src/App.jsx
// Root component — wires together Sidebar, pages, and theme

import { useState } from 'react';
import { useTheme } from './hooks/useTheme';

import Sidebar       from './components/Sidebar';
import StatCard      from './components/StatCard';
import RevenueChart  from './components/RevenueChart';
import UserChart     from './components/UserChart';
import PLTable, { exportCSV } from './components/PLTable';
import DateRangePicker from './components/DateRangePicker';

import {
  statCards, months,
  rev2026, dau,
} from './data/mockData';

import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

// Overview mini charts data
const overviewData = months.slice(0, 5).map((m, i) => ({
  month: m, revenue: rev2026[i], target: [620,650,720,800,870][i],
}));
const overviewDAU = dau.slice(0, 30);

const tooltipStyle = {
  background: 'var(--bg2)', border: '1px solid var(--border)',
  borderRadius: 8, fontSize: 12, color: 'var(--text)',
};

export default function App() {
  const { isDark, toggle } = useTheme();
  const [page, setPage] = useState('dashboard');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        isDark={isDark}
        onToggleTheme={toggle}
      />

      <main style={{ flex: 1, overflowY: 'auto', padding: 28 }}>

        {/* ─── DASHBOARD ─── */}
        {page === 'dashboard' && (
          <div>
            <PageHeader
              title="Overview"
              sub="May 2026 · Updated just now"
              right={<LiveBadge />}
            />

            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
              {statCards.map(c => <StatCard key={c.label} {...c} />)}
            </div>

            {/* Revenue trend */}
            <ChartCard title="Revenue trend" sub="Monthly · Jan–May 2026" full style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
                <LegDot color="#f59e0b" label="Revenue" />
                <LegDot color="#10b981" label="Target" dashed />
              </div>
              <ResponsiveContainer width="100%" height={210}>
                <LineChart data={overviewData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `$${v}K`} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={v => `$${v}K`} contentStyle={tooltipStyle} />
                  <Line dataKey="revenue" name="Revenue" stroke="#f59e0b" strokeWidth={2}
                    dot={{ r: 4, fill: '#f59e0b' }} activeDot={{ r: 5 }} />
                  <Line dataKey="target" name="Target" stroke="#10b981" strokeWidth={1.5}
                    strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Mini charts row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <ChartCard title="Revenue by category" sub="Current month">
                <ResponsiveContainer width="100%" height={175}>
                  <BarChart data={[{n:'SaaS',v:420},{n:'Services',v:280},{n:'Licenses',v:147}]}
                    margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                    <XAxis dataKey="n" tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={v => `$${v}K`} tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={v => `$${v}K`} contentStyle={tooltipStyle} />
                    <Bar dataKey="v" name="Revenue" radius={[6,6,0,0]}
                      fill="#f59e0b"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="User growth" sub="Daily active users — last 30 days">
                <ResponsiveContainer width="100%" height={175}>
                  <AreaChart data={overviewDAU} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="dauGradOv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 10 }}
                      axisLine={false} tickLine={false} interval={6} />
                    <YAxis tickFormatter={v => `${(v/1000).toFixed(0)}K`}
                      tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={v => [v.toLocaleString(), 'DAU']} contentStyle={tooltipStyle} />
                    <Area dataKey="users" stroke="#3b82f6" strokeWidth={2}
                      fill="url(#dauGradOv)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* ─── REVENUE ─── */}
        {page === 'revenue' && (
          <div>
            <PageHeader title="Revenue Analytics" sub="Detailed breakdown by period and product" />
            <DateRangePicker />
            <RevenueChart />
          </div>
        )}

        {/* ─── USERS ─── */}
        {page === 'users' && (
          <div>
            <PageHeader title="User Analytics" sub="Engagement, growth, and plan distribution" />
            <UserChart />
          </div>
        )}

        {/* ─── P&L ─── */}
        {page === 'pl' && (
          <div>
            <PageHeader
              title="P&L Report"
              sub="Income vs Expenses · FY 2026"
              right={
                <button onClick={exportCSV} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '9px 18px', background: '#f59e0b', color: '#000',
                  border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 700,
                  cursor: 'pointer', fontFamily: 'var(--font)', letterSpacing: '0.02em',
                }}>
                  <DownloadIcon /> Export CSV
                </button>
              }
            />
            <PLTable />
          </div>
        )}

      </main>
    </div>
  );
}

/* ── Shared UI helpers ── */

function PageHeader({ title, sub, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>{title}</div>
        <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginTop: 3 }}>{sub}</div>
      </div>
      {right}
    </div>
  );
}

function LiveBadge() {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '5px 12px', background: 'rgba(245,158,11,0.1)',
      border: '1px solid rgba(245,158,11,0.25)', borderRadius: 20,
      fontSize: 11, color: '#fbbf24', fontFamily: 'var(--mono)' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b',
        display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
      Live
    </div>
  );
}

function ChartCard({ title, sub, children, full, style }) {
  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 12, padding: 20,
      gridColumn: full ? '1 / -1' : undefined,
      ...style,
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 14 }}>{sub}</div>
      {children}
    </div>
  );
}

function LegDot({ color, label, dashed }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6,
      fontSize: 11, color: 'var(--text2)', fontFamily: 'var(--mono)' }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color, opacity: dashed ? 0.7 : 1 }} />
      {label}
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
