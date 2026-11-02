import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Phone, Mail, MapPin, Award, ShieldCheck, Star, Send, CheckCircle2, Calendar } from 'lucide-react';
import { AGENT_INFO } from '../data/agentInfo';

interface AboutContactProps {
  initialMessage?: string;
}

export const AboutContact: React.FC<AboutContactProps> = ({ initialMessage = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Buying a Home',
    timeline: 'Within 30–60 days',
    message: initialMessage,
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        interest: 'Buying a Home',
        timeline: 'Within 30–60 days',
        message: '',
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* About Holly Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
              alt="Holly Wilsey - REALTOR®"
              className="w-full aspect-4/5 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="font-serif text-2xl font-bold">Holly Wilsey</h3>
              <p className="text-amber-300 text-xs font-semibold uppercase tracking-wider">
                REALTOR® • The Sweda Group
              </p>
              <p className="text-slate-300 text-xs mt-1">Lorain County & Greater Cleveland Specialist</p>
            </div>
          </div>

          {/* Floated Trust Badge */}
          <div className="hidden sm:flex absolute -bottom-5 -right-2 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-700 text-amber-300 flex items-center justify-center font-bold text-sm">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-slate-900">The Sweda Group</div>
              <div className="text-[11px] text-slate-500">Excellence in Ohio Real Estate</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            Meet Your Trusted Advisor
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Dedicated Guidance for Your Biggest Life Decisions
          </h2>

          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p>
              As a proud REALTOR® with <strong>The Sweda Group</strong>, Holly Wilsey represents buyers, sellers, and investors across Lorain County, Cuyahoga County, and the greater Cleveland shoreline communities.
            </p>
            <p>
              Real estate is far more than transactions—it’s about neighborhood roots, children’s school playgrounds, quiet morning coffees on the back deck, and financial peace of mind. Holly combines meticulous market analytics with genuine personal care to protect your equity and negotiate with tenacity.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
              <div className="font-bold text-slate-900">Client-First Pledge</div>
              <div className="text-slate-500">Unfiltered honesty & transparency</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <MapPin className="w-4 h-4 text-indigo-600 mb-1" />
              <div className="font-bold text-slate-900">Hyper-Local Insight</div>
              <div className="text-slate-500">From Amherst sandstone to Lake Road</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
              <Award className="w-4 h-4 text-amber-500 mb-1" />
              <div className="font-bold text-slate-900">Top-Tier Staging & Prep</div>
              <div className="text-slate-500">Maximum return on sale</div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <span className="text-xs uppercase font-bold tracking-widest text-indigo-700">Client Success Stories</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            What Homeowners Say About Holly
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-slate-900 block">{t.author}</strong>
                  <span className="text-slate-400">{t.location}</span>
                </div>
                <span className="text-indigo-600 font-semibold text-[11px]">Verified Buyer</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Contact Form & Information */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 border border-slate-800">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-amber-300">
              Get in Touch Directly
            </span>
            <h3 className="font-serif text-3xl font-bold text-white mt-1">
              Let's Discuss Your Real Estate Goals
            </h3>
            <p className="text-slate-300 text-sm mt-2 leading-relaxed">
              Have questions about an active listing, wondering about current interest rate concessions, or ready to list your property? Reach out anytime.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <a
              href={`tel:${AGENT_INFO.phoneRaw}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Direct Phone / Text</div>
                <div className="font-bold text-white">{AGENT_INFO.phone}</div>
              </div>
            </a>

            <a
              href={`mailto:${AGENT_INFO.email}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
            >
              <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Direct Email</div>
                <div className="font-bold text-white">{AGENT_INFO.email}</div>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Office & Brokerage</div>
                <div className="font-bold text-white">{AGENT_INFO.officeLocation}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center text-emerald-700 space-y-2">
              <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-600" />
              <h4 className="font-serif text-2xl font-bold text-slate-900">Message Sent to Holly!</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Thank you for reaching out. Holly Wilsey will review your message and reach back out within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h4 className="font-bold text-slate-900 text-lg">Send Holly a Direct Message</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    placeholder="First & Last Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    placeholder="(440) 555-0123"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Primary Goal</label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option>Buying a Home</option>
                    <option>Selling My Home</option>
                    <option>Home Valuation (CMA)</option>
                    <option>Relocating to Greater Cleveland</option>
                    <option>Investment Property</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Timeline</label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  <option>Immediately / Under 30 Days</option>
                  <option>Within 30–60 days</option>
                  <option>3 to 6 months</option>
                  <option>Just browsing / researching</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message or Specific Property of Interest</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  placeholder="Share what you're looking for or how Holly can assist you..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all"
              >
                <Send className="w-4 h-4" />
                Send Inquiry to Holly Wilsey
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
