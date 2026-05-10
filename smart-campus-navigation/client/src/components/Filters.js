import React from 'react';

export const LOCATION_CATEGORIES = [
  { value: 'academic', label: 'Academic' },
  { value: 'food', label: 'Food' },
  { value: 'hostel', label: 'Hostel' },
  { value: 'medical', label: 'Medical' },
];

/**
 * Category filter for campus locations.
 * @param {string} [props.value] - selected category value, or '' for "All"
 * @param {(value: string) => void} [props.onChange]
 * @param {string} [props.label]
 * @param {string} [props.id] - for label association / a11y
 */
export default function Filters({
  value = '',
  onChange,
  label = 'Category',
  id = 'location-category-filter',
}) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        aria-label={`${label} filter`}
      >
        <option value="">All</option>
        {LOCATION_CATEGORIES.map(({ value: v, label: lbl }) => (
          <option key={v} value={v}>
            {lbl}
          </option>
        ))}
      </select>
    </div>
  );
}
