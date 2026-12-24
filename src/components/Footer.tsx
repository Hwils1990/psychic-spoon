import React from 'react';
import { Home, Sparkles, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { AGENT_INFO } from '../data/agentInfo';

interface FooterProps {
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-700 flex items-center justify-center text-white">
                <Home className="w-4 h-4 text-amber-300" />
              </div>
              <span className="font-serif text-lg font-bold text-white">Home With Holly</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Lorain County Real Estate Sanctuary • Premier real estate representation across Lorain County, Cuyahoga County, and the greater Cleveland shoreline.
            </p>
            <p className="text-slate-300 font-semibold">
              {AGENT_INFO.name}, {AGENT_INFO.title} • {AGENT_INFO.brokerage}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onSelectTab('properties')} className="hover:text-white transition-colors">
                  Featured MLS Listings
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('matcher')} className="hover:text-white transition-colors flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Psychic Home Matcher
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('valuation')} className="hover:text-white transition-colors">
                  Home Valuation Tool
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('mortgage')} className="hover:text-white transition-colors">
                  Ohio Mortgage Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('neighborhoods')} className="hover:text-white transition-colors">
                  Neighborhood Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Communities Served */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Communities Served</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>• Avon Lake & Avon, OH</li>
              <li>• Amherst & Amherst Twp, OH</li>
              <li>• Lorain & Lakeview Park, OH</li>
              <li>• Westlake & Crocker Park, OH</li>
              <li>• Lakewood & Rocky River, OH</li>
              <li>• Vermilion & Lake Erie Harbor, OH</li>
              <li>• Elyria & Midview Local, OH</li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">{AGENT_INFO.name} Direct</h4>
            <div className="space-y-2">
              <a href={`tel:${AGENT_INFO.phoneRaw}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {AGENT_INFO.phone}
              </a>
              <a href={`mailto:${AGENT_INFO.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {AGENT_INFO.email}
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {AGENT_INFO.officeLocation}
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Equal Housing */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-400">EQUAL HOUSING OPPORTUNITY</span>
            <span>•</span>
            <span>REALTOR® MLS Verified</span>
          </div>
          <div>
            © {new Date().getFullYear()} Holly Wilsey • The Sweda Group. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
