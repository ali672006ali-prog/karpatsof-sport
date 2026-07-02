import React from 'react';
import { Match, Team } from '../types';
import { Heart, Clock, MapPin, Star } from 'lucide-react';

interface MatchCardProps {
  match: Match;
  onSelect: (match: Match) => void;
  favoriteTeams: number[];
  onToggleFavoriteTeam: (teamId: number, teamName: string) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  onSelect,
  favoriteTeams,
  onToggleFavoriteTeam,
}) => {
  const { fixture, league, teams, goals } = match;

  const isHomeFavorite = favoriteTeams.includes(teams.home.id);
  const isAwayFavorite = favoriteTeams.includes(teams.away.id);

  // Status and time helper in Arabic
  const getArabicStatus = (short: string, elapsed: number | null) => {
    switch (short) {
      case 'NS':
      case 'TBD':
        return { label: 'لم تبدأ', color: 'bg-zinc-100 text-zinc-600', isLive: false };
      case '1H':
      case '2H':
      case 'ET':
      case 'LIVE':
        return { 
          label: `مباشر ${elapsed ? `د '${elapsed}` : ''}`, 
          color: 'bg-orange-100 text-orange-600 border border-orange-200', 
          isLive: true 
        };
      case 'HT':
        return { label: 'بين الشوطين', color: 'bg-amber-100 text-amber-700 font-bold', isLive: true };
      case 'FT':
      case 'AET':
      case 'PEN':
        return { label: 'انتهت', color: 'bg-zinc-100 text-zinc-500', isLive: false };
      case 'PST':
        return { label: 'مؤجلة', color: 'bg-red-100 text-red-600', isLive: false };
      case 'CAN':
        return { label: 'ملغاة', color: 'bg-red-100 text-red-600', isLive: false };
      default:
        return { label: 'انتهت', color: 'bg-zinc-100 text-zinc-500', isLive: false };
    }
  };

  const statusInfo = getArabicStatus(fixture.status.short, fixture.status.elapsed);

  // Formatting date for kickoff times
  const formatKickoffTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const isMatchLive = statusInfo.isLive;

  return (
    <div 
      onClick={() => onSelect(match)}
      className="bg-white rounded-2xl border border-zinc-100 hover:border-emerald-500/30 p-5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between group font-sans h-48"
      dir="rtl"
    >
      {/* Top Banner: League and status */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-50">
        <div className="flex items-center gap-2">
          <img 
            src={league.logo} 
            alt={league.name} 
            className="w-5 h-5 object-contain"
            referrerPolicy="no-referrer"
          />
          <span className="text-[11px] font-bold text-zinc-700 tracking-tight block max-w-[120px] truncate">
            {league.name === "Premier League" ? "الدوري الإنجليزي" : 
             league.name === "La Liga" ? "الدوري الإسباني" : 
             league.name === "Serie A" ? "الدوري الإيطالي" : 
             league.name === "Egyptian Premier League" ? "الدوري المصري" : 
             league.name === "Saudi Pro League" ? "دوري روشن" : 
             league.name === "UEFA Champions League" ? "أبطال أوروبا" : league.name}
          </span>
        </div>

        {/* Live / Status Indicator */}
        <div className="flex items-center gap-2">
          {isMatchLive && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          )}
          <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${statusInfo.color}`}>
            {statusInfo.label}
          </span>
        </div>
      </div>

      {/* Main Teams & Score Grid */}
      <div className="grid grid-cols-12 items-center my-auto">
        
        {/* Home Team */}
        <div className="col-span-5 flex flex-col items-center text-center gap-2">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center p-1 bg-zinc-50 shadow-inner group-hover:scale-105 transition-transform duration-300">
              <img 
                src={teams.home.logo} 
                alt={teams.home.name} 
                className="w-9 h-9 object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://media.api-sports.io/football/teams/empty.png';
                }}
              />
            </div>
            {/* Heart/Star Button for Favorites */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavoriteTeam(teams.home.id, teams.home.name);
              }}
              className="absolute -bottom-1 -right-1 p-1 bg-white hover:bg-zinc-50 rounded-full border border-zinc-200/80 text-zinc-400 hover:text-red-500 transition-colors shadow-sm"
              title="تفضيل الفريق"
              aria-label={`تفضيل فريق ${teams.home.name}`}
            >
              <Heart className={`h-3 w-3 ${isHomeFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          </div>
          <span className={`text-xs font-bold tracking-tight ${isHomeFavorite ? 'text-emerald-700 font-extrabold' : 'text-zinc-800'}`}>
            {teams.home.name}
          </span>
        </div>

        {/* Score & VS */}
        <div className="col-span-2 flex flex-col items-center justify-center">
          {fixture.status.short === 'NS' ? (
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-4 w-4 text-emerald-600" />
              <span className="text-[11px] font-bold text-zinc-900 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                {formatKickoffTime(fixture.date)}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 bg-zinc-50 border border-zinc-100 px-3 py-1.5 rounded-2xl shadow-sm">
                <span className={`text-lg font-black tracking-tight ${fixture.status.short === 'FT' && goals.home! > goals.away! ? 'text-emerald-700' : 'text-zinc-900'}`}>
                  {goals.home ?? 0}
                </span>
                <span className="text-zinc-400 font-bold mx-0.5">-</span>
                <span className={`text-lg font-black tracking-tight ${fixture.status.short === 'FT' && goals.away! > goals.home! ? 'text-emerald-700' : 'text-zinc-900'}`}>
                  {goals.away ?? 0}
                </span>
              </div>
              <span className="text-[9px] text-zinc-400 font-bold tracking-wider uppercase mt-1">
                {fixture.status.short === 'HT' ? 'بين الشوطين' : ''}
              </span>
            </div>
          )}
        </div>

        {/* Away Team */}
        <div className="col-span-5 flex flex-col items-center text-center gap-2">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center p-1 bg-zinc-50 shadow-inner group-hover:scale-105 transition-transform duration-300">
              <img 
                src={teams.away.logo} 
                alt={teams.away.name} 
                className="w-9 h-9 object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://media.api-sports.io/football/teams/empty.png';
                }}
              />
            </div>
            {/* Heart/Star Button for Favorites */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavoriteTeam(teams.away.id, teams.away.name);
              }}
              className="absolute -bottom-1 -right-1 p-1 bg-white hover:bg-zinc-50 rounded-full border border-zinc-200/80 text-zinc-400 hover:text-red-500 transition-colors shadow-sm"
              title="تفضيل الفريق"
              aria-label={`تفضيل فريق ${teams.away.name}`}
            >
              <Heart className={`h-3 w-3 ${isAwayFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          </div>
          <span className={`text-xs font-bold tracking-tight ${isAwayFavorite ? 'text-emerald-700 font-extrabold' : 'text-zinc-800'}`}>
            {teams.away.name}
          </span>
        </div>

      </div>

      {/* Footer Details: Venue */}
      <div className="border-t border-zinc-50 pt-2 flex items-center justify-between text-[10px] text-zinc-400 font-semibold">
        <div className="flex items-center gap-1 max-w-[150px] truncate">
          <MapPin className="h-3 w-3 text-zinc-400 shrink-0" />
          <span>{fixture.venue.name || 'ملعب غير محدد'}</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700">
          <span>التفاصيل</span>
          <span>←</span>
        </div>
      </div>
    </div>
  );
};
