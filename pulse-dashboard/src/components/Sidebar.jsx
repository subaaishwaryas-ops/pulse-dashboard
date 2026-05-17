// src/components/Sidebar.jsx
// Navigation sidebar with page links and theme toggle

import ThemeToggle from './ThemeToggle';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', group: 'Overview',   icon: LayoutIcon    },
  { id: 'revenue',   label: 'Revenue',   group: 'Analytics',  icon: ChartLineIcon },
  { id: 'users',     label: 'Users',     group: 'Analytics',  icon: UsersIcon     },
  { id: 'pl',        label: 'P&L Report',group: 'Finance',    icon: ReceiptIcon   },
];

export default function Sidebar({ activePage, onNavigate, isDark, onToggleTheme }) {
  let lastGroup = null;

  return (
    <aside style={{
      width:       220,
      minWidth:    220,
      background:  'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display:     'flex',
      flexDirection:'column',
      height:      '100vh',
      position:    'sticky',
      top:         0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, background: '#f59e0b', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <BarChartIcon />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text)' }}>
            PULSE
          </div>
          <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)', letterSpacing: '0.08em' }}>
            BI Dashboard
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 0', flex: 1 }}>
        {NAV.map(item => {
          const showGroup = item.group !== lastGroup;
          lastGroup = item.group;
          const isActive = activePage === item.id;
          const Icon = item.icon;

          return (
            <div key={item.id}>
              {showGroup && (
                <div style={{ padding: '12px 12px 4px', fontSize: 9, fontWeight: 600,
                  color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {item.group}
                </div>
              )}
              <div
                onClick={() => onNavigate(item.id)}
                style={{
                  display:    'flex',
                  alignItems: 'center',
                  gap:        10,
                  padding:    '9px 16px',
                  cursor:     'pointer',
                  fontSize:   13,
                  color:      isActive ? '#fbbf24' : 'var(--text2)',
                  background: isActive ? 'rgba(245,158,11,0.12)' : 'transparent',
                  borderLeft: isActive ? '3px solid #f59e0b' : '3px solid transparent',
                  transition: 'all 0.15s',
                  userSelect: 'none',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'var(--bg3)'; e.currentTarget.style.color = 'var(--text)'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; }}}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </aside>
  );
}

/* ── Inline SVG icons ── */
function BarChartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="7" width="3" height="6" fill="#000" rx="1"/>
      <rect x="5.5" y="4" width="3" height="9" fill="#000" rx="1"/>
      <rect x="10" y="1" width="3" height="12" fill="#000" rx="1"/>
    </svg>
  );
}

function LayoutIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>
      <line x1="9" y1="21" x2="9" y2="9"/>
    </svg>
  );
}

function ChartLineIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  );
}

function UsersIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

function ReceiptIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/>
      <line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/>
      <line x1="8" y1="17" x2="12" y2="17"/>
    </svg>
  );
}
