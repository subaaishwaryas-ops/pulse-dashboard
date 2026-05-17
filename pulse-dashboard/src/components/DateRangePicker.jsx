// src/components/DateRangePicker.jsx
// Filter buttons for selecting time period
// To connect real data: pass an onRangeChange prop and fetch data based on selected range

import { useState } from 'react';

const RANGES = [
  { label: '7 days',    value: '7d'  },
  { label: '30 days',   value: '30d' },
  { label: '90 days',   value: '90d' },
  { label: '12 months', value: '1y'  },
];

export default function DateRangePicker({ onRangeChange }) {
  const [active, setActive] = useState('7d');

  function handleSelect(value) {
    setActive(value);
    if (onRangeChange) onRangeChange(value);
    // TODO (Version B): fetch data from API with selected range
    // e.g. fetch(`/api/revenue?range=${value}`).then(...)
  }

  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
      {RANGES.map(r => (
        <button
          key={r.value}
          onClick={() => handleSelect(r.value)}
          style={{
            padding:      '6px 16px',
            border:       '1px solid var(--border2)',
            borderRadius: 20,
            fontSize:     11,
            cursor:       'pointer',
            fontFamily:   'var(--font)',
            transition:   'all 0.15s',
            background:   active === r.value ? '#f59e0b' : 'transparent',
            borderColor:  active === r.value ? '#f59e0b' : 'var(--border2)',
            color:        active === r.value ? '#000'    : 'var(--text2)',
            fontWeight:   active === r.value ? 600       : 400,
          }}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
