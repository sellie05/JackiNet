import React, { useState, useEffect, useCallback, useRef } from 'react';
import BusinessCard from '../components/BusinessCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import MapView from '../components/MapView';

export default function HomePage() {
  const [businesses, setBusinesses] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [view, setView] = useState('list'); // 'list' | 'map'
  const [inputValue, setInputValue] = useState('');
  const debounceRef = useRef(null);

  const fetchBusinesses = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (params.search) qs.set('search', params.search);
      if (params.category) qs.set('category', params.category);
      qs.set('page', params.page || 1);

      const res = await fetch(`/api/businesses?${qs}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setBusinesses(data.businesses || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError('Could not load businesses. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusinesses({ search, category, page });
  }, [search, category, page, fetchBusinesses]);

  const handleSearchChange = (val) => {
    setInputValue(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearch(val);
      setPage(1);
    }, 350);
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  const handlePageChange = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero */}
      <div className="bg-navy-500 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Find Local Businesses in{' '}
            <span className="text-gold-400">Jacksonville, NC</span>
          </h1>
          <p className="text-gray-300 mb-8 text-lg">
            Your community-maintained directory for Onslow County
          </p>
          <div className="flex justify-center">
            <SearchBar
              value={inputValue}
              onChange={handleSearchChange}
              onSubmit={() => {}}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <CategoryFilter selected={category || 'All'} onChange={handleCategoryChange} />

          {/* View toggle */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 shrink-0">
            <button
              onClick={() => setView('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                view === 'list' ? 'bg-white shadow text-navy-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-pressed={view === 'list'}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              List
            </button>
            <button
              onClick={() => setView('map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                view === 'map' ? 'bg-white shadow text-navy-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-pressed={view === 'map'}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Map
            </button>
          </div>
        </div>

        {/* Result count */}
        {!loading && !error && (
          <p className="text-sm text-gray-500 mb-4">
            {total === 0
              ? 'No businesses found'
              : `Showing ${(page - 1) * 20 + 1}–${Math.min(page * 20, total)} of ${total} businesses`}
          </p>
        )}

        {/* Map view */}
        {view === 'map' && <MapView />}

        {/* List view */}
        {view === 'list' && (
          <>
            {loading && (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="w-10 h-10 border-4 border-navy-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-500">Loading businesses from OpenStreetMap…</p>
                <p className="text-gray-400 text-xs">This may take a moment on first load</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <p className="text-red-700 font-medium">{error}</p>
                <button
                  onClick={() => fetchBusinesses({ search, category, page })}
                  className="mt-3 btn-primary text-sm"
                >
                  Try again
                </button>
              </div>
            )}

            {!loading && !error && businesses.length === 0 && (
              <div className="text-center py-24">
                <p className="text-2xl mb-2">🔍</p>
                <p className="text-gray-600 font-medium">No businesses match your search</p>
                <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or search term</p>
                <button
                  onClick={() => { setSearch(''); setInputValue(''); setCategory(''); setPage(1); }}
                  className="mt-4 btn-primary text-sm"
                >
                  Clear filters
                </button>
              </div>
            )}

            {!loading && !error && businesses.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {businesses.map((biz) => (
                    <BusinessCard key={biz.id} business={biz} />
                  ))}
                </div>
                <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
