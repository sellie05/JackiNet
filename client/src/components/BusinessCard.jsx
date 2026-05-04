import React from 'react';
import { Link } from 'react-router-dom';

const CATEGORY_COLORS = {
  Food: 'bg-orange-100 text-orange-700',
  Retail: 'bg-blue-100 text-blue-700',
  Services: 'bg-purple-100 text-purple-700',
  Health: 'bg-green-100 text-green-700',
  Entertainment: 'bg-pink-100 text-pink-700',
  Accommodation: 'bg-yellow-100 text-yellow-700',
  Other: 'bg-gray-100 text-gray-700',
};

function StarRating({ rating }) {
  if (!rating) return null;
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`w-3.5 h-3.5 ${n <= full ? 'text-gold-500' : n === full + 1 && half ? 'text-gold-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function BusinessCard({ business }) {
  const {
    id, name, category, subcategory, address, city, zip,
    phone, yelp_rating, yelp_review_count, description,
  } = business;

  const categoryColor = CATEGORY_COLORS[category] || CATEGORY_COLORS.Other;
  const addressParts = [address, city, zip].filter(Boolean).join(', ');

  return (
    <Link
      to={`/business/${id}`}
      className="card block p-5 group"
      aria-label={`View details for ${name}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h2 className="text-base font-semibold text-gray-900 group-hover:text-navy-500 transition-colors line-clamp-2 leading-tight">
          {name}
        </h2>
        <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${categoryColor}`}>
          {subcategory || category}
        </span>
      </div>

      {addressParts && (
        <p className="text-sm text-gray-500 flex items-start gap-1 mb-1">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {addressParts}
        </p>
      )}

      {phone && (
        <p className="text-sm text-gray-500 flex items-center gap-1 mb-1">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {phone}
        </p>
      )}

      {(yelp_rating || description) && (
        <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
          {description && (
            <p className="text-xs text-gray-500 line-clamp-2 flex-1 mr-2">{description}</p>
          )}
          {yelp_rating && (
            <div className="shrink-0">
              <StarRating rating={yelp_rating} />
              {yelp_review_count && (
                <span className="text-xs text-gray-400 block text-right">{yelp_review_count} reviews</span>
              )}
            </div>
          )}
        </div>
      )}
    </Link>
  );
}
