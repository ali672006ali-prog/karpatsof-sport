import React from 'react';
import { Trophy, Flame, Heart, RefreshCw, Radio, Search } from 'lucide-react';

interface HeaderProps {
  activeTab: 'matches' | 'standings' | 'favorites';
  setActiveTab: (tab: 'matches' | 'standings' | 'favorites') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm,
  onRefresh,
  isRefreshing,
}) => {
  return (
    <header className="bg-emerald-950 text-white shadow-lg sticky top-0 z-30 font-sans" dir="rtl">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-emerald-900">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-emerald-500 to-green-400 p-2 rounded-xl text-emerald-950 shadow-md transform rotate-3">
              <Trophy className="h-6 w-6" id="logo-trophy-icon" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
                <span>خربتشوف اسبورت</span>
                <span className="text-[10px] bg-amber-400 text-emerald-950 px-1.5 py-0.5 rounded font-black uppercase">LIVE</span>
              </h1>
              <p className="text-[10px] text-emerald-300 font-medium -mt-0.5">مباريات كأس العالم والبطولات العالمية مباشرة</p>
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex relative max-w-xs w-full">
            <input
              type="text"
              placeholder="ابحث عن فريق أو بطولة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-emerald-900/60 border border-emerald-800 text-xs px-4 py-2 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-emerald-900 text-white placeholder-emerald-400/70"
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-emerald-400/70 pointer-events-none" />
          </div>

          {/* Settings & Toggle Actions */}
          <div className="flex items-center gap-3">
            {/* Refresh button */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-xl bg-emerald-900/50 hover:bg-emerald-900 border border-emerald-800/60 text-emerald-200 hover:text-white transition-all disabled:opacity-50"
              title="تحديث البيانات"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between overflow-x-auto scrollbar-none py-1.5 gap-6">
          <nav className="flex space-x-reverse space-x-1" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('matches')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeTab === 'matches'
                  ? 'bg-white text-emerald-950 shadow-md'
                  : 'text-emerald-100 hover:text-white hover:bg-emerald-900/30'
              }`}
            >
              <Radio className={`h-4 w-4 ${activeTab === 'matches' ? 'text-emerald-600' : 'text-emerald-300'}`} />
              <span>مباريات اليوم</span>
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
            </button>

            <button
              onClick={() => setActiveTab('standings')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeTab === 'standings'
                  ? 'bg-white text-emerald-950 shadow-md'
                  : 'text-emerald-100 hover:text-white hover:bg-emerald-900/30'
              }`}
            >
              <Trophy className={`h-4 w-4 ${activeTab === 'standings' ? 'text-emerald-600' : 'text-emerald-300'}`} />
              <span>جدول الترتيب</span>
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeTab === 'favorites'
                  ? 'bg-white text-emerald-950 shadow-md'
                  : 'text-emerald-100 hover:text-white hover:bg-emerald-900/30'
              }`}
            >
              <Heart className={`h-4 w-4 ${activeTab === 'favorites' ? 'fill-orange-500 text-orange-500' : 'text-emerald-300'}`} />
              <span>الفِرَق المفضلة</span>
            </button>
          </nav>

          {/* Quick API status indicator */}
          <div className="hidden lg:flex items-center gap-1.5 text-[10px] text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>المصدر: API-Football (مباشر)</span>
          </div>
        </div>

        {/* Mobile Search bar */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="ابحث عن فريق أو بطولة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-emerald-900/60 border border-emerald-800 text-xs px-4 py-2 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:bg-emerald-900 text-white placeholder-emerald-400/70"
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-emerald-400/70 pointer-events-none" />
          </div>
        </div>
      </div>
    </header>
  );
};
