import React, { useState } from 'react';
import { DollarSign, Percent, Calendar, Shield, HelpCircle, ArrowRight } from 'lucide-react';

export const MortgageCalculator: React.FC = () => {
  const [homePrice, setHomePrice] = useState(380000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [loanTermYears, setLoanTermYears] = useState(30);
  const [interestRate, setInterestRate] = useState(6.75);
  const [countyTaxRate, setCountyTaxRate] = useState(1.9); // Lorain County average ~1.9%
  const [annualInsurance, setAnnualInsurance] = useState(1400);
  const [hoaMonthly, setHoaMonthly] = useState(35);

  const downPaymentAmount = Math.round((homePrice * downPaymentPercent) / 100);
  const principal = homePrice - downPaymentAmount;

  // Monthly P&I
  const monthlyInterestRate = interestRate / 100 / 12;
  const totalMonths = loanTermYears * 12;
  const monthlyPI =
    monthlyInterestRate === 0
      ? principal / totalMonths
      : (principal *
          (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths))) /
        (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);

  // Monthly taxes and insurance
  const monthlyTax = (homePrice * (countyTaxRate / 100)) / 12;
  const monthlyInsurance = annualInsurance / 12;
  const pmiMonthly = downPaymentPercent < 20 ? (principal * 0.007) / 12 : 0;
  const totalMonthlyPayment = Math.round(monthlyPI + monthlyTax + monthlyInsurance + hoaMonthly + pmiMonthly);

  const totalLoanRepayment = monthlyPI * totalMonths;
  const totalInterestPaid = Math.round(totalLoanRepayment - principal);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Financial Planning Tool
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
          Ohio Mortgage & Payment Estimator
        </h2>
        <p className="text-slate-600 text-sm mt-2">
          Calculate your accurate monthly investment including Lorain & Cuyahoga county property taxes, insurance, and interest breakdown.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg space-y-6">
          {/* Home Price */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase text-slate-600">Home Purchase Price</label>
              <span className="text-base font-bold text-indigo-900 font-sans">
                ${homePrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="150000"
              max="900000"
              step="5000"
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full accent-indigo-700"
            />
          </div>

          {/* Down Payment */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold uppercase text-slate-600">
                  Down Payment ({downPaymentPercent}%)
                </label>
                <span className="text-xs font-bold text-slate-800">
                  ${downPaymentAmount.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-indigo-700"
              />
              <div className="flex gap-1 mt-2">
                {[5, 10, 20].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPaymentPercent(pct)}
                    className={`flex-1 py-1 text-xs rounded-md font-semibold ${
                      downPaymentPercent === pct ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold uppercase text-slate-600">Interest Rate</label>
                <span className="text-xs font-bold text-slate-800">{interestRate}%</span>
              </div>
              <input
                type="range"
                min="4.5"
                max="9.0"
                step="0.125"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-indigo-700"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-2">
                <span>4.5%</span>
                <span>Current avg ~6.75%</span>
                <span>9.0%</span>
              </div>
            </div>
          </div>

          {/* Term & County Taxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Loan Duration
              </label>
              <div className="flex gap-2">
                {[30, 15].map((yrs) => (
                  <button
                    key={yrs}
                    type="button"
                    onClick={() => setLoanTermYears(yrs)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      loanTermYears === yrs
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {yrs} Years Fixed
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                County Property Tax Rate
              </label>
              <select
                value={countyTaxRate}
                onChange={(e) => setCountyTaxRate(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value={1.9}>Lorain County (~1.9% effective)</option>
                <option value={2.2}>Cuyahoga County (~2.2% effective)</option>
                <option value={1.6}>Erie County (~1.6% effective)</option>
              </select>
            </div>
          </div>

          {/* HOA & Insurance */}
          <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
            <div>
              <label className="block font-bold text-slate-600 mb-1">Annual Home Insurance</label>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-slate-400">$</span>
                <input
                  type="number"
                  value={annualInsurance}
                  onChange={(e) => setAnnualInsurance(Number(e.target.value))}
                  className="w-full pl-6 pr-2 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
            <div>
              <label className="block font-bold text-slate-600 mb-1">Monthly HOA / Condo Fee</label>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-slate-400">$</span>
                <input
                  type="number"
                  value={hoaMonthly}
                  onChange={(e) => setHoaMonthly(Number(e.target.value))}
                  className="w-full pl-6 pr-2 py-1.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
          <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">
            Total Monthly Payment
          </span>
          <div className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mt-1 mb-6">
            ${totalMonthlyPayment.toLocaleString()}
            <span className="text-sm font-sans font-normal text-slate-400">/mo</span>
          </div>

          {/* Breakdown Items */}
          <div className="space-y-3 pb-6 border-b border-slate-800 text-xs">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                <span>Principal & Interest:</span>
              </span>
              <span className="font-bold">${Math.round(monthlyPI).toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span>County Property Taxes:</span>
              </span>
              <span className="font-bold">${Math.round(monthlyTax).toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span>Homeowners Insurance:</span>
              </span>
              <span className="font-bold">${Math.round(monthlyInsurance).toLocaleString()}</span>
            </div>

            {hoaMonthly > 0 && (
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                  <span>HOA Dues:</span>
                </span>
                <span className="font-bold">${hoaMonthly}</span>
              </div>
            )}

            {pmiMonthly > 0 && (
              <div className="flex justify-between items-center text-amber-200">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300"></span>
                  <span>Private Mortgage Ins (PMI &lt;20%):</span>
                </span>
                <span className="font-bold">${Math.round(pmiMonthly)}</span>
              </div>
            )}
          </div>

          {/* Loan Total Details */}
          <div className="pt-4 space-y-1.5 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span>Loan Principal:</span>
              <span className="text-white font-medium">${principal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest Over {loanTermYears} Yrs:</span>
              <span className="text-white font-medium">${totalInterestPaid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Loan-to-Value (LTV):</span>
              <span className="text-white font-medium">{100 - downPaymentPercent}%</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <div className="bg-white/10 rounded-xl p-3 text-xs text-slate-300">
              💡 <strong>Lender Advice:</strong> Holly Wilsey partners with trusted Northeast Ohio lenders who can get you pre-approved in under 24 hours with competitive local rates.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
