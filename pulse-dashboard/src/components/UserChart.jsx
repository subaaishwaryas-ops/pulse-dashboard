// src/components/UserChart.jsx
// Area chart (DAU over time) + Pie chart (plan distribution) using Recharts

import {
  AreaChart, Area,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { dau, planDistribution } from '../data/mockData';

const tooltipStyle = {
  background:   'var(--bg2)',
  border:       '1px solid var(--border)',
  borderRadius: 8,
  fontSize:     12,
  color:        'var(--text)',
};

function fmtK(v) { return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v; }

/* Custom label for pie slices */
function PieLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) {
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central"
      fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export default function UserChart() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Area chart — DAU */}
      <div style={card}>
        <div style={cardTitle}>Daily active users</div>
        <div style={cardSub}>30-day rolling window</div>
        <ResponsiveContainer width="100%" height={210}>
          <AreaChart data={dau} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="dauGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" tick={{ fill: 'var(--text3)', fontSize: 10 }}
              axisLine={false} tickLine={false} interval={4} />
            <YAxis tickFormatter={fmtK} tick={{ fill: 'var(--text3)', fontSize: 10 }}
              axisLine={false} tickLine={false} />
            <Tooltip formatter={v => [v.toLocaleString(), 'DAU']} contentStyle={tooltipStyle} />
            <Area dataKey="users" name="DAU" type="monotone"
              stroke="#f59e0b" strokeWidth={2}
              fill="url(#dauGrad)" dot={false} activeDot={{ r: 4, fill: '#f59e0b' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Two-column row: Pie + table */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* Pie chart — plan distribution */}
        <div style={card}>
          <div style={cardTitle}>Plan distribution</div>
          <div style={cardSub}>Active subscribers by tier</div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
            {planDistribution.map(p => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 5,
                fontSize: 11, color: 'var(--text2)', fontFamily: 'var(--mono)' }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: p.color }} />
                {p.name} — {p.value}%
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={planDistribution} cx="50%" cy="50%"
                innerRadius={50} outerRadius={80}
                dataKey="value" labelLine={false} label={PieLabel}>
                {planDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, 'Share']} contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top 10 users table — imported from PLTable for reuse */}
        <UserTable />
      </div>

    </div>
  );
}

/* Top users table (inline for this page) */
import { topUsers } from '../data/mockData';

const PLAN_COLOR = { Enterprise: '#8b5cf6', Pro: '#f59e0b', Free: '#5a6880' };

function UserTable() {
  return (
    <div style={{ ...card, overflow: 'auto' }}>
      <div style={cardTitle}>Top 10 users by activity</div>
      <div style={cardSub}>Events tracked this month</div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead>
          <tr>
            {['#','User','Plan','Activity'].map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '6px 10px', fontSize: 10,
                color: 'var(--text3)', fontFamily: 'var(--mono)', letterSpacing: '0.08em',
                textTransform: 'uppercase', borderBottom: '1px solid var(--border)',
                fontWeight: 500 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {topUsers.map(u => (
            <tr key={u.rank}>
              <td style={td}>
                <div style={{ width: 20, height: 20, borderRadius: '50%',
                  background: 'var(--bg4)', display: 'inline-flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 10, color: 'var(--text3)', fontWeight: 600 }}>
                  {u.rank}
                </div>
              </td>
              <td style={{ ...td, color: 'var(--text)', fontWeight: 500 }}>{u.name}</td>
              <td style={td}>
                <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 10,
                  background: PLAN_COLOR[u.plan] + '22', color: PLAN_COLOR[u.plan] }}>
                  {u.plan}
                </span>
              </td>
              <td style={td}>
                <div style={{ color: 'var(--text)' }}>{u.events.toLocaleString()}</div>
                <div style={{ height: 4, borderRadius: 2, background: 'var(--bg4)', marginTop: 4 }}>
                  <div style={{ height: '100%', borderRadius: 2,
                    background: '#f59e0b', width: `${u.pct}%` }} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Shared styles */
const card = {
  background: 'var(--bg2)', border: '1px solid var(--border)',
  borderRadius: 12, padding: 20,
};
const cardTitle = { fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 };
const cardSub   = { fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 14 };
const td = {
  padding: '10px 10px', color: 'var(--text2)',
  borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)',
};
