import React from 'react';

const CATEGORIES = [
  { label: 'All', icon: '🏙' },
  { label: 'Food', icon: '🍽' },
  { label: 'Retail', icon: '🛍' },
  { label: 'Services', icon: '🔧' },
  { label: 'Health', icon: '⚕' },
  { label: 'Entertainment', icon: '🎭' },
  { label: 'Accommodation', icon: '🏨' },
];

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {CATEGORIES.map(({ label, icon }) => {
        const active = selected === label || (label === 'All' && !selected);
        return (
          <button
            key={label}
            onClick={() => onChange(label === 'All' ? '' : label)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-1 ${
              active
                ? 'bg-navy-500 text-white border-navy-500 shadow-sm'
                : 'bg-white text-gray-700 border-gray-300 hover:border-navy-400 hover:text-navy-600'
            }`}
            aria-pressed={active}
          >
            <span aria-hidden="true">{icon}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
