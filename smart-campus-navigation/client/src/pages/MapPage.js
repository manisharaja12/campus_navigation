import React, { useMemo, useState } from 'react';
import axios from 'axios';
import MapView from '../components/MapView';

const BACKEND_BASE_URL = 'https://campus-nav-backend-3.onrender.com';

const locations = [
  { name: 'Main Gate', latitude: 10.827944, longitude: 77.060528 },
  { name: 'Amenity Block', latitude: 10.827290788740447, longitude: 77.06121463364738 },
  { name: 'Ignite', latitude: 10.827917048025391, longitude: 77.06051054523938 },
  { name: 'OAT (Open Air Theatre)', latitude: 10.828247387109371, longitude: 77.0607072111907 },
  { name: 'Workspace', latitude: 10.827916645618204, longitude: 77.06048266401297 },
  { name: 'Library', latitude: 10.827995786006598, longitude: 77.06013322553106 },
  { name: 'Main Office', latitude: 10.827980983255937, longitude: 77.06054553517274 },
];

const graph = {
  'Main Gate': ['Ignite', 'Workspace'],
  Ignite: ['Main Gate', 'OAT (Open Air Theatre)'],
  'OAT (Open Air Theatre)': ['Ignite', 'Library'],
  Library: ['OAT (Open Air Theatre)', 'Main Office'],
  'Main Office': ['Library'],
  Workspace: ['Main Gate', 'Amenity Block'],
  'Amenity Block': ['Workspace'],
};

function findLocationByName(name) {
  return locations.find((l) => l.name === name);
}

function bfsFallback(from, to) {
  if (!graph[from] || !graph[to]) return [];
  if (from === to) return [from];

  const queue = [[from]];
  const visited = new Set([from]);

  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];
    for (const next of graph[node] || []) {
      if (next === to) return [...path, next];
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }

  return [];
}

export default function MapPage() {
  const [from, setFrom] = useState('Main Gate');
  const [to, setTo] = useState('Library');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [routePath, setRoutePath] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const locationsWithCategory = useMemo(
    () =>
      locations.map((loc) => ({
        ...loc,
        category:
          loc.name === 'Main Office'
            ? 'office'
            : loc.name === 'Main Gate'
              ? 'office'
              : loc.name === 'Amenity Block' || loc.name === 'Library' || loc.name === 'Ignite'
                ? 'academic'
                : 'food',
      })),
    []
  );

  const visibleLocations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return locationsWithCategory.filter((loc) => {
      const matchSearch = !q || loc.name.toLowerCase().includes(q);
      const matchFilter = activeFilter === 'all' || loc.category === activeFilter;
      return matchSearch && matchFilter;
    });
  }, [activeFilter, locationsWithCategory, search]);

  const routeCoordinates = useMemo(() => {
    return routePath
      .map((name) => findLocationByName(name))
      .filter(Boolean)
      .map((loc) => [loc.latitude, loc.longitude]);
  }, [routePath]);

  async function handleFindRoute() {
    setError('');
    setLoading(true);
    setRoutePath([]);

    if (!from || !to) {
      setError('Please choose both From and To.');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${BACKEND_BASE_URL}/api/routes`, {
        params: { from, to },
      });

      const path = Array.isArray(res.data?.path) ? res.data.path : [];
      if (!path.length) {
        setError('No route found.');
      } else {
        setRoutePath(path);
      }
    } catch (e) {
      // Fallback to local graph so the map remains functional.
      const fallbackPath = bfsFallback(from, to);
      if (fallbackPath.length) {
        setRoutePath(fallbackPath);
      } else {
        const message = e?.response?.data?.message || e?.message || 'Failed to fetch route.';
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-md md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-3">
          <label className="text-sm font-medium text-slate-600">Search location 🔎</label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search campus places..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
          />
          <div className="flex flex-wrap gap-2">
            {['all', 'academic', 'food', 'office'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setActiveFilter(item)}
                className={`rounded-xl px-3 py-1.5 text-sm font-medium transition ${
                  activeFilter === item
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-100'
                }`}
              >
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-600">
            From
            <select
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
            {locations.map((loc) => (
              <option key={`from-${loc.name}`} value={loc.name}>
                {loc.name}
              </option>
            ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-600">
            To
            <select
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
            {locations.map((loc) => (
              <option key={`to-${loc.name}`} value={loc.name}>
                {loc.name}
              </option>
            ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleFindRoute}
            disabled={loading}
            className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-300"
          >
            {loading ? 'Finding...' : 'Find Route 🧭'}
          </button>
        </div>
      </div>

      {error ? <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
      {routePath.length ? (
        <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
          <strong>Selected route 🗺️:</strong> {routePath.join(' -> ')}
        </p>
      ) : null}

      <MapView locations={visibleLocations} routeCoordinates={routeCoordinates} />
    </section>
  );
}
