import React, { useState } from 'react';
import { Property } from '../types';
import { Sparkles, Compass, Heart, ArrowRight, RotateCcw, CheckCircle2, Home } from 'lucide-react';

interface PsychicMatcherProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onContactHolly: (matchContext: string) => void;
}

export const PsychicMatcher: React.FC<PsychicMatcherProps> = ({
  properties,
  onSelectProperty,
  onContactHolly,
}) => {
  const [step, setStep] = useState(1);
  const [vibe, setVibe] = useState<'lake' | 'historic' | 'suburban' | 'acreage'>('lake');
  const [mustHave, setMustHave] = useState<'kitchen' | 'yard' | 'fireplace' | 'basement'>('kitchen');
  const [priority, setPriority] = useState<'schools' | 'water' | 'walkable' | 'privacy'>('water');
  const [isRevealed, setIsRevealed] = useState(false);

  const calculateMatches = () => {
    return properties
      .map((p) => {
        let score = 70; // base score
        if (vibe === 'lake') score += (p.vibeScore.lakeLife - 50) * 0.4;
        if (vibe === 'historic' && (p.yearBuilt < 1960 || p.city === 'Amherst' || p.city === 'Lakewood')) score += 15;
        if (vibe === 'suburban' && (p.city === 'Avon' || p.city === 'Westlake')) score += 18;
        if (vibe === 'acreage' && (p.lotSize.includes('acres') || p.city === 'Elyria')) score += 20;

        if (priority === 'water') score += (p.vibeScore.lakeLife - 50) * 0.3;
        if (priority === 'schools') score += (p.vibeScore.familyFriendly - 50) * 0.3;
        if (priority === 'walkable') score += (p.vibeScore.walkability - 50) * 0.3;
        if (priority === 'privacy') score += (p.vibeScore.quietSanctuary - 50) * 0.3;

        // Cap score between 75 and 99
        const finalScore = Math.min(99, Math.max(75, Math.round(score)));
        return { property: p, score: finalScore };
      })
      .sort((a, b) => b.score - a.score);
  };

  const getPersona = () => {
    if (vibe === 'lake') {
      return {
        title: 'The Lake Erie Coastal Visionary',
        desc: 'You thrive when the water is near, summer sunsets are a daily ritual, and your home feels like an everyday vacation retreat.',
        idealAreas: ['Avon Lake', 'Lorain Lakeview Park', 'Vermilion Harbor'],
      };
    }
    if (vibe === 'historic') {
      return {
        title: 'The Heritage & Character Connoisseur',
        desc: 'Cookie-cutter houses aren’t for you. You appreciate authentic sandstone craftsmanship, front porch greetings, and timeless community roots.',
        idealAreas: ['Amherst Historic District', 'Lakewood', 'Vermilion Harbour Town'],
      };
    }
    if (vibe === 'suburban') {
      return {
        title: 'The Premier Lifestyle Architect',
        desc: 'You value top-tier school districts, modern open-concept floorplans, immaculate neighborhood greens, and upscale shopping convenience.',
        idealAreas: ['Avon', 'Westlake / Crocker Park', 'Avon Lake'],
      };
    }
    return {
      title: 'The Private Sanctuary Seeker',
      desc: 'You need room to breathe, private wooded boundaries, workshop space, and serene Ohio nature without HOA restrictions.',
      idealAreas: ['Amherst Township', 'Midview / Elyria', 'Sheffield Village'],
    };
  };

  const matches = calculateMatches();
  const persona = getPersona();

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleReset = () => {
    setStep(1);
    setIsRevealed(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300/80 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          The Psychic Spoon Matchmaker
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
          Uncover Your Intuitive Home Destiny
        </h2>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
          Finding the right home is more than square feet and bedrooms—it’s finding where your lifestyle, intuition, and community rhythm align. Answer 3 quick questions to reveal your customized Northeast Ohio match.
        </p>
      </div>

      {!isRevealed ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-10">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between max-w-md mx-auto mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step >= s
                      ? 'bg-indigo-700 text-white shadow-md shadow-indigo-700/30'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-16 sm:w-24 h-1 mx-2 rounded-full transition-all ${
                      step > s ? 'bg-indigo-600' : 'bg-slate-100'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Living Vibe */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Question 1 of 3</span>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                  What is your soul's everyday living rhythm?
                </h3>
                <p className="text-xs text-slate-500 mt-1">Select the atmosphere that calls to you most:</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2">
                {[
                  {
                    id: 'lake',
                    title: 'Coastal Lake Erie Breeze',
                    desc: 'Sunsets over the water, morning beach walks, marina boat slips, and relaxed shoreline air.',
                    icon: '🌊',
                  },
                  {
                    id: 'historic',
                    title: 'Timeless Small-Town Character',
                    desc: 'Historic sandstone architecture, strollable main street shops, and front-porch lemonade chats.',
                    icon: '🏛️',
                  },
                  {
                    id: 'suburban',
                    title: 'Modern Suburban Luxury',
                    desc: 'Top-tier schools, premier manicured neighborhoods, new chef kitchens, and high-end retail.',
                    icon: '✨',
                  },
                  {
                    id: 'acreage',
                    title: 'Sprawling Nature & Privacy',
                    desc: 'Acreage, wooded backdrops, space for a workshop or garden, and tranquil quiet nights.',
                    icon: '🌲',
                  },
                ].map((opt) => (
                  <div
                    key={opt.id}
                    onClick={() => setVibe(opt.id as any)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                      vibe === opt.id
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-2xl mb-2">{opt.icon}</div>
                    <h4 className="font-bold text-slate-900 text-sm">{opt.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{opt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm rounded-xl shadow-md flex items-center gap-2 active:scale-98 transition-all"
                >
                  Continue to Question 2
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Must Haves */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Question 2 of 3</span>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                  Which feature makes a house truly feel like home?
                </h3>
                <p className="text-xs text-slate-500 mt-1">Choose your favorite sanctuary element:</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2">
                {[
                  {
                    id: 'kitchen',
                    title: "Gourmet Chef's Kitchen",
                    desc: 'Sprawling quartz island, gas cooking, and open-plan seating for holiday entertaining.',
                    icon: '🍳',
                  },
                  {
                    id: 'yard',
                    title: 'Fenced Yard & Outdoor Living',
                    desc: 'Trex deck, firepit patio, room for dogs and summer barbecues under the stars.',
                    icon: '🌿',
                  },
                  {
                    id: 'fireplace',
                    title: 'Cozy Fireplace & Front Porch',
                    desc: 'Original character, warming hearth in Ohio winters, and quintessential curb appeal.',
                    icon: '🔥',
                  },
                  {
                    id: 'basement',
                    title: 'Finished Lower Level Lounge',
                    desc: 'Home theater, game room, bar setup, or dedicated workout studio for year-round fun.',
                    icon: '🎬',
                  },
                ].map((opt) => (
                  <div
                    key={opt.id}
                    onClick={() => setMustHave(opt.id as any)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                      mustHave === opt.id
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-2xl mb-2">{opt.icon}</div>
                    <h4 className="font-bold text-slate-900 text-sm">{opt.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{opt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 text-slate-600 hover:text-slate-800 text-sm font-semibold"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-8 py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm rounded-xl shadow-md flex items-center gap-2 active:scale-98 transition-all"
                >
                  Continue to Final Question
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Priority */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Question 3 of 3</span>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                  What is your top community priority?
                </h3>
                <p className="text-xs text-slate-500 mt-1">How do you envision connecting with your neighborhood?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2">
                {[
                  {
                    id: 'water',
                    title: 'Lake Erie & Park Access',
                    desc: 'Boating, beach parks, sunset paths, and waterfront dining.',
                    icon: '⛵',
                  },
                  {
                    id: 'schools',
                    title: 'Premier Public Schools',
                    desc: 'Academic excellence, award-winning athletics, and strong family community.',
                    icon: '🎓',
                  },
                  {
                    id: 'walkable',
                    title: 'Walkability & Coffee Shops',
                    desc: 'Strolling to local cafes, bakeries, parks, and dinner without driving.',
                    icon: '☕',
                  },
                  {
                    id: 'privacy',
                    title: 'Quiet Seclusion & Elbow Room',
                    desc: 'Minimal through-traffic, low density, starry skies, and true peace.',
                    icon: '🌌',
                  },
                ].map((opt) => (
                  <div
                    key={opt.id}
                    onClick={() => setPriority(opt.id as any)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                      priority === opt.id
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-2xl mb-2">{opt.icon}</div>
                    <h4 className="font-bold text-slate-900 text-sm">{opt.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{opt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3 text-slate-600 hover:text-slate-800 text-sm font-semibold"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleReveal}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 hover:opacity-95 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-900/30 flex items-center gap-2 active:scale-98 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Reveal My Intuitive Matches
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Results Section */
        <div className="space-y-8 animate-fade-in">
          {/* Persona Card */}
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-indigo-900/40">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Your Psychic Match Archetype
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
                {persona.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6 font-light">
                {persona.desc}
              </p>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block mb-2">
                  Top Recommended Communities for You:
                </span>
                <div className="flex flex-wrap gap-2">
                  {persona.idealAreas.map((area, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600/40 border border-indigo-400/30 text-white text-xs font-medium"
                    >
                      📍 {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onContactHolly(`Matched as "${persona.title}"`)}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Have Holly Curate Pocket Listings for Me
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>

          {/* Matched Properties */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-serif text-2xl font-bold text-slate-900">
                  Your Top Property Soulmates
                </h4>
                <p className="text-xs text-slate-500">
                  Ranked by compatibility with your chosen lifestyle criteria
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {matches.slice(0, 3).map(({ property, score }) => (
                <div
                  key={property.id}
                  onClick={() => onSelectProperty(property)}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-16/10 overflow-hidden">
                    <img
                      src={property.imageUrl}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-indigo-900 text-white px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>{score}% Match</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white px-2.5 py-1 rounded-md text-sm font-bold">
                      ${property.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        {property.city}, OH • {property.bedrooms} Beds, {property.bathrooms} Baths
                      </span>
                      <h5 className="font-bold text-slate-900 text-sm mt-0.5 line-clamp-1 group-hover:text-indigo-700">
                        {property.title}
                      </h5>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                        {property.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-indigo-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        Fits your rhythm
                      </span>
                      <span className="text-slate-400 group-hover:text-slate-700 font-medium">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
