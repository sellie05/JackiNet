import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function DetailRow({ icon, children }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <span className="text-navy-500 mt-0.5 shrink-0">{icon}</span>
      <div className="text-gray-700 text-sm">{children}</div>
    </div>
  );
}

function StarRating({ rating, reviewCount }) {
  if (!rating) return null;
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <svg
            key={n}
            className={`w-5 h-5 ${n <= Math.round(rating) ? 'text-gold-500' : 'text-gray-300'}`}
            fill="currentColor" viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="font-semibold text-gray-800">{rating.toFixed(1)}</span>
      {reviewCount && <span className="text-gray-500 text-sm">({reviewCount} reviews)</span>}
    </div>
  );
}

export default function BusinessDetailPage() {
  const { id } = useParams();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/businesses/${encodeURIComponent(id)}`)
      .then((r) => {
        if (!r.ok) throw new Error(r.status === 404 ? 'Not found' : 'Failed to load');
        return r.json();
      })
      .then((data) => { setBusiness(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-10 h-10 border-4 border-navy-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-xl mb-2">{error === 'Not found' ? '🔍' : '⚠️'}</p>
        <h1 className="text-xl font-semibold text-gray-800 mb-1">
          {error === 'Not found' ? 'Business not found' : 'Something went wrong'}
        </h1>
        <p className="text-gray-500 text-sm mb-4">{error}</p>
        <Link to="/" className="btn-primary inline-block">← Back to directory</Link>
      </div>
    );
  }

  const {
    name, category, subcategory, address, city, zip, phone, website,
    hours, description, lat, lon, yelp_rating, yelp_review_count, yelp_url,
    yelp_image_url, tags: rawTags, osm_id, osm_type,
  } = business;

  const addressFull = [address, city, zip].filter(Boolean).join(', ');
  let tags = {};
  try { tags = rawTags ? JSON.parse(rawTags) : {}; } catch {}

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy-500 mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to directory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-start justify-between gap-3 mb-1">
              <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
              {(subcategory || category) && (
                <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full bg-navy-100 text-navy-600 capitalize">
                  {subcategory || category}
                </span>
              )}
            </div>

            {yelp_rating && (
              <div className="mb-4">
                <StarRating rating={yelp_rating} reviewCount={yelp_review_count} />
                {yelp_url && (
                  <a href={yelp_url} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-red-500 hover:underline mt-0.5 inline-block">
                    View on Yelp
                  </a>
                )}
              </div>
            )}

            {description && (
              <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
            )}

            <div className="divide-y divide-gray-100">
              {addressFull && (
                <DetailRow icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }>
                  {addressFull}
                </DetailRow>
              )}

              {phone && (
                <DetailRow icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                }>
                  <a href={`tel:${phone}`} className="hover:underline">{phone}</a>
                </DetailRow>
              )}

              {website && (
                <DetailRow icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                }>
                  <a href={website} target="_blank" rel="noopener noreferrer" className="hover:underline break-all">
                    {website.replace(/^https?:\/\//, '')}
                  </a>
                </DetailRow>
              )}

              {hours && (
                <DetailRow icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }>
                  <span className="whitespace-pre-wrap">{hours}</span>
                </DetailRow>
              )}
            </div>
          </div>

          {/* OSM tags */}
          {Object.keys(tags).length > 0 && (
            <div className="card p-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Details</h2>
              <div className="flex flex-wrap gap-2">
                {Object.entries(tags)
                  .filter(([k]) => !['name', 'phone', 'website', 'opening_hours', 'description', 'contact:phone', 'contact:website'].includes(k) && !k.startsWith('addr:'))
                  .map(([k, v]) => (
                    <span key={k} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                      <span className="font-medium">{k}:</span> {v}
                    </span>
                  ))}
              </div>
            </div>
          )}

          {/* Claim */}
          <div className="bg-gold-50 border border-gold-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800 text-sm">Is this your business?</p>
              <p className="text-gray-500 text-xs mt-0.5">Claim this listing to update hours, contact info, and more.</p>
            </div>
            <Link to="/submit" className="btn-secondary text-sm shrink-0">Claim it</Link>
          </div>
        </div>

        {/* Sidebar: map + yelp image */}
        <div className="space-y-4">
          {yelp_image_url && (
            <div className="card overflow-hidden">
              <img src={yelp_image_url} alt={name} className="w-full h-48 object-cover" />
            </div>
          )}

          {lat && lon && (
            <div className="rounded-xl overflow-hidden shadow-md" style={{ height: '250px' }}>
              <MapContainer center={[lat, lon]} zoom={15} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[lat, lon]}>
                  <Popup>{name}</Popup>
                </Marker>
              </MapContainer>
            </div>
          )}

          {osm_id && (
            <a
              href={`https://www.openstreetmap.org/${osm_type}/${osm_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              View on OpenStreetMap
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
