/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { MatchCard } from './components/MatchCard';
import { StandingsTable } from './components/StandingsTable';
import { MatchDetails } from './components/MatchDetails';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { Match, StandingRow, TeamLineup, MatchEvent } from './types';
import { 
  API_KEY as DEFAULT_API_KEY, 
  API_BASE_URL, 
  MOCK_MATCHES, 
  MOCK_STANDINGS, 
  MOCK_LINEUP_HOME, 
  MOCK_LINEUP_AWAY, 
  MOCK_EVENTS,
  SUPPORTED_LEAGUES
} from './constants';
import { 
  Calendar, 
  Trophy, 
  Heart, 
  Info, 
  AlertTriangle, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Radio,
  Star,
  RefreshCw,
  Search
} from 'lucide-react';

// ============================================================================
// CRITICAL: DEFINE THE API KEY IN EXACTLY ONE PLACE
// You can change or replace this key here. It is used for all fetch requests.
// ============================================================================
const API_KEY = DEFAULT_API_KEY;

export default function App() {
  // --- STATE MANAGEMENT ---
  const [activeTab, setActiveTab] = useState<'matches' | 'standings' | 'favorites'>('matches');
  const [useRealApi, setUseRealApi] = useState<boolean>(true); // Strictly API-only by default as requested
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Date Filters (Yesterday / Today / Tomorrow)
  const [dateFilter, setDateFilter] = useState<'yesterday' | 'today' | 'tomorrow'>('today');
  const [customDate, setCustomDate] = useState<string>(getFormattedDate(0));

  // League Filters
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState<number | null>(null);

  // Core Data State
  const [matches, setMatches] = useState<Match[]>([]);
  const [standings, setStandings] = useState<StandingRow[]>([]);
  const [favoriteTeams, setFavoriteTeams] = useState<number[]>([]);
  const [favoriteTeamNames, setFavoriteTeamNames] = useState<string[]>([]);
  
  // Selected League for Standings tab
  const [selectedStandingsLeagueId, setSelectedStandingsLeagueId] = useState<number>(39); // Default EPL

  // Match Details View State
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [lineupHome, setLineupHome] = useState<TeamLineup | null>(null);
  const [lineupAway, setLineupAway] = useState<TeamLineup | null>(null);
  const [events, setEvents] = useState<MatchEvent[]>([]);

  // Loading and Error Statuses
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingDetails, setIsLoadingDetails] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [detailsError, setDetailsError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // --- TIME HELPERS ---
  function getFormattedDate(offset: number): string {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // --- LOCAL STORAGE SYNC ---
  useEffect(() => {
    // Load favorites on mount
    const savedFavIds = localStorage.getItem('launchpad_favorite_team_ids');
    const savedFavNames = localStorage.getItem('launchpad_favorite_team_names');
    if (savedFavIds) {
      try {
        setFavoriteTeams(JSON.parse(savedFavIds));
      } catch (e) {
        console.error('Failed to load favorite teams', e);
      }
    }
    if (savedFavNames) {
      try {
        setFavoriteTeamNames(JSON.parse(savedFavNames));
      } catch (e) {
        console.error('Failed to load favorite team names', e);
      }
    }
  }, []);

  // Update date filter handler
  const handleDateFilterChange = (filter: 'yesterday' | 'today' | 'tomorrow') => {
    setDateFilter(filter);
    if (filter === 'yesterday') {
      setCustomDate(getFormattedDate(-1));
    } else if (filter === 'today') {
      setCustomDate(getFormattedDate(0));
    } else {
      setCustomDate(getFormattedDate(1));
    }
    // Close match details when shifting dates
    setSelectedMatch(null);
  };

  // --- TOGGLE FAVORITE TEAM ---
  const handleToggleFavoriteTeam = (teamId: number, teamName: string) => {
    let updatedIds: number[];
    let updatedNames: string[];

    if (favoriteTeams.includes(teamId)) {
      updatedIds = favoriteTeams.filter(id => id !== teamId);
      updatedNames = favoriteTeamNames.filter(name => name !== teamName);
    } else {
      updatedIds = [...favoriteTeams, teamId];
      updatedNames = [...favoriteTeamNames, teamName];
    }

    setFavoriteTeams(updatedIds);
    setFavoriteTeamNames(updatedNames);
    localStorage.setItem('launchpad_favorite_team_ids', JSON.stringify(updatedIds));
    localStorage.setItem('launchpad_favorite_team_names', JSON.stringify(updatedNames));
  };

  // --- DATA FETCHING ENGINE ---
  // Fetch fixtures (matches)
  const fetchMatchesData = async (isSilent = false) => {
    if (!isSilent) setIsLoading(true);
    setError(null);

    try {
      let endpoint = `${API_BASE_URL}/fixtures?date=${customDate}`;
      
      // Special routing for World Cup (USA 2026) or league-specific dates
      if (selectedLeagueFilter === 1) {
        endpoint = `${API_BASE_URL}/fixtures?league=1&season=2026`;
      } else if (selectedLeagueFilter !== null) {
        endpoint = `${API_BASE_URL}/fixtures?date=${customDate}&league=${selectedLeagueFilter}`;
      }

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY,
        }
      });

      if (!response.ok) {
        throw new Error('فشل الاتصال بالخادم. يرجى التحقق من مفتاح API أو المحاولة لاحقاً.');
      }

      const data = await response.json();
      
      if (data.errors && Object.keys(data.errors).length > 0) {
        const errorMsg = Object.values(data.errors).join(', ');
        throw new Error(`خطأ من المزود: ${errorMsg || 'يرجى التحقق من اشتراك API-Football وحصة الاستخدام اليومية.'}`);
      }

      if (!data.response || data.response.length === 0) {
        setMatches([]);
      } else {
        setMatches(data.response);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'عذراً، حدث خطأ أثناء تحميل المباريات. يرجى التأكد من حصة الاستخدام اليومية لمفتاح API.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch league standings
  const fetchStandingsData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const season = selectedStandingsLeagueId === 1 ? '2026' : '2025';
      const response = await fetch(`${API_BASE_URL}/standings?league=${selectedStandingsLeagueId}&season=${season}`, {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY,
        }
      });

      if (!response.ok) {
        throw new Error('فشل جلب جدول الترتيب. يرجى محاولة التحديث لاحقاً.');
      }

      const data = await response.json();

      if (data.errors && Object.keys(data.errors).length > 0) {
        const errorMsg = Object.values(data.errors).join(', ');
        throw new Error(`خطأ الترتيب: ${errorMsg}`);
      }

      const standingsResponse = data.response?.[0]?.league?.standings;
      if (standingsResponse) {
        if (Array.isArray(standingsResponse[0])) {
          setStandings(standingsResponse.flat());
        } else {
          setStandings(standingsResponse);
        }
      } else {
        // Try season 2024 as fallback if 2025 has no standings yet and it is not World Cup
        if (selectedStandingsLeagueId !== 1) {
          const retryResponse = await fetch(`${API_BASE_URL}/standings?league=${selectedStandingsLeagueId}&season=2024`, {
            method: 'GET',
            headers: {
              'x-apisports-key': API_KEY,
            }
          });
          const retryData = await retryResponse.json();
          const retryStandings = retryData.response?.[0]?.league?.standings;
          if (retryStandings) {
            if (Array.isArray(retryStandings[0])) {
              setStandings(retryStandings.flat());
            } else {
              setStandings(retryStandings);
            }
          } else {
            setStandings([]);
          }
        } else {
          setStandings([]);
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'فشل جلب جدول الترتيب. قد يكون الدوري المحدد غير مدعوم في خطة الاشتراك المجانية.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch Match Details (lineups and events)
  const fetchMatchDetails = async (match: Match) => {
    setIsLoadingDetails(true);
    setDetailsError(null);
    setSelectedMatch(match);

    try {
      // 1. Fetch Lineups
      const lineupRes = await fetch(`${API_BASE_URL}/fixtures/lineups?fixture=${match.fixture.id}`, {
        method: 'GET',
        headers: { 'x-apisports-key': API_KEY }
      });
      const lineupData = await lineupRes.json();
      const homeL = lineupData.response?.[0];
      const awayL = lineupData.response?.[1];

      setLineupHome(homeL || null);
      setLineupAway(awayL || null);

      // 2. Fetch Events
      const eventsRes = await fetch(`${API_BASE_URL}/fixtures/events?fixture=${match.fixture.id}`, {
        method: 'GET',
        headers: { 'x-apisports-key': API_KEY }
      });
      const eventsData = await eventsRes.json();
      setEvents(eventsData.response || []);

    } catch (err: any) {
      console.error(err);
      setDetailsError('تعذر جلب تفاصيل التشكيل والأحداث من المخدم.');
    } finally {
      setIsLoadingDetails(false);
    }
  };

  // --- TRIGGER ACTION HANDLERS ---
  const handleRefresh = async () => {
    setIsRefreshing(true);
    if (activeTab === 'matches' || activeTab === 'favorites') {
      await fetchMatchesData(true);
    } else if (activeTab === 'standings') {
      await fetchStandingsData();
    }
    setTimeout(() => setIsRefreshing(false), 800);
  };

  // --- TRIGGERS ON STATE CHANGED ---
  useEffect(() => {
    if (activeTab === 'matches' || activeTab === 'favorites') {
      fetchMatchesData();
    } else if (activeTab === 'standings') {
      fetchStandingsData();
    }
  }, [activeTab, dateFilter, customDate, useRealApi, selectedLeagueFilter]);

  useEffect(() => {
    if (activeTab === 'standings') {
      fetchStandingsData();
    }
  }, [selectedStandingsLeagueId]);

  // --- AUTO-REFRESH LIVE MATCHES EVERY 30 SECONDS ---
  useEffect(() => {
    let intervalId: any;
    if (activeTab === 'matches' && dateFilter === 'today') {
      intervalId = setInterval(() => {
        console.log('Auto-refreshing live scores...');
        fetchMatchesData(true); // silent update
      }, 30000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [activeTab, dateFilter, customDate, useRealApi, selectedLeagueFilter]);

  // --- DATA FILTERING & SEARCHING ---
  // Filter matches by Search term and League ID
  const getFilteredMatchesList = () => {
    let result = [...matches];

    // Search filter (Team names or League names)
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        m => m.teams.home.name.toLowerCase().includes(term) || 
             m.teams.away.name.toLowerCase().includes(term) ||
             m.league.name.toLowerCase().includes(term)
      );
    }

    // League filter
    if (selectedLeagueFilter !== null) {
      result = result.filter(m => m.league.id === selectedLeagueFilter);
    }

    // Sort matches: Matches containing favorite teams go FIRST
    result.sort((a, b) => {
      const aHasFav = favoriteTeams.includes(a.teams.home.id) || favoriteTeams.includes(a.teams.away.id);
      const bHasFav = favoriteTeams.includes(b.teams.home.id) || favoriteTeams.includes(b.teams.away.id);
      if (aHasFav && !bHasFav) return -1;
      if (!aHasFav && bHasFav) return 1;
      return 0;
    });

    return result;
  };

  const filteredMatches = getFilteredMatchesList();

  // Get favorite matches for the Dedicated Favorites tab
  const getFavoriteMatches = () => {
    return matches.filter(
      m => favoriteTeams.includes(m.teams.home.id) || favoriteTeams.includes(m.teams.away.id)
    );
  };

  const favoriteMatches = getFavoriteMatches();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-800 font-sans antialiased pb-12 flex flex-col" dir="rtl">
      
      {/* 1. HEADER COMPONENT */}
      <Header 
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedMatch(null); // Clear selected match detail on tab change
        }}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      {/* 2. BODY CONTENT WORKSPACE */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* RIGHT AREA / SIDE PANEL (Filters, lists of leagues, favorites quick management) */}
        <section className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
          
          {/* Quick Stats Summary & Source */}
          <div className="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white rounded-2xl p-5 shadow-sm border border-emerald-800/50">
            <h3 className="text-sm font-black flex items-center gap-2 mb-2">
              <Radio className="h-4 w-4 text-orange-400 animate-pulse" />
              <span>متابعة حية للمباريات</span>
            </h3>
            <p className="text-xs text-emerald-300 leading-relaxed">
              تحديث تلقائي مستمر للنتائج والمجريات كل 30 ثانية دون الحاجة لإعادة تحميل الصفحة.
            </p>
            
            <div className="mt-4 pt-3 border-t border-emerald-800/60 flex justify-between text-[11px] text-emerald-200 font-bold">
              <span>المباريات المتاحة: {matches.length}</span>
              <span>المفضلة: {favoriteTeams.length} فرق</span>
            </div>
          </div>

          {/* Matches Date & League Filters Sidebar */}
          {activeTab === 'matches' && (
            <div className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-zinc-50">
                <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
                <h4 className="text-xs font-black text-zinc-900">تصفية المباريات</h4>
              </div>

              {/* Date selection */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">جدول الأيام</span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleDateFilterChange('yesterday')}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      dateFilter === 'yesterday'
                        ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                        : 'bg-zinc-50/50 hover:bg-zinc-50 text-zinc-600 border-zinc-200'
                    }`}
                  >
                    أمس
                  </button>
                  <button
                    onClick={() => handleDateFilterChange('today')}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      dateFilter === 'today'
                        ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                        : 'bg-zinc-50/50 hover:bg-zinc-50 text-zinc-600 border-zinc-200'
                    }`}
                  >
                    اليوم
                  </button>
                  <button
                    onClick={() => handleDateFilterChange('tomorrow')}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      dateFilter === 'tomorrow'
                        ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                        : 'bg-zinc-50/50 hover:bg-zinc-50 text-zinc-600 border-zinc-200'
                    }`}
                  >
                    غداً
                  </button>
                </div>
              </div>

              {/* League dropdown filter */}
              <div className="space-y-2 pt-2 border-t border-zinc-50">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">فلترة حسب البطولة</span>
                <div className="flex flex-col gap-1.5 max-h-[220px] overflow-y-auto pr-1">
                  <button
                    onClick={() => setSelectedLeagueFilter(null)}
                    className={`w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                      selectedLeagueFilter === null
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-zinc-600 hover:bg-zinc-50'
                    }`}
                  >
                    <span>كل البطولات المتاحة</span>
                    <span className="text-[10px] text-zinc-400">({matches.length})</span>
                  </button>
                  {SUPPORTED_LEAGUES.map((l) => {
                    const count = matches.filter(m => m.league.id === l.id).length;
                    return (
                      <button
                        key={l.id}
                        onClick={() => setSelectedLeagueFilter(l.id)}
                        className={`w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                          selectedLeagueFilter === l.id
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'text-zinc-600 hover:bg-zinc-50'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <img src={l.logo} alt="" className="w-4 h-4 object-contain" referrerPolicy="no-referrer" />
                          <span className="truncate">{l.nameAr}</span>
                        </div>
                        <span className="text-[10px] text-zinc-400">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Favorite Teams Quick list */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-50">
              <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              <h4 className="text-xs font-black text-zinc-900 font-sans">فِرقك المفضلة ({favoriteTeams.length})</h4>
            </div>

            {favoriteTeams.length === 0 ? (
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                اضغط على أيقونة القلب بجانب أي فريق لإضافته إلى قائمة المتابعة السريعة وتفضيل مبارياته دوماً في القمة.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {favoriteTeamNames.map((name, idx) => (
                  <span 
                    key={idx} 
                    className="inline-flex items-center gap-1 text-[10px] font-bold bg-zinc-50 border border-zinc-200 text-zinc-700 px-3 py-1.5 rounded-full"
                  >
                    <span>{name}</span>
                    <button 
                      onClick={() => handleToggleFavoriteTeam(favoriteTeams[idx], name)}
                      className="text-zinc-400 hover:text-red-500 font-extrabold pr-1.5 border-r border-zinc-200 mr-1 text-xs"
                      title="إزالة من المفضلة"
                      aria-label={`إزالة ${name} من المفضلة`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Quick API configuration details for easy editing */}
          <div className="bg-zinc-100/60 rounded-xl p-4 border border-zinc-200/50 text-[10px] text-zinc-500 font-semibold space-y-1">
            <p className="text-zinc-700 font-bold mb-1 flex items-center gap-1">
              <Info className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
              <span>إعدادات النظام المتقدمة</span>
            </p>
            <p>عنوان المخدم الأساسي: <code className="bg-zinc-200 px-1 py-0.5 rounded text-zinc-600 font-mono select-all">v3.football.api-sports.io</code></p>
            <p>مفتاح API المفعل: <code className="bg-zinc-200 px-1 py-0.5 rounded text-zinc-600 font-mono select-all">b727...6463</code></p>
            <p className="text-[9px] text-zinc-400 mt-2 block">
              تم حصر المفتاح في ثابت واحد باسم <code className="font-bold font-mono">API_KEY</code> في أعلى الكود لسهولة التعديل مستقبلاً.
            </p>
          </div>
        </section>

        {/* LEFT COLUMN / MAIN CONTENT AREA (Live match cards, Match detail cards, standings table) */}
        <section className="lg:col-span-8 flex flex-col gap-6 order-1 lg:order-2">
          
          {/* Active Detail View Container */}
          {selectedMatch && (
            <div className="mb-2">
              <MatchDetails 
                match={selectedMatch}
                lineupHome={lineupHome}
                lineupAway={lineupAway}
                events={events}
                onClose={() => setSelectedMatch(null)}
                isLoadingDetails={isLoadingDetails}
              />
            </div>
          )}

          {/* Tab 1: Today's Matches List */}
          {activeTab === 'matches' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                  <h2 className="text-base font-black text-zinc-900">
                    {selectedLeagueFilter === 1 
                      ? 'مباريات ونتائج كأس العالم (أمريكا 2026)' 
                      : dateFilter === 'today' 
                      ? 'جدول مباريات اليوم' 
                      : dateFilter === 'yesterday' 
                      ? 'نتائج مباريات أمس' 
                      : 'مباريات الغد المرتقبة'}
                  </h2>
                </div>
                <span className="text-xs text-zinc-400 font-bold bg-zinc-100 px-3 py-1 rounded-full">
                  {filteredMatches.length} مباراة متاحة
                </span>
              </div>

              {/* Error Box */}
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-2xl flex items-start gap-3 text-xs leading-relaxed shadow-sm">
                  <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold mb-1">تعذر تحميل البيانات الحية من مزود API:</strong>
                    <p className="mb-1">{error}</p>
                    <p className="text-[10px] text-zinc-500">ملاحظة: يرجى التحقق من الاتصال بالإنترنت أو التأكد من سلامة وصلاحية مفتاح API المعتمد.</p>
                  </div>
                </div>
              )}

              {/* Matches List */}
              {isLoading ? (
                <LoadingSkeleton type="matches" />
              ) : filteredMatches.length === 0 ? (
                <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center flex flex-col items-center justify-center gap-3">
                  <div className="h-12 w-12 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-400">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <p className="text-xs text-zinc-500 font-semibold max-w-xs leading-relaxed">
                    لا توجد مباريات مطابقة لمعايير البحث الحالية في هذا التاريخ.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredMatches.map((match) => (
                    <MatchCard 
                      key={match.fixture.id} 
                      match={match} 
                      onSelect={fetchMatchDetails}
                      favoriteTeams={favoriteTeams}
                      onToggleFavoriteTeam={handleToggleFavoriteTeam}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Standings Table */}
          {activeTab === 'standings' && (
            <StandingsTable 
              standings={standings}
              selectedLeagueId={selectedStandingsLeagueId}
              onLeagueChange={setSelectedStandingsLeagueId}
              isLoading={isLoading}
              error={error}
            />
          )}

          {/* Tab 3: Dedicated Favorites Page */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2">
                <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                <h2 className="text-base font-black text-zinc-900">مباريات فِرقك المفضلة</h2>
              </div>

              {favoriteTeams.length === 0 ? (
                <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center flex flex-col items-center justify-center gap-3">
                  <div className="h-12 w-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6 fill-red-500 text-red-500 animate-pulse" />
                  </div>
                  <p className="text-xs text-zinc-500 font-bold max-w-sm leading-relaxed">
                    لم تقم بتفضيل أي فريق حتى الآن! تفضل بتصفح جدول المباريات واضغط على أيقونة القلب بجانب فريقك المفضل لتظهر مبارياته تلقائياً هنا في مكان مخصص.
                  </p>
                </div>
              ) : isLoading ? (
                <LoadingSkeleton type="matches" />
              ) : favoriteMatches.length === 0 ? (
                <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center flex flex-col items-center justify-center gap-3">
                  <p className="text-xs text-zinc-500 font-bold leading-relaxed max-w-sm">
                    لا توجد مباريات مجدولة اليوم لفِرقك المفضلة المحددة ({favoriteTeamNames.join(', ')}). تابع تفضيل المزيد من الفرق من جدول المباريات!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favoriteMatches.map((match) => (
                    <MatchCard 
                      key={match.fixture.id} 
                      match={match} 
                      onSelect={fetchMatchDetails}
                      favoriteTeams={favoriteTeams}
                      onToggleFavoriteTeam={handleToggleFavoriteTeam}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

        </section>

      </main>

    </div>
  );
}
