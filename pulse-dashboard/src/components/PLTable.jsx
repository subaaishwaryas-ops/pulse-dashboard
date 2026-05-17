// src/components/PLTable.jsx
// P&L report: Income vs Expenses bar chart + Net Profit overlay + exportable table

import {
  ComposedChart, Bar, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { months, plRows } from '../data/mockData';

// Build chart data from plRows
const chartData = plRows.map(r => ({
  month:    r.month.split(' ')[0],
  revenue:  r.revenue,
  expenses: r.expenses,
  profit:   r.profit,
}));

const tooltipStyle = {
  background:   'var(--bg2)',
  border:       '1px solid var(--border)',
  borderRadius: 8,
  fontSize:     12,
  color:        'var(--text)',
};

/* Export table rows as CSV and trigger download */
export function exportCSV() {
  const header = ['Month', 'Revenue', 'Expenses', 'Gross Profit', 'Net Margin'];
  const rows = plRows.map(r => [
    r.month,
    `$${r.revenue}K`,
    `$${r.expenses}K`,
    `$${r.profit}K`,
    `${r.margin}%`,
  ]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'pulse_pl_report_2026.csv';
  a.click();
}

export default function PLTable() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {[
          { label: 'Total Revenue',  value: '$3.50M', color: '#fbbf24' },
          { label: 'Total Expenses', value: '$2.34M', color: '#f43f5e' },
          { label: 'Net Profit',     value: '$1.16M', color: '#10b981' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 12, padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)',
              letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Composed chart */}
      <div style={card}>
        <div style={cardTitle}>Income vs Expenses · with Net Profit overlay</div>
        <div style={cardSub}>Monthly · Jan–May 2026</div>
        <div style={{ display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
          <LegendDot color="#f59e0b" label="Revenue" />
          <LegendDot color="#f43f5e" label="Expenses" />
          <LegendDot color="#10b981" label="Net Profit" line />
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10 }}
              axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tickFormatter={v => `$${v}K`}
              tick={{ fill: 'var(--text3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tickFormatter={v => `$${v}K`}
              tick={{ fill: '#10b981', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={v => `$${v}K`} contentStyle={tooltipStyle} />
            <Bar yAxisId="left" dataKey="revenue"  name="Revenue"  fill="rgba(245,158,11,0.80)" radius={[5,5,0,0]} />
            <Bar yAxisId="left" dataKey="expenses" name="Expenses" fill="rgba(244,63,94,0.70)"  radius={[5,5,0,0]} />
            <Line yAxisId="right" dataKey="profit" name="Net Profit" type="monotone"
              stroke="#10b981" strokeWidth={2.5} strokeDasharray="5 5"
              dot={{ r: 5, fill: '#10b981' }} activeDot={{ r: 6 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed table */}
      <div style={card}>
        <div style={cardTitle}>Detailed P&amp;L breakdown</div>
        <div style={cardSub}>Monthly figures in USD</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, marginTop: 10 }}>
          <thead>
            <tr>
              {['Month','Revenue','Expenses','Gross Profit','Net Margin'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 10,
                  color: 'var(--text3)', fontFamily: 'var(--mono)', letterSpacing: '0.08em',
                  textTransform: 'uppercase', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plRows.map(r => (
              <tr key={r.month} style={{ cursor: 'default' }}>
                <td style={{ ...td, color: 'var(--text)', fontWeight: 500 }}>{r.month}</td>
                <td style={{ ...td, color: '#f59e0b' }}>${r.revenue}K</td>
                <td style={{ ...td, color: '#f43f5e' }}>${r.expenses}K</td>
                <td style={{ ...td, color: '#10b981' }}>${r.profit}K</td>
                <td style={td}>
                  <span style={{ fontSize: 11, padding: '2px 9px', borderRadius: 10,
                    background: 'rgba(16,185,129,0.10)', color: '#10b981' }}>
                    {r.margin}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

const card = {
  background: 'var(--bg2)', border: '1px solid var(--border)',
  borderRadius: 12, padding: 20,
};
const cardTitle = { fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 };
const cardSub   = { fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginBottom: 14 };
const td = {
  padding: '11px 12px', color: 'var(--text2)',
  borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)',
};

function LegendDot({ color, label, line }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11,
      color: 'var(--text2)', fontFamily: 'var(--mono)' }}>
      <div style={{ width: line ? 18 : 10, height: line ? 2 : 10,
        borderRadius: line ? 1 : 2, background: color }} />
      {label}
    </div>
  );
}
