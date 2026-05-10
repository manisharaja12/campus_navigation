import React, { useEffect, useMemo, useState } from 'react';

/**
 * Filters `locations` by `name` (case-insensitive) and returns the results via `onResults`.
 */
export default function SearchBar({ locations = [], onResults, placeholder = 'Search locations…' }) {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return locations;

    return locations.filter((loc) => {
      const name = (loc?.name ?? '').toString().toLowerCase();
      return name.includes(query);
    });
  }, [locations, q]);

  useEffect(() => {
    onResults?.(filtered);
  }, [filtered, onResults]);

  function handleSubmit(e) {
    // Filtering is live while typing; prevent page reload / navigation.
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />
      <button type="button" onClick={() => setQ('')} disabled={!q.trim()}>
        Clear
      </button>
    </form>
  );
}
