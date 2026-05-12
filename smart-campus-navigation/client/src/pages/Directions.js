import React, { useMemo, useState } from 'react';
import axios from 'axios';
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

const BACKEND_BASE_URL = 'https://campus-nav-backend-3.onrender.com';

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const CAMPUS_CENTER = [10.827944, 77.060528];

const locations = [
  { name: 'Main Gate', latitude: 10.827944, longitude: 77.060528 },
  { name: 'Amenity Block', latitude: 10.827290788740447, longitude: 77.06121463364738 },
  { name: 'Ignite', latitude: 10.827917048025391, longitude: 77.06051054523938 },
  { name: 'OAT (Open Air Theatre)', latitude: 10.828247387109371, longitude: 77.0607072111907 },
  { name: 'Workspace', latitude: 10.827916645618204, longitude: 77.06048266401297 },
  { name: 'Library', latitude: 10.827995786006598, longitude: 77.06013322553106 },
  { name: 'Main Office', latitude: 10.827980983255937, longitude: 77.06054553517274 },
];

const defaultIcon = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function normalizeLocation(loc) {
  const lat = Number(loc?.latitude ?? loc?.lat);
  const lng = Number(loc?.longitude ?? loc?.lng);
  return {
    id: loc?._id ?? loc?.id,
    name: loc?.name ?? 'Unnamed location',
    nameLower: (loc?.name ?? '').toString().toLowerCase(),
    lat,
    lng,
  };
}

function toMapIndex(list) {
  const map = new Map();
  for (const loc of list) {
    map.set(loc.name, [Number(loc.latitude), Number(loc.longitude)]);
  }
  return map;
}

export default function Directions() {
  const [from, setFrom] = useState(locations[0].name);
  const [to, setTo] = useState(locations[1].name);

  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const locationIndex = useMemo(() => toMapIndex(locations), []);

  const polylinePositions = useMemo(() => {
    if (!Array.isArray(route?.path)) return [];
    return route.path
      .map((name) => locationIndex.get(name))
      .filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]));
  }, [route, locationIndex]);

  async function handleFindRoute() {
    setError('');
    setRoute(null);
    console.log('Route request:', from, to);

    setLoading(true);
    try {
      const res = await axios.get(`${BACKEND_BASE_URL}/api/routes`, {
        params: { from, to },
      });
      console.log('Route response:', res.data);

      setRoute(res.data);
    } catch (e) {
      if (e?.response?.status === 404) {
        setError('No route found');
        return;
      }
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Unable to find route. Please check inputs.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  const showMap = polylinePositions.length >= 2;
  const mapCenter = useMemo(() => {
    if (polylinePositions.length) {
      return polylinePositions[0];
    }
    return CAMPUS_CENTER;
  }, [polylinePositions]);

  return (
    <section className="mx-auto max-w-5xl space-y-5">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-md">
        <h2 className="text-center text-2xl font-semibold text-slate-900">Directions 🧭</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
            From
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
            {locations.map((loc) => (
              <option key={`from-${loc.name}`} value={loc.name}>
                {loc.name}
              </option>
            ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
            To
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
            {locations.map((loc) => (
              <option key={`to-${loc.name}`} value={loc.name}>
                {loc.name}
              </option>
            ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={handleFindRoute}
          disabled={loading}
          className="mt-5 w-full rounded-xl bg-emerald-700 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-300"
        >
          {loading ? 'Finding Route...' : 'Find Route 🚶'}
        </button>

        {error ? <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        {route ? (
          <div className="mt-4 space-y-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">
            <p>
            <strong>From:</strong> {route.from}
            {'  '}
            <strong>To:</strong> {route.to}
            </p>
            <p>
            <strong>Path 🛣️:</strong> {Array.isArray(route.path) ? route.path.join(' \u2192 ') : ''}
            </p>
            <p>
            <strong>Steps:</strong> {typeof route.edgeCount === 'number' ? route.edgeCount : ''}
            </p>
          </div>
        ) : null}
      </div>

      {showMap ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
          <MapContainer
            center={mapCenter}
            zoom={17}
            style={{ height: 420, width: '100%' }}
            scrollWheelZoom={false}
          >
            <TileLayer attribution={OSM_ATTRIBUTION} url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Polyline positions={polylinePositions} pathOptions={{ color: '#1d4ed8', weight: 4 }} />
            {locations.map((loc) => (
              <Marker key={loc.name} position={[loc.latitude, loc.longitude]} icon={defaultIcon}>
                <Popup>{loc.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      ) : null}
    </section>
  );
}