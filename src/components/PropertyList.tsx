import React from 'react';
import { Property, FilterState } from '../types';
import { Bed, Bath, Square, MapPin, Heart, Calendar, ArrowUpDown, Check, Eye } from 'lucide-react';

interface PropertyListProps {
  properties: Property[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onRequestShowing: (property: Property) => void;
}

export const PropertyList: React.FC<PropertyListProps> = ({
  properties,
  filters,
  setFilters,
  favorites,
  onToggleFavorite,
  onSelectProperty,
  onRequestShowing,
}) => {
  // Filter logic
  const filteredProperties = properties
    .filter((p) => {
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesQuery =
          p.title.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query) ||
          p.features.some((f) => f.toLowerCase().includes(query));
        if (!matchesQuery) return false;
      }

      if (filters.city && p.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }

      if (filters.propertyType && p.propertyType !== filters.propertyType) {
        return false;
      }

      if (p.price > filters.maxPrice) {
        return false;
      }

      if (filters.bedrooms && p.bedrooms < Number(filters.bedrooms)) {
        return false;
      }

      if (filters.bathrooms && p.bathrooms < Number(filters.bathrooms)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'sqft') return b.sqft - a.sqft;
      return b.yearBuilt - a.yearBuilt;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Header & Sub-filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-indigo-700">
            Exclusive & MLS Verified
          </span>
          <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
            Featured Northeast Ohio Properties
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Showing {filteredProperties.length} available homes in Lorain & Cuyahoga Counties
          </p>
        </div>

        {/* Refine Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Bed filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 font-medium">Beds:</span>
            {['', '3', '4'].map((b) => (
              <button
                key={b}
                onClick={() => setFilters({ ...filters, bedrooms: b })}
                className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                  filters.bedrooms === b
                    ? 'bg-indigo-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {b === '' ? 'Any' : `${b}+`}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-1.5 text-xs ml-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 font-medium bg-white focus:outline-indigo-600 text-xs"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Year Built (Newest)</option>
              <option value="sqft">Square Feet (Largest)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of properties */}
      {filteredProperties.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300 mt-8">
          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center mx-auto mb-3">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No properties matched your criteria</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-5">
            Try adjusting your maximum price, changing the city filter, or clearing your search term.
          </p>
          <button
            onClick={() => setFilters({
              searchQuery: '',
              city: '',
              propertyType: '',
              minPrice: 0,
              maxPrice: 1000000,
              bedrooms: '',
              bathrooms: '',
              sortBy: 'price-asc',
            })}
            className="px-5 py-2.5 bg-indigo-700 text-white text-xs font-semibold rounded-xl hover:bg-indigo-800 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {filteredProperties.map((property) => {
            const isFav = favorites.includes(property.id);

            return (
              <div
                key={property.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={property.imageUrl}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Status pill */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm ${
                      property.status === 'Just Listed'
                        ? 'bg-amber-500 text-white'
                        : property.status === 'Pending'
                        ? 'bg-slate-800 text-slate-200'
                        : 'bg-emerald-600 text-white'
                    }`}>
                      {property.status}
                    </span>
                    <span className="px-2 py-1 rounded-md text-xs font-semibold bg-white/90 backdrop-blur-xs text-slate-800 shadow-sm">
                      {property.propertyType}
                    </span>
                  </div>

                  {/* Favorite Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(property.id);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-xs hover:bg-white text-slate-600 hover:text-rose-500 shadow-md transition-all active:scale-90"
                    title={isFav ? 'Remove Favorite' : 'Save Property'}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  {/* Price Banner */}
                  <div className="absolute bottom-3 left-3 bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg text-white shadow-sm">
                    <span className="text-xl font-bold tracking-tight font-sans">
                      ${property.price.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-300 ml-1.5 font-light">
                      (${Math.round(property.price / property.sqft)}/sqft)
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span>{property.city}, {property.state} • {property.county} County</span>
                    </div>

                    <h3 
                      onClick={() => onSelectProperty(property)}
                      className="font-bold text-lg text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1 cursor-pointer"
                    >
                      {property.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{property.address}</p>

                    {/* Property Specs */}
                    <div className="grid grid-cols-3 gap-2 py-3 mt-3 border-y border-slate-100 text-slate-700 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-slate-400" />
                        <span><strong>{property.bedrooms}</strong> Beds</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-slate-400" />
                        <span><strong>{property.bathrooms}</strong> Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Square className="w-4 h-4 text-slate-400" />
                        <span><strong>{property.sqft.toLocaleString()}</strong> sqft</span>
                      </div>
                    </div>

                    {/* Features snippet */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {property.features.slice(0, 2).map((feat, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md border border-slate-100"
                        >
                          <Check className="w-3 h-3 text-emerald-500" />
                          {feat}
                        </span>
                      ))}
                      {property.features.length > 2 && (
                        <span className="text-[11px] text-slate-400 self-center">
                          +{property.features.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProperty(property)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-98 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestShowing(property)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-700 hover:text-white active:scale-98 transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Tour with Holly
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
