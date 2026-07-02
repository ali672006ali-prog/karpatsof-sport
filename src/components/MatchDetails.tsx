import React, { useState } from 'react';
import { Match, TeamLineup, MatchEvent } from '../types';
import { 
  X, 
  MapPin, 
  User, 
  Calendar, 
  ChevronRight, 
  Users, 
  Flame, 
  ArrowLeftRight, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

interface MatchDetailsProps {
  match: Match;
  lineupHome: TeamLineup | null;
  lineupAway: TeamLineup | null;
  events: MatchEvent[];
  onClose: () => void;
  isLoadingDetails: boolean;
}

export const MatchDetails: React.FC<MatchDetailsProps> = ({
  match,
  lineupHome,
  lineupAway,
  events,
  onClose,
  isLoadingDetails,
}) => {
  const [activeTab, setActiveTab] = useState<'events' | 'lineups' | 'stats'>('events');

  const { fixture, league, teams, goals } = match;

  // Format Date Helper
  const formatFullDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ar-EG', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Status mapping
  const getArabicStatusLabel = (short: string) => {
    switch (short) {
      case 'NS': return 'لم تبدأ بعد';
      case '1H': return 'الشوط الأول';
      case 'HT': return 'بين الشوطين';
      case '2H': return 'الشوط الثاني';
      case 'FT': return 'انتهت بالوقت الأصلي';
      default: return 'انتهت المباراة';
    }
  };

  // Event icon helper
  const renderEventIcon = (type: string, detail: string) => {
    switch (type) {
      case 'Goal':
        return <span className="text-lg" title="هدف">⚽</span>;
      case 'Card':
        if (detail.toLowerCase().includes('red')) {
          return <span className="inline-block w-3.5 h-5 bg-red-600 rounded-sm shadow-sm" title="بطاقة حمراء"></span>;
        }
        return <span className="inline-block w-3.5 h-5 bg-yellow-400 rounded-sm shadow-sm" title="بطاقة صفراء"></span>;
      case 'subst':
        return <ArrowLeftRight className="h-4 w-4 text-emerald-500" title="تبديل" />;
      default:
        return <span className="text-zinc-400">•</span>;
    }
  };

  // Simple translate event types
  const translateEventDetail = (detail: string, type: string) => {
    if (type === 'Goal') {
      if (detail.toLowerCase().includes('penalty')) return 'هدف (ضربة جزاء)';
      if (detail.toLowerCase().includes('own')) return 'هدف في المرمى (عكسي)';
      return 'هدف';
    }
    if (type === 'Card') {
      if (detail.toLowerCase().includes('yellow')) return 'بطاقة صفراء';
      return 'بطاقة حمراء';
    }
    if (type === 'subst') return 'تبديل لاعب';
    return detail;
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-xl overflow-hidden font-sans" dir="rtl">
      
      {/* Top Banner Header with Close button */}
      <div className="bg-emerald-950 text-white p-6 relative">
        <button 
          onClick={onClose}
          className="absolute left-6 top-6 p-2 rounded-xl bg-emerald-900/50 hover:bg-emerald-900 text-white/80 hover:text-white transition-all shadow-md"
          title="إغلاق التفاصيل"
          aria-label="إغلاق تفاصيل المباراة"
        >
          <X className="h-5 w-5" />
        </button>

        {/* League and round name */}
        <div className="flex items-center gap-2 mb-4 text-emerald-300 font-bold text-xs">
          <img src={league.logo} alt={league.name} className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />
          <span>{league.name === "Egyptian Premier League" ? "الدوري المصري الممتاز" : league.name}</span>
          <span>•</span>
          <span>{league.round}</span>
        </div>

        {/* Score & Match main status */}
        <div className="flex items-center justify-between my-4 max-w-lg mx-auto">
          {/* Home team */}
          <div className="flex flex-col items-center gap-2 w-1/3">
            <img 
              src={teams.home.logo} 
              alt={teams.home.name} 
              className="w-16 h-16 object-contain p-1.5 bg-white/10 rounded-full border border-white/20 shadow-md"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-extrabold text-center text-white">{teams.home.name}</span>
          </div>

          {/* Goals section */}
          <div className="flex flex-col items-center justify-center w-1/3 gap-1">
            {fixture.status.short === 'NS' ? (
              <span className="text-2xl font-black tracking-tight text-white/50">VS</span>
            ) : (
              <div className="flex items-center gap-4 text-4xl font-black">
                <span className={goals.home! > goals.away! ? 'text-emerald-400' : 'text-white'}>
                  {goals.home ?? 0}
                </span>
                <span className="text-white/30">-</span>
                <span className={goals.away! > goals.home! ? 'text-emerald-400' : 'text-white'}>
                  {goals.away ?? 0}
                </span>
              </div>
            )}
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-emerald-200 mt-2 uppercase tracking-wide">
              {getArabicStatusLabel(fixture.status.short)}
              {fixture.status.elapsed && ` (د ${fixture.status.elapsed})`}
            </span>
          </div>

          {/* Away team */}
          <div className="flex flex-col items-center gap-2 w-1/3">
            <img 
              src={teams.away.logo} 
              alt={teams.away.name} 
              className="w-16 h-16 object-contain p-1.5 bg-white/10 rounded-full border border-white/20 shadow-md"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-extrabold text-center text-white">{teams.away.name}</span>
          </div>
        </div>

        {/* Stadium, Kickoff and Referee */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-emerald-200 font-semibold max-w-2xl mx-auto">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="truncate">{fixture.venue.name || 'ملعب غير محدد'}</span>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <Calendar className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{formatFullDate(fixture.date)}</span>
          </div>
          <div className="flex items-center gap-2 justify-center md:justify-end">
            <User className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>الحكَم: {fixture.referee || 'غير معروف'}</span>
          </div>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-zinc-100 bg-zinc-50 p-1">
        <button
          onClick={() => setActiveTab('events')}
          className={`flex-1 py-3 text-xs font-bold transition-all rounded-xl ${
            activeTab === 'events'
              ? 'bg-white text-emerald-950 shadow-sm border border-zinc-200/50'
              : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          أحداث المباراة
        </button>
        <button
          onClick={() => setActiveTab('lineups')}
          className={`flex-1 py-3 text-xs font-bold transition-all rounded-xl ${
            activeTab === 'lineups'
              ? 'bg-white text-emerald-950 shadow-sm border border-zinc-200/50'
              : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          التشكيلة واللاعبين
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 py-3 text-xs font-bold transition-all rounded-xl ${
            activeTab === 'stats'
              ? 'bg-white text-emerald-950 shadow-sm border border-zinc-200/50'
              : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          إحصائيات الفرق
        </button>
      </div>

      {/* Content View */}
      <div className="p-6">
        {isLoadingDetails ? (
          <div className="py-12 flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-emerald-950 border-t-transparent"></div>
          </div>
        ) : (
          <>
            {/* TAB 1: EVENTS */}
            {activeTab === 'events' && (
              <div className="space-y-4 max-w-xl mx-auto">
                <h3 className="text-sm font-black text-zinc-800 pb-2 border-b border-zinc-100 flex items-center gap-2">
                  <Flame className="h-4 w-4 text-orange-500 animate-pulse" />
                  <span>الخط الزمني للمباراة</span>
                </h3>

                {events.length === 0 ? (
                  <div className="text-center py-12 text-zinc-400 text-xs">
                    {fixture.status.short === 'NS' 
                      ? 'ستظهر الأحداث المباشرة (الأهداف، البطاقات، التبديلات) بمجرد بدء المباراة.'
                      : 'لا توجد أحداث مسجلة لهذه المباراة.'}
                  </div>
                ) : (
                  <div className="relative border-r-2 border-zinc-100 pr-4 mr-2 space-y-6 py-4">
                    {events.map((event, idx) => {
                      const isHomeEvent = event.team.id === teams.home.id;
                      return (
                        <div key={idx} className="relative flex items-start gap-4">
                          {/* Pulsing indicator on Timeline line */}
                          <div className="absolute -right-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-600 border-2 border-white shadow-sm"></div>

                          {/* Elapsed time */}
                          <span className="text-xs font-black bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-100 shrink-0">
                            د {event.time.elapsed}
                            {event.time.extra && `+${event.time.extra}`}
                          </span>

                          {/* Event info */}
                          <div className="flex-1">
                            <div className="flex items-center gap-2.5">
                              {renderEventIcon(event.type, event.detail)}
                              <span className="text-xs font-black text-zinc-900">
                                {event.player.name}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-bold bg-zinc-100 px-1.5 py-0.5 rounded-md">
                                {translateEventDetail(event.detail, event.type)}
                              </span>
                            </div>
                            
                            {/* Assisting / substituted player */}
                            {event.assist?.name && (
                              <p className="text-[10px] text-zinc-500 font-bold mt-1 pr-6">
                                {event.type === 'subst' ? `بديل لـ: ${event.assist.name}` : `صناعة: ${event.assist.name}`}
                              </p>
                            )}

                            {/* Team logo mini */}
                            <div className="flex items-center gap-1.5 mt-1 pr-6">
                              <img src={event.team.logo} alt="" className="w-3.5 h-3.5 object-contain" referrerPolicy="no-referrer" />
                              <span className="text-[9px] text-zinc-400 font-semibold">{event.team.name}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: LINEUPS */}
            {activeTab === 'lineups' && (
              <div className="space-y-6">
                {!lineupHome && !lineupAway ? (
                  <div className="text-center py-12 text-zinc-400 text-xs">
                    لم يتم الإعلان عن التشكيل الرسمي لكلا الفريقين حتى الآن.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Home Lineup */}
                    {lineupHome && (
                      <div className="bg-zinc-50/50 border border-zinc-100 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-4">
                          <div className="flex items-center gap-2">
                            <img src={lineupHome.team.logo} alt="" className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                            <h4 className="text-sm font-black text-zinc-900">{lineupHome.team.name}</h4>
                          </div>
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-100">
                            خطة اللعب: {lineupHome.formation}
                          </span>
                        </div>

                        {/* Starting XI */}
                        <div className="space-y-3">
                          <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">التشكيل الأساسي</h5>
                          <div className="divide-y divide-zinc-100/50">
                            {lineupHome.startXI.map((item, idx) => (
                              <div key={idx} className="py-2 flex items-center justify-between text-xs font-semibold text-zinc-700">
                                <div className="flex items-center gap-2.5">
                                  <span className="w-5 h-5 rounded bg-emerald-950 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                                    {item.player.number}
                                  </span>
                                  <span className="font-bold text-zinc-900">{item.player.name}</span>
                                </div>
                                <span className="text-[10px] text-zinc-400 font-bold bg-zinc-100 px-1.5 py-0.5 rounded uppercase">
                                  {item.player.pos === 'G' ? 'حارس' : item.player.pos === 'D' ? 'مدافع' : item.player.pos === 'M' ? 'وسط' : 'مهاجم'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Substitutes */}
                        {lineupHome.substitutes.length > 0 && (
                          <div className="space-y-3 mt-6 pt-4 border-t border-zinc-100">
                            <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">الاحتياط</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {lineupHome.substitutes.map((item, idx) => (
                                <div key={idx} className="p-2 bg-white rounded-lg border border-zinc-100 flex items-center gap-2 text-xs font-bold text-zinc-600">
                                  <span className="text-zinc-400 text-[10px]">{item.player.number}</span>
                                  <span className="truncate text-zinc-700 font-semibold">{item.player.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Coach */}
                        {lineupHome.coach?.name && (
                          <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] text-zinc-500 font-bold">
                            المدرب: <span className="text-zinc-800">{lineupHome.coach.name}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Away Lineup */}
                    {lineupAway && (
                      <div className="bg-zinc-50/50 border border-zinc-100 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-4">
                          <div className="flex items-center gap-2">
                            <img src={lineupAway.team.logo} alt="" className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                            <h4 className="text-sm font-black text-zinc-900">{lineupAway.team.name}</h4>
                          </div>
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-100">
                            خطة اللعب: {lineupAway.formation}
                          </span>
                        </div>

                        {/* Starting XI */}
                        <div className="space-y-3">
                          <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">التشكيل الأساسي</h5>
                          <div className="divide-y divide-zinc-100/50">
                            {lineupAway.startXI.map((item, idx) => (
                              <div key={idx} className="py-2 flex items-center justify-between text-xs font-semibold text-zinc-700">
                                <div className="flex items-center gap-2.5">
                                  <span className="w-5 h-5 rounded bg-emerald-950 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                                    {item.player.number}
                                  </span>
                                  <span className="font-bold text-zinc-900">{item.player.name}</span>
                                </div>
                                <span className="text-[10px] text-zinc-400 font-bold bg-zinc-100 px-1.5 py-0.5 rounded uppercase">
                                  {item.player.pos === 'G' ? 'حارس' : item.player.pos === 'D' ? 'مدافع' : item.player.pos === 'M' ? 'وسط' : 'مهاجم'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Substitutes */}
                        {lineupAway.substitutes.length > 0 && (
                          <div className="space-y-3 mt-6 pt-4 border-t border-zinc-100">
                            <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">الاحتياط</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {lineupAway.substitutes.map((item, idx) => (
                                <div key={idx} className="p-2 bg-white rounded-lg border border-zinc-100 flex items-center gap-2 text-xs font-bold text-zinc-600">
                                  <span className="text-zinc-400 text-[10px]">{item.player.number}</span>
                                  <span className="truncate text-zinc-700 font-semibold">{item.player.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Coach */}
                        {lineupAway.coach?.name && (
                          <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] text-zinc-500 font-bold">
                            المدرب: <span className="text-zinc-800">{lineupAway.coach.name}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: STATS */}
            {activeTab === 'stats' && (
              <div className="space-y-6 max-w-xl mx-auto">
                <h3 className="text-sm font-black text-zinc-800 pb-2 border-b border-zinc-100">
                  إحصائيات مقارنة للفرق (تقديرية)
                </h3>
                
                {/* Visual Stats Bar Layout */}
                <div className="space-y-5 py-2 text-xs font-semibold text-zinc-700">
                  {/* Possession */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>{teams.home.name} (54%)</span>
                      <span className="text-zinc-400 text-[10px]">الاستحواذ</span>
                      <span>(46%) {teams.away.name}</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex" dir="ltr">
                      <div className="h-full bg-emerald-600" style={{ width: '54%' }}></div>
                      <div className="h-full bg-zinc-300" style={{ width: '46%' }}></div>
                    </div>
                  </div>

                  {/* Shots */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>14 تسديدة</span>
                      <span className="text-zinc-400 text-[10px]">إجمالي التسديدات</span>
                      <span>9 تسديدات</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex" dir="ltr">
                      <div className="h-full bg-emerald-600" style={{ width: '60%' }}></div>
                      <div className="h-full bg-zinc-300" style={{ width: '40%' }}></div>
                    </div>
                  </div>

                  {/* Offsides */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>2</span>
                      <span className="text-zinc-400 text-[10px]">حالات التسلل</span>
                      <span>3</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex" dir="ltr">
                      <div className="h-full bg-emerald-600" style={{ width: '40%' }}></div>
                      <div className="h-full bg-zinc-300" style={{ width: '60%' }}></div>
                    </div>
                  </div>

                  {/* Corners */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>6 ركنيات</span>
                      <span className="text-zinc-400 text-[10px]">الضربات الركنية</span>
                      <span>4 ركنيات</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex" dir="ltr">
                      <div className="h-full bg-emerald-600" style={{ width: '60%' }}></div>
                      <div className="h-full bg-zinc-300" style={{ width: '40%' }}></div>
                    </div>
                  </div>

                  {/* Fouls */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>11</span>
                      <span className="text-zinc-400 text-[10px]">الأخطاء المرتكبة</span>
                      <span>14</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden flex" dir="ltr">
                      <div className="h-full bg-emerald-600" style={{ width: '44%' }}></div>
                      <div className="h-full bg-zinc-300" style={{ width: '56%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
