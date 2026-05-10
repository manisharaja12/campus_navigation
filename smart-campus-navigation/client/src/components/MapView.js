import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

const CAMPUS_CENTER = [10.827944, 77.060528];
const CAMPUS_BOUNDS = [
  [10.824, 77.057],
  [10.831, 77.064],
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

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function isValidLatLng(lat, lng) {
  const la = Number(lat);
  const ln = Number(lng);
  return Number.isFinite(la) && Number.isFinite(ln);
}

export default function MapView({ locations = [], routeCoordinates = [] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const safeLocations = useMemo(() => {
    return (Array.isArray(locations) ? locations : []).filter((loc) => {
      const lat = Number(loc?.latitude);
      const lng = Number(loc?.longitude);
      const valid = isValidLatLng(lat, lng);
      if (!valid) console.warn('Skipping invalid map location:', loc);
      return valid;
    });
  }, [locations]);

  const safeRoute = useMemo(() => {
    return (Array.isArray(routeCoordinates) ? routeCoordinates : []).filter(([lat, lng]) =>
      isValidLatLng(lat, lng)
    );
  }, [routeCoordinates]);

  if (!mounted) {
    return <div style={{ width: '100%', height: '80vh' }}>Loading map...</div>;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '80vh',
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid #e5e7eb',
      }}
    >
      <MapContainer
        center={CAMPUS_CENTER}
        zoom={17}
        style={{ height: '100%', width: '100%' }}
        maxBounds={CAMPUS_BOUNDS}
        maxBoundsViscosity={1.0}
        scrollWheelZoom
      >
        <TileLayer attribution={OSM_ATTRIBUTION} url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {safeLocations.map((loc) => (
          <Marker
            key={loc.id ?? loc.name}
            position={[Number(loc.latitude), Number(loc.longitude)]}
            icon={defaultIcon}
          >
            <Popup>
              <b>{loc.name}</b>
              <br />
              Category: {loc.category || 'unknown'}
            </Popup>
          </Marker>
        ))}

        {safeRoute.length >= 2 ? (
          <Polyline positions={safeRoute} pathOptions={{ color: '#e11d48', weight: 5 }} />
        ) : null}
      </MapContainer>
    </div>
  );
}
