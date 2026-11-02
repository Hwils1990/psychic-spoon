import React from 'react';
import { Search, Sparkles, MapPin, Building, DollarSign, ArrowRight, ShieldCheck, Award, Star } from 'lucide-react';
import { FilterState } from '../types';

interface HeroProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onSearch: () => void;
  onOpenMatcher: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  filters,
  setFilters,
  onSearch,
  onOpenMatcher,
}) => {
  const cities = ['All Cities', 'Avon Lake', 'Amherst', 'Avon', 'Lorain', 'Westlake', 'Lakewood', 'Elyria', 'Vermilion'];
  const propertyTypes = ['All Types', 'Single Family', 'Lakefront', 'Townhouse', 'Ranch'];

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white">
      {/* Background with dark overlay & subtle gradient */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-indigo-950/80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-3xl">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Holly Wilsey • The Sweda Group Real Estate</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span className="text-slate-300">Lorain & Greater Cleveland</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Guiding You Home with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-indigo-200 to-white">Intuitive Precision</span>
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-light">
            Whether you are buying your first bungalow in Amherst, upgrading to a luxury colonial in Avon, or seeking Lake Erie waterfront living, Holly Wilsey brings personalized, trusted expertise every step of the journey.
          </p>

          {/* Quick Action Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              The Sweda Group Backed
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              5-Star Client Rating
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <Award className="w-4 h-4 text-indigo-400" />
              Lorain County Board of REALTORS®
            </span>
          </div>
        </div>

        {/* Integrated Search Bar / Card */}
        <div className="mt-12 bg-white rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/40 text-slate-800 border border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search query input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Location / Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="Street, school, or feature..."
                  value={filters.searchQuery}
                  onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-medium outline-hidden"
                />
              </div>
            </div>

            {/* City dropdown */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                City / Community
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <select
                  value={filters.city}
                  onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-medium outline-hidden bg-white appearance-none"
                >
                  {cities.map((c) => (
                    <option key={c} value={c === 'All Cities' ? '' : c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Property Style
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-medium outline-hidden bg-white appearance-none"
                >
                  {propertyTypes.map((t) => (
                    <option key={t} value={t === 'All Types' ? '' : t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Max Price
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <select
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-medium outline-hidden bg-white appearance-none"
                >
                  <option value={1000000}>Any Price</option>
                  <option value={300000}>Under $300,000</option>
                  <option value={400000}>Under $400,000</option>
                  <option value={500000}>Under $500,000</option>
                  <option value={700000}>Under $700,000</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Looking for intuitive guidance?</span>
              <button
                type="button"
                onClick={onOpenMatcher}
                className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Try the Psychic Spoon Matcher
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setFilters({
                  searchQuery: '',
                  city: '',
                  propertyType: '',
                  minPrice: 0,
                  maxPrice: 1000000,
                  bedrooms: '',
                  bathrooms: '',
                  sortBy: 'price-asc'
                })}
                className="px-4 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={onSearch}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm shadow-md shadow-indigo-700/20 active:scale-98 transition-all"
              >
                Search Listings
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
