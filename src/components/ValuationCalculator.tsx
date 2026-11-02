import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Home, CheckCircle2, ShieldCheck, ArrowRight, Award } from 'lucide-react';

interface ValuationCalculatorProps {
  onScheduleCMA: (propertyDetails: string) => void;
}

export const ValuationCalculator: React.FC<ValuationCalculatorProps> = ({ onScheduleCMA }) => {
  const [city, setCity] = useState('Amherst');
  const [sqft, setSqft] = useState(2200);
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [condition, setCondition] = useState<'turnkey' | 'good' | 'dated'>('good');
  const [upgrades, setUpgrades] = useState({
    kitchen: true,
    roof: false,
    basement: true,
    hvac: false,
  });
  const [mortgageBalance, setMortgageBalance] = useState(120000);
  const [requestedCMA, setRequestedCMA] = useState(false);

  // Base price per sqft by market
  const cityPricePerSqFt: Record<string, number> = {
    'Avon Lake': 195,
    'Avon': 200,
    'Westlake': 210,
    'Lakewood': 190,
    'Amherst': 165,
    'Vermilion': 170,
    'Elyria': 135,
    'Lorain': 130,
    'North Ridgeville': 160,
  };

  const baseRate = cityPricePerSqFt[city] || 165;
  let multiplier = 1.0;
  if (condition === 'turnkey') multiplier += 0.08;
  if (condition === 'dated') multiplier -= 0.10;

  let upgradeBonus = 0;
  if (upgrades.kitchen) upgradeBonus += 15000;
  if (upgrades.roof) upgradeBonus += 10000;
  if (upgrades.basement) upgradeBonus += 12000;
  if (upgrades.hvac) upgradeBonus += 8000;

  const estimatedValue = Math.round((sqft * baseRate * multiplier) + upgradeBonus);
  const lowRange = Math.round(estimatedValue * 0.95);
  const highRange = Math.round(estimatedValue * 1.06);

  // Estimated closing costs ~ 7% (agent commission + title/transfer fees)
  const estimatedSellingCosts = Math.round(estimatedValue * 0.07);
  const estimatedNetProceeds = Math.max(0, estimatedValue - mortgageBalance - estimatedSellingCosts);

  const handleRequestCMA = () => {
    onScheduleCMA(
      `${beds}bd/${baths}ba, ${sqft} sqft in ${city}. Est: $${estimatedValue.toLocaleString()}`
    );
    setRequestedCMA(true);
    setTimeout(() => setRequestedCMA(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Seller Equity & Market Intelligence
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
          What is Your Northeast Ohio Home Worth?
        </h2>
        <p className="text-slate-600 text-sm mt-2">
          Get an instant automated valuation snapshot based on current Lorain County and Greater Cleveland MLS sales data, then request Holly Wilsey's in-depth human valuation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Municipality / City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white focus:ring-2 focus:ring-indigo-100 outline-hidden"
              >
                {Object.keys(cityPricePerSqFt).map((c) => (
                  <option key={c} value={c}>
                    {c}, OH
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Square Footage ({sqft} sqft)
              </label>
              <input
                type="range"
                min="900"
                max="5000"
                step="50"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full accent-indigo-700"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>900 sqft</span>
                <span className="font-bold text-indigo-700">{sqft.toLocaleString()} sqft</span>
                <span>5,000+ sqft</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Bedrooms</label>
              <div className="flex gap-1">
                {[2, 3, 4, 5].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBeds(b)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                      beds === b ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Bathrooms</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBaths(b)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                      baths === b ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                <option value="turnkey">Turnkey / Remodeled</option>
                <option value="good">Good / Well-Kept</option>
                <option value="dated">Needs Cosmetic TLC</option>
              </select>
            </div>
          </div>

          {/* Upgrades */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-2">
              Recent Capital Upgrades (Past 5 Years)
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { key: 'kitchen', label: 'Kitchen or Bath Remodel' },
                { key: 'roof', label: 'New Architectural Roof' },
                { key: 'basement', label: 'Finished Basement Living' },
                { key: 'hvac', label: 'New Furnace / AC' },
              ].map(({ key, label }) => {
                const checked = upgrades[key as keyof typeof upgrades];
                return (
                  <label
                    key={key}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer select-none transition-colors ${
                      checked
                        ? 'border-indigo-600 bg-indigo-50/60 text-indigo-950 font-semibold'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setUpgrades({ ...upgrades, [key]: e.target.checked })
                      }
                      className="accent-indigo-700 rounded"
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Mortgage balance for net proceeds */}
          <div className="pt-2">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold uppercase text-slate-600">
                Current Mortgage Balance (For Net Equity Estimate)
              </label>
              <span className="text-xs font-bold text-slate-800">
                ${mortgageBalance.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="400000"
              step="10000"
              value={mortgageBalance}
              onChange={(e) => setMortgageBalance(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        {/* Output Card (5 Cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-wider uppercase">
              <TrendingUp className="w-4 h-4" />
              <span>Market Snapshot</span>
            </div>
            <span className="text-[11px] text-slate-400">{city}, OH</span>
          </div>

          <div className="py-6 text-center">
            <span className="text-xs text-slate-400 font-medium">Estimated Home Market Value</span>
            <div className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mt-1">
              ${estimatedValue.toLocaleString()}
            </div>
            <div className="text-xs text-indigo-200 mt-2 font-medium">
              Estimated Range: ${lowRange.toLocaleString()} – ${highRange.toLocaleString()}
            </div>
          </div>

          {/* Net Proceeds Breakdown */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Avg {city} Price/SqFt:</span>
              <span className="font-bold text-white">${baseRate}/sqft</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Est. Closing & Title Costs (~7%):</span>
              <span className="font-bold text-slate-300">-${estimatedSellingCosts.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Mortgage Payoff:</span>
              <span className="font-bold text-slate-300">-${mortgageBalance.toLocaleString()}</span>
            </div>
            <div className="pt-2 border-t border-white/15 flex justify-between text-sm">
              <span className="font-bold text-emerald-400">Estimated Cash at Closing:</span>
              <span className="font-bold text-emerald-400">${estimatedNetProceeds.toLocaleString()}</span>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6">
            <button
              type="button"
              onClick={handleRequestCMA}
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <Award className="w-4 h-4" />
              {requestedCMA ? 'CMA Request Sent!' : "Request Holly's In-Person CMA"}
            </button>
            <p className="text-[11px] text-slate-400 text-center mt-2.5 leading-tight">
              An online algorithm can't see your granite or crown molding. Holly provides a comprehensive, complimentary local market evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
