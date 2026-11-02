import React, { useState, useEffect } from 'react';
import { PROPERTIES } from './data/mockData';
import { Property, FilterState, ShowingRequest } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertyList } from './components/PropertyList';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PsychicMatcher } from './components/PsychicMatcher';
import { ValuationCalculator } from './components/ValuationCalculator';
import { MortgageCalculator } from './components/MortgageCalculator';
import { NeighborhoodGuide } from './components/NeighborhoodGuide';
import { AboutContact } from './components/AboutContact';
import { Footer } from './components/Footer';
import { Heart, X, Check, Calendar, Phone, Mail, Sparkles } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<'properties' | 'matcher' | 'valuation' | 'mortgage' | 'neighborhoods' | 'about'>('properties');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('psychic_spoon_favs');
      return saved ? JSON.parse(saved) : ['prop-1'];
    } catch {
      return ['prop-1'];
    }
  });
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [contactMessagePrefill, setContactMessagePrefill] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // General Showing / Consultation Modal state
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationFormData, setConsultationFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    interest: 'Buyer Consultation',
    notes: '',
  });
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);

  // Filters state
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    city: '',
    propertyType: '',
    minPrice: 0,
    maxPrice: 1000000,
    bedrooms: '',
    bathrooms: '',
    sortBy: 'price-asc',
  });

  useEffect(() => {
    try {
      localStorage.setItem('psychic_spoon_favs', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from saved properties');
        return prev.filter((item) => item !== id);
      } else {
        showToast('Saved to your favorites!');
        return [...prev, id];
      }
    });
  };

  const handleShowingRequest = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleScheduleCMA = (propertyDetails: string) => {
    setContactMessagePrefill(`Requesting in-depth CMA for property: ${propertyDetails}`);
    setActiveTab('about');
    window.scrollTo({ top: 900, behavior: 'smooth' });
    showToast('Scroll down to submit your CMA request directly to Holly!');
  };

  const handleMatchContact = (matchContext: string) => {
    setContactMessagePrefill(`I completed the Psychic Spoon Matcher (${matchContext}) and would like to see matching homes!`);
    setActiveTab('about');
    window.scrollTo({ top: 900, behavior: 'smooth' });
    showToast('Ready to connect! Your quiz archetype is ready in the message.');
  };

  const handleSelectCityFilter = (city: string) => {
    setFilters((prev) => ({ ...prev, city }));
    setActiveTab('properties');
    window.scrollTo({ top: 400, behavior: 'smooth' });
    showToast(`Showing homes in ${city}, OH`);
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultationSubmitted(true);
    setTimeout(() => {
      setConsultationSubmitted(false);
      setIsConsultationModalOpen(false);
      showToast('Consultation request sent to Holly Wilsey!');
    }, 2500);
  };

  const favoriteProperties = PROPERTIES.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-700 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-slate-700 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(t) => setActiveTab(t as any)}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onScheduleShowing={() => setIsConsultationModalOpen(true)}
      />

      {/* Main Tab Content */}
      <main className="flex-1">
        {activeTab === 'properties' && (
          <>
            <Hero
              filters={filters}
              setFilters={setFilters}
              onSearch={() => {
                const el = document.getElementById('listings-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenMatcher={() => {
                setActiveTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <div id="listings-section">
              <PropertyList
                properties={PROPERTIES}
                filters={filters}
                setFilters={setFilters}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectProperty={(prop) => setSelectedProperty(prop)}
                onRequestShowing={handleShowingRequest}
              />
            </div>
          </>
        )}

        {activeTab === 'matcher' && (
          <PsychicMatcher
            properties={PROPERTIES}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onContactHolly={handleMatchContact}
          />
        )}

        {activeTab === 'valuation' && (
          <ValuationCalculator onScheduleCMA={handleScheduleCMA} />
        )}

        {activeTab === 'mortgage' && (
          <MortgageCalculator />
        )}

        {activeTab === 'neighborhoods' && (
          <NeighborhoodGuide onSelectCityFilter={handleSelectCityFilter} />
        )}

        {activeTab === 'about' && (
          <AboutContact initialMessage={contactMessagePrefill} />
        )}
      </main>

      {/* Footer */}
      <Footer onSelectTab={(t) => setActiveTab(t as any)} />

      {/* Property Detail Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          isFavorite={favorites.includes(selectedProperty.id)}
          onToggleFavorite={handleToggleFavorite}
          onSubmitShowing={(req: ShowingRequest) => {
            showToast(`Tour requested for ${req.propertyTitle}! Holly will contact you soon.`);
          }}
        />
      )}

      {/* Favorites Drawer Modal */}
      {isFavoritesOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-left p-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    Saved Homes ({favorites.length})
                  </h3>
                </div>
                <button
                  onClick={() => setIsFavoritesOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3 overflow-y-auto max-h-[calc(100vh-200px)]">
                {favoriteProperties.length === 0 ? (
                  <div className="text-center py-16 text-slate-400">
                    <Heart className="w-10 h-10 mx-auto mb-2 opacity-40 text-slate-400" />
                    <p className="text-xs">You haven't saved any homes yet.</p>
                    <button
                      onClick={() => {
                        setIsFavoritesOpen(false);
                        setActiveTab('properties');
                      }}
                      className="mt-3 text-xs text-indigo-700 font-semibold"
                    >
                      Browse Available Listings
                    </button>
                  </div>
                ) : (
                  favoriteProperties.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50 transition-colors"
                    >
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="w-16 h-14 object-cover rounded-lg shrink-0 cursor-pointer"
                        onClick={() => {
                          setIsFavoritesOpen(false);
                          setSelectedProperty(p);
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4
                          onClick={() => {
                            setIsFavoritesOpen(false);
                            setSelectedProperty(p);
                          }}
                          className="font-bold text-xs text-slate-900 truncate hover:text-indigo-700 cursor-pointer"
                        >
                          {p.title}
                        </h4>
                        <div className="text-[11px] text-slate-500 truncate">{p.city}, OH</div>
                        <div className="text-xs font-bold text-indigo-900 mt-0.5">
                          ${p.price.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleFavorite(p.id)}
                        className="p-1 text-slate-400 hover:text-rose-500"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {favoriteProperties.length > 0 && (
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={() => {
                    setIsFavoritesOpen(false);
                    setContactMessagePrefill(
                      `I'm interested in reviewing my saved properties (${favoriteProperties.map((f) => f.mlsNumber).join(', ')}) with Holly.`
                    );
                    setActiveTab('about');
                  }}
                  className="w-full py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-xs rounded-xl shadow-sm"
                >
                  Send Saved List to Holly Wilsey
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* General Consultation Modal */}
      {isConsultationModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
            <button
              onClick={() => setIsConsultationModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {consultationSubmitted ? (
              <div className="py-8 text-center text-emerald-800 space-y-2">
                <Check className="w-12 h-12 mx-auto text-emerald-600 bg-emerald-50 rounded-full p-2" />
                <h3 className="font-serif text-xl font-bold">Appointment Requested!</h3>
                <p className="text-xs text-slate-600">
                  Holly Wilsey with The Sweda Group will contact you directly to confirm.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConsultationSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      Schedule a Consultation
                    </h3>
                    <p className="text-xs text-slate-500">With Holly Wilsey, REALTOR® • The Sweda Group</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={consultationFormData.fullName}
                    onChange={(e) => setConsultationFormData({ ...consultationFormData, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    placeholder="Jane Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={consultationFormData.email}
                      onChange={(e) => setConsultationFormData({ ...consultationFormData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={consultationFormData.phone}
                      onChange={(e) => setConsultationFormData({ ...consultationFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                      placeholder="(440) 555-0100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Consultation Focus</label>
                    <select
                      value={consultationFormData.interest}
                      onChange={(e) => setConsultationFormData({ ...consultationFormData, interest: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    >
                      <option>First-Time Home Buyer Strategy</option>
                      <option>Home Selling & Equity Valuation</option>
                      <option>Lakefront / Vacation Property Tour</option>
                      <option>Relocation to Greater Cleveland</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={consultationFormData.preferredDate}
                      onChange={(e) => setConsultationFormData({ ...consultationFormData, preferredDate: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Target Towns</label>
                  <textarea
                    rows={2}
                    value={consultationFormData.notes}
                    onChange={(e) => setConsultationFormData({ ...consultationFormData, notes: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    placeholder="Specific questions, target price range, or preferred times..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs rounded-xl shadow-md uppercase tracking-wider"
                >
                  Confirm Consultation Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
