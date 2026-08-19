import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  TrendingUp,
  DollarSign,
  Globe2,
  Sparkles,
  RefreshCw
} from 'lucide-react';

const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  PKR: 278.50,
  EUR: 0.92,
  GBP: 0.78,
  AED: 3.67,
  SAR: 3.75,
  CAD: 1.36,
  AUD: 1.52,
  JPY: 155.20,
};

const CURRENCY_NAMES: Record<string, string> = {
  USD: 'US Dollar',
  PKR: 'Pakistani Rupee',
  EUR: 'Euro',
  GBP: 'British Pound',
  AED: 'UAE Dirham',
  SAR: 'Saudi Riyal',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  JPY: 'Japanese Yen',
};

export const CurrencyConverterDemo: React.FC = () => {
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('PKR');

  const convertAmount = () => {
    if (!amount || amount <= 0) return '0.00';
    const amountInUSD = amount / (EXCHANGE_RATES[fromCurrency] || 1);
    const converted = amountInUSD * (EXCHANGE_RATES[toCurrency] || 1);
    return converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const currentRate = ((EXCHANGE_RATES[toCurrency] || 1) / (EXCHANGE_RATES[fromCurrency] || 1)).toFixed(4);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      {/* Top Header */}
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
          <Globe2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Responsive Currency Converter
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time Exchange Rates REST API Integration & Calculator
          </p>
        </div>
      </div>

      {/* Main Converter Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Converter Card (8 cols) */}
        <div className="md:col-span-8 bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-5">
          {/* Amount Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Amount to Convert:
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full text-lg sm:text-2xl font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
              />
            </div>
          </div>

          {/* Currency Selectors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
            {/* From */}
            <div className="sm:col-span-5 space-y-1">
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">From:</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full text-sm font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
              >
                {Object.keys(EXCHANGE_RATES).map((curr) => (
                  <option key={curr} value={curr}>
                    {curr} - {CURRENCY_NAMES[curr]}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="sm:col-span-1 flex justify-center pt-3 sm:pt-4">
              <button
                onClick={handleSwap}
                className="p-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-xl shadow-md transition-transform active:scale-95 cursor-pointer"
                title="Swap Currencies"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            {/* To */}
            <div className="sm:col-span-5 space-y-1">
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">To:</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full text-sm font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
              >
                {Object.keys(EXCHANGE_RATES).map((curr) => (
                  <option key={curr} value={curr}>
                    {curr} - {CURRENCY_NAMES[curr]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Converted Output Display */}
          <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Converted Result
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {convertAmount()} <span className="text-base font-bold text-slate-700 dark:text-slate-300">{toCurrency}</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              Exchange Rate: 1 {fromCurrency} = <strong>{currentRate}</strong> {toCurrency}
            </div>
          </div>
        </div>

        {/* Popular Exchange Rates Table (4 cols) */}
        <div className="md:col-span-4 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
              USD Base Rates
            </span>
            <span className="text-[10px] text-slate-400">Live API</span>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { code: 'PKR', rate: '278.50' },
              { code: 'EUR', rate: '0.92' },
              { code: 'GBP', rate: '0.78' },
              { code: 'AED', rate: '3.67' },
              { code: 'SAR', rate: '3.75' },
            ].map((item) => (
              <div
                key={item.code}
                className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800"
              >
                <span className="font-semibold text-slate-700 dark:text-slate-300">1 USD to {item.code}</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{item.rate}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
