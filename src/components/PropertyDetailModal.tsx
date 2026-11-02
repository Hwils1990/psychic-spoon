import React, { useState } from 'react';
import { Property, ShowingRequest } from '../types';
import { X, Bed, Bath, Square, Calendar, Heart, MapPin, Check, ShieldCheck, Car, Clock, Phone, Mail } from 'lucide-react';
import { AGENT_INFO } from '../data/agentInfo';

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSubmitShowing: (request: ShowingRequest) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  isFavorite,
  onToggleFavorite,
  onSubmitShowing,
}) => {
  const [selectedImage, setSelectedImage] = useState(property.imageUrl);
  const [showShowingForm, setShowShowingForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: 'Morning (9am - 12pm)',
    notes: '',
    buyerStatus: 'Pre-Approved' as ShowingRequest['buyerStatus'],
  });
  const [submitted, setSubmitted] = useState(false);

  // Quick mortgage estimate (20% down, 6.75% 30yr rate)
  const principal = property.price * 0.8;
  const monthlyRate = 0.0675 / 12;
  const totalMonths = 360;
  const monthlyPI =
    (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const monthlyTax = property.annualTax / 12;
  const estimatedInsurance = (property.price * 0.0035) / 12;
  const estimatedTotal = Math.round(monthlyPI + monthlyTax + estimatedInsurance + property.hoaFee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitShowing({
      propertyId: property.id,
      propertyTitle: property.title,
      ...formData,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowShowingForm(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md transition-colors"
          title="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media / Gallery Section */}
        <div className="relative bg-slate-950">
          <div className="aspect-16/9 max-h-[420px] w-full overflow-hidden">
            <img
              src={selectedImage}
              alt={property.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>

          {/* Thumbnails if multiple images exist */}
          {property.images && property.images.length > 1 && (
            <div className="p-3 bg-slate-900/90 flex gap-2 overflow-x-auto">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={`relative shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === img ? 'border-amber-400 scale-102' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-sm">
              {property.status}
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/90 backdrop-blur-xs text-slate-800 shadow-sm">
              MLS #{property.mlsNumber}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[calc(85vh-350px)] overflow-y-auto">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>{property.address}, {property.city}, {property.state} {property.zip} ({property.county} County)</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                {property.title}
              </h2>
            </div>

            <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-1">
              <span className="text-3xl font-bold font-sans text-indigo-900">
                ${property.price.toLocaleString()}
              </span>
              <button
                onClick={() => onToggleFavorite(property.id)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-rose-600"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isFavorite ? 'Saved to Favorites' : 'Save Property'}</span>
              </button>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-slate-200 text-center">
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-slate-500 text-xs mb-1">
                <Bed className="w-4 h-4 text-indigo-600" />
                <span>Bedrooms</span>
              </div>
              <span className="text-lg font-bold text-slate-800">{property.bedrooms} Beds</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-slate-500 text-xs mb-1">
                <Bath className="w-4 h-4 text-indigo-600" />
                <span>Bathrooms</span>
              </div>
              <span className="text-lg font-bold text-slate-800">{property.bathrooms} Baths</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-slate-500 text-xs mb-1">
                <Square className="w-4 h-4 text-indigo-600" />
                <span>Living Area</span>
              </div>
              <span className="text-lg font-bold text-slate-800">{property.sqft.toLocaleString()} sqft</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-slate-500 text-xs mb-1">
                <Car className="w-4 h-4 text-indigo-600" />
                <span>Garage / Lot</span>
              </div>
              <span className="text-lg font-bold text-slate-800">{property.garage}-Car • {property.lotSize}</span>
            </div>
          </div>

          {/* Description & Features */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">About this Home</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{property.description}</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2.5">Key Highlights & Upgrades</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {property.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vibe Analysis */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2.5">Lifestyle & Location Index</h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>Lake Erie Proximity</span>
                      <span className="font-bold text-indigo-900">{property.vibeScore.lakeLife}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${property.vibeScore.lakeLife}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>Family & School Community</span>
                      <span className="font-bold text-indigo-900">{property.vibeScore.familyFriendly}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${property.vibeScore.familyFriendly}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>Walkability & Dining</span>
                      <span className="font-bold text-indigo-900">{property.vibeScore.walkability}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${property.vibeScore.walkability}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>Peace & Privacy</span>
                      <span className="font-bold text-indigo-900">{property.vibeScore.quietSanctuary}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: `${property.vibeScore.quietSanctuary}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Mortgage snapshot & Holly's Representation */}
            <div className="space-y-4">
              <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-100">
                <span className="text-xs uppercase font-bold text-indigo-800 tracking-wider">
                  Estimated Monthly Payment
                </span>
                <div className="text-2xl font-bold text-slate-900 mt-1">
                  ~${estimatedTotal.toLocaleString()}<span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Principal & Interest (20% down):</span>
                    <span className="font-medium">${Math.round(monthlyPI).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Property Taxes (Annual ${property.annualTax}):</span>
                    <span className="font-medium">${Math.round(monthlyTax).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Insurance:</span>
                    <span className="font-medium">${Math.round(estimatedInsurance).toLocaleString()}</span>
                  </div>
                  {property.hoaFee > 0 && (
                    <div className="flex justify-between">
                      <span>HOA Dues:</span>
                      <span className="font-medium">${property.hoaFee}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Agent card */}
              <div className="bg-slate-900 text-white p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-700 flex items-center justify-center font-bold text-amber-300 text-sm">
                    HW
                  </div>
                  <div>
                    <div className="font-bold text-sm">{AGENT_INFO.name}, {AGENT_INFO.title}</div>
                    <div className="text-xs text-slate-400">{AGENT_INFO.brokerage}</div>
                  </div>
                </div>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  Ready to tour this home or review disclosures? Holly provides trusted, white-glove guidance from first showing to closing.
                </p>

                <div className="mt-4 pt-3 border-t border-slate-800 space-y-2 text-xs">
                  <a href={`tel:${AGENT_INFO.phoneRaw}`} className="flex items-center gap-2 text-emerald-400 hover:underline">
                    <Phone className="w-3.5 h-3.5" />
                    {AGENT_INFO.phone}
                  </a>
                  <a href={`mailto:${AGENT_INFO.email}`} className="flex items-center gap-2 text-indigo-300 hover:underline">
                    <Mail className="w-3.5 h-3.5" />
                    {AGENT_INFO.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setShowShowingForm(!showShowingForm)}
                  className="w-full mt-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  {showShowingForm ? 'Hide Showing Request' : 'Schedule Private Showing'}
                </button>
              </div>
            </div>
          </div>

          {/* Showing Request Form Drawer / Section */}
          {showShowingForm && (
            <div className="mt-6 p-6 bg-slate-50 border border-indigo-200 rounded-2xl animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Request a Private Tour for {property.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Holly Wilsey will confirm your appointment and provide access details.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-emerald-800">
                  <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                  <h4 className="font-bold text-sm">Showing Request Received!</h4>
                  <p className="text-xs mt-1">
                    Holly Wilsey has been notified and will contact you at {formData.phone || formData.email} shortly to confirm.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                        placeholder="name@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                        placeholder="(440) 555-0199"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Tour Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Time of Day</label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Morning (9am - 12pm)</option>
                        <option>Early Afternoon (12pm - 3pm)</option>
                        <option>Late Afternoon (3pm - 6pm)</option>
                        <option>Weekend Anytime</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Buyer Status</label>
                      <select
                        value={formData.buyerStatus}
                        onChange={(e) => setFormData({ ...formData, buyerStatus: e.target.value as ShowingRequest['buyerStatus'] })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option value="Pre-Approved">Pre-Approved for Mortgage</option>
                        <option value="Paying Cash">Paying Cash</option>
                        <option value="First-time Buyer">First-Time Buyer (Need Lender Referral)</option>
                        <option value="Looking to Sell First">Need to Sell Current Home First</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Questions for Holly</label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      placeholder="Any specific questions about updates, schools, or schedule flexibility..."
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowShowingForm(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-xs rounded-lg shadow-sm"
                    >
                      Submit Tour Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
