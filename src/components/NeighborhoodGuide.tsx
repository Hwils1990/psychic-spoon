import React from 'react';
import { NEIGHBORHOODS } from '../data/mockData';
import { NeighborhoodInfo } from '../types';
import { MapPin, TrendingUp, Check, ArrowRight } from 'lucide-react';

interface NeighborhoodGuideProps {
  onSelectCityFilter: (city: string) => void;
}

export const NeighborhoodGuide: React.FC<NeighborhoodGuideProps> = ({ onSelectCityFilter }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Regional Explorer
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
          Discover Lorain County & Greater Cleveland
        </h2>
        <p className="text-slate-600 text-sm mt-2">
          From tranquil Lake Erie coastal ports to bustling suburban hubs with top-rated schools, find the community that perfectly aligns with your lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {NEIGHBORHOODS.map((hood: NeighborhoodInfo) => (
          <div
            key={hood.id}
            className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                <img
                  src={hood.imageUrl}
                  alt={hood.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                    {hood.county}
                  </span>
                  <h3 className="font-serif text-2xl font-bold">{hood.name}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
                    <span className="text-slate-500">Median Home Price:</span>
                    <span className="font-bold text-indigo-900 text-sm">
                      ${hood.medianPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-3 italic">
                    "{hood.tagline}"
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {hood.lifestyle}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Community Highlights:
                  </span>
                  <div className="space-y-1.5">
                    {hood.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                type="button"
                onClick={() => onSelectCityFilter(hood.name)}
                className="w-full py-2.5 rounded-xl border border-indigo-200 text-indigo-700 hover:bg-indigo-700 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Browse {hood.name} Homes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
