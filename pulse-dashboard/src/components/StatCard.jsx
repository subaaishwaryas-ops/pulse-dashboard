// src/components/StatCard.jsx
// Displays a single KPI metric with value, label, and trend arrow

export default function StatCard({ label, value, change, trend, accent }) {
  const accentColors = {
    amber:  '#f59e0b',
    green:  '#10b981',
    blue:   '#3b82f6',
    purple: '#8b5cf6',
  };
  const color = accentColors[accent] || '#f59e0b';
  const isUp  = trend === 'up';

  return (
    <div style={{
      background:   'var(--bg2)',
      border:       '1px solid var(--border)',
      borderRadius: 12,
      padding:      '20px',
      position:     'relative',
      overflow:     'hidden',
    }}>
      {/* Corner accent */}
      <div style={{
        position:     'absolute',
        top: 0, right: 0,
        width:        70,
        height:       70,
        borderRadius: '0 12px 0 70px',
        background:   color,
        opacity:      0.08,
        pointerEvents:'none',
      }} />

      <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)',
        letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
        {label}
      </div>

      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}>
        {value}
      </div>

      <div style={{
        display:    'flex',
        alignItems: 'center',
        gap:        4,
        marginTop:  8,
        fontSize:   12,
        fontFamily: 'var(--mono)',
        color:      isUp ? '#10b981' : '#f43f5e',
      }}>
        {/* Arrow icon */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {isUp
            ? <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>
            : <><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></>
          }
        </svg>
        {change} vs last month
      </div>
    </div>
  );
}
