import React from 'react';
import { StandingRow, LeagueStandings } from '../types';
import { SUPPORTED_LEAGUES } from '../constants';
import { Trophy, HelpCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StandingsTableProps {
  standings: StandingRow[];
  selectedLeagueId: number;
  onLeagueChange: (leagueId: number) => void;
  isLoading: boolean;
  error: string | null;
}

export const StandingsTable: React.FC<StandingsTableProps> = ({
  standings,
  selectedLeagueId,
  onLeagueChange,
  isLoading,
  error,
}) => {
  // Translate form indicators to small stylized chips
  const renderForm = (formStr: string) => {
    if (!formStr) return null;
    return (
      <div className="flex gap-1 justify-center" dir="ltr">
        {formStr.split('').map((char, idx) => {
          let bg = 'bg-zinc-100 text-zinc-500';
          let letter = 'ت'; // تعادل
          if (char === 'W') {
            bg = 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            letter = 'ف'; // فوز
          } else if (char === 'L') {
            bg = 'bg-red-50 text-red-500 border border-red-100';
            letter = 'خ'; // خسارة
          }
          return (
            <span 
              key={idx} 
              className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black shrink-0 ${bg}`}
              title={char === 'W' ? 'فوز' : char === 'L' ? 'خسارة' : 'تعادل'}
            >
              {letter}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 font-sans" dir="rtl">
      {/* Selector & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-50">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 border border-amber-100">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-zinc-900">جدول ترتيب البطولة</h2>
            <p className="text-xs text-zinc-400 font-medium mt-0.5">تابع ترتيب فريقك المفضل والمنافسة على اللقب</p>
          </div>
        </div>

        {/* League Selector Dropdown */}
        <div className="relative">
          <select
            id="league-selector"
            value={selectedLeagueId}
            onChange={(e) => onLeagueChange(Number(e.target.value))}
            className="w-full sm:w-64 bg-zinc-50 border border-zinc-200 text-xs font-bold px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            {SUPPORTED_LEAGUES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.nameAr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table Container */}
      {error && !isLoading ? (
        <div className="text-center py-12 flex flex-col items-center justify-center gap-3">
          <div className="p-3 bg-red-50 text-red-500 rounded-full">
            <HelpCircle className="h-6 w-6" />
          </div>
          <p className="text-xs text-zinc-500 font-medium max-w-sm leading-relaxed">
            {error}
          </p>
        </div>
      ) : standings.length === 0 && !isLoading ? (
        <div className="text-center py-12 text-zinc-400 text-xs">
          لا توجد بيانات ترتيب متاحة حالياً لهذه البطولة.
        </div>
      ) : (
        <div className="overflow-x-auto mt-4 scrollbar-thin">
          <table className="w-full text-right border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-zinc-100 text-zinc-400 text-[11px] font-bold">
                <th className="py-3.5 pr-2 pl-4 text-center w-12">#</th>
                <th className="py-3.5">الفريق</th>
                <th className="py-3.5 text-center w-14">لعب</th>
                <th className="py-3.5 text-center w-14">فاز</th>
                <th className="py-3.5 text-center w-14">تعادل</th>
                <th className="py-3.5 text-center w-14">خسر</th>
                <th className="py-3.5 text-center w-24">أهداف (+/-)</th>
                <th className="py-3.5 text-center w-16">الفارق</th>
                <th className="py-3.5 text-center w-16 bg-emerald-50/50 text-emerald-800 rounded-t-xl">النقاط</th>
                <th className="py-3.5 text-center w-36">آخر 5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50 text-xs font-semibold text-zinc-700">
              {(() => {
                let lastGroup = '';
                return standings.map((row, index) => {
                  const showGroupHeader = row.group && row.group !== lastGroup;
                  if (row.group) {
                    lastGroup = row.group;
                  }

                  const isGroupTournament = selectedLeagueId === 1 || selectedLeagueId === 2;
                  const isTopTeam = isGroupTournament ? (row.rank <= 2) : (row.rank <= 3);
                  const isRelegationTeam = !isGroupTournament && index >= standings.length - 3 && standings.length > 6;

                  // Translate group name to Arabic
                  let displayGroup = row.group || '';
                  if (displayGroup.toLowerCase().includes('group')) {
                    displayGroup = displayGroup.replace(/group\s+/i, 'المجموعة ').replace(/group/i, 'المجموعة');
                  }

                  return (
                    <React.Fragment key={`${row.team.id}-${index}`}>
                      {showGroupHeader && (
                        <tr className="bg-zinc-50 border-y border-zinc-100">
                          <td colSpan={10} className="py-2.5 pr-4 pl-4 font-black text-xs text-emerald-950 text-right">
                            {displayGroup}
                          </td>
                        </tr>
                      )}
                      <tr 
                        className="hover:bg-zinc-50/50 transition-colors group align-middle"
                      >
                        {/* Rank */}
                        <td className="py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-black ${
                            isTopTeam 
                              ? 'bg-emerald-50 text-emerald-700 font-extrabold' 
                              : isRelegationTeam 
                              ? 'bg-red-50 text-red-600' 
                              : 'bg-zinc-100 text-zinc-500'
                          }`}>
                            {row.rank}
                          </span>
                        </td>

                        {/* Team logo and Name */}
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={row.team.logo} 
                              alt={row.team.name} 
                              className="w-6 h-6 object-contain"
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
                              {row.team.name}
                            </span>
                          </div>
                        </td>

                        {/* Played */}
                        <td className="py-4 text-center font-medium text-zinc-500">{row.all.played}</td>

                        {/* Wins */}
                        <td className="py-4 text-center font-medium text-zinc-500">{row.all.win}</td>

                        {/* Draws */}
                        <td className="py-4 text-center font-medium text-zinc-500">{row.all.draw}</td>

                        {/* Losses */}
                        <td className="py-4 text-center font-medium text-zinc-500">{row.all.lose}</td>

                        {/* Goals +/- */}
                        <td className="py-4 text-center font-medium text-zinc-400 text-[10px]" dir="ltr">
                          {row.all.goals.for} : {row.all.goals.against}
                        </td>

                        {/* Goals Diff */}
                        <td className={`py-4 text-center font-bold ${row.goalsDiff > 0 ? 'text-emerald-600' : row.goalsDiff < 0 ? 'text-red-500' : 'text-zinc-500'}`}>
                          {row.goalsDiff > 0 ? `+${row.goalsDiff}` : row.goalsDiff}
                        </td>

                        {/* Points */}
                        <td className="py-4 text-center font-black text-sm bg-emerald-50/30 text-emerald-900 group-hover:bg-emerald-50 transition-colors">
                          {row.points}
                        </td>

                        {/* Form */}
                        <td className="py-4 text-center">
                          {renderForm(row.form)}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
      )}

      {/* Relegation/Qualification Notes Footer */}
      <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-zinc-50 text-[10px] text-zinc-400 font-semibold justify-start">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-sm"></span>
          <span>تأهل إلى دوري أبطال أوروبا / البطولة القارية</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-red-500 rounded-sm"></span>
          <span>منطقة الهبوط</span>
        </div>
      </div>
    </div>
  );
};
