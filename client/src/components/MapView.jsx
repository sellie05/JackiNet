import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';

// Fix default marker icons broken by Vite's asset handling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const JACKSONVILLE_CENTER = [34.7541, -77.4302];

export default function MapView() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/businesses/map')
      .then((r) => r.json())
      .then((data) => {
        setBusinesses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load map data');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-xl">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-navy-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-gray-500 text-sm">Loading map...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-red-50 rounded-xl">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden shadow-md" style={{ height: '500px' }}>
      <MapContainer
        center={JACKSONVILLE_CENTER}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        aria-label="Map of businesses in Jacksonville, NC"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {businesses.map((biz) => (
          <Marker key={biz.id} position={[biz.lat, biz.lon]}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">{biz.name}</p>
                {biz.subcategory && (
                  <p className="text-gray-500 capitalize">{biz.subcategory}</p>
                )}
                {biz.address && <p className="text-gray-500">{biz.address}</p>}
                <Link
                  to={`/business/${biz.id}`}
                  className="text-navy-500 hover:underline mt-1 block"
                >
                  View details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
