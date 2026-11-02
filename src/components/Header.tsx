import React from 'react';
import { Phone, Mail, MapPin, Heart, Sparkles, Home, Menu, X } from 'lucide-react';
import { AGENT_INFO } from '../data/agentInfo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onScheduleShowing: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  onOpenFavorites,
  onScheduleShowing,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'properties', label: 'Listings' },
    { id: 'matcher', label: 'Psychic Matcher', badge: 'Interactive' },
    { id: 'valuation', label: 'Home Valuation' },
    { id: 'mortgage', label: 'Mortgage Calculator' },
    { id: 'neighborhoods', label: 'Neighborhoods' },
    { id: 'about', label: 'About Holly' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top contact bar */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {AGENT_INFO.name}, {AGENT_INFO.title}
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300 font-semibold tracking-wide">{AGENT_INFO.brokerage}</span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {AGENT_INFO.marketArea}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${AGENT_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{AGENT_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${AGENT_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden md:inline">{AGENT_INFO.email}</span>
              <span className="md:hidden">Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('properties')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 flex items-center justify-center text-white shadow-md shadow-indigo-900/20 group-hover:scale-105 transition-transform">
              <div className="relative">
                <Home className="w-6 h-6 text-amber-300" />
                <Sparkles className="w-3 h-3 text-white absolute -top-1 -right-1" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-900 transition-colors">
                  Psychic Spoon
                </span>
                <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-amber-100 text-amber-800 rounded-full border border-amber-300/60">
                  Real Estate
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Holly Wilsey • The Sweda Group
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? 'text-indigo-900 bg-indigo-50/80 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.id === 'matcher' && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                  {item.label}
                  {item.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-100 text-indigo-700 font-bold">
                      {item.badge}
                    </span>
                  )}
                </span>
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-indigo-700 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              title="Saved Properties"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={onScheduleShowing}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 active:scale-98 text-white text-sm font-semibold shadow-sm shadow-indigo-700/25 transition-all"
            >
              Schedule Consultation
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium flex items-center justify-between ${
                activeTab === item.id
                  ? 'bg-indigo-50 text-indigo-900 font-semibold'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-2">
                {item.id === 'matcher' && <Sparkles className="w-4 h-4 text-amber-500" />}
                {item.label}
              </span>
              {item.badge && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScheduleShowing();
              }}
              className="w-full py-3 bg-indigo-700 text-white rounded-xl font-semibold text-center"
            >
              Schedule Showing / Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
