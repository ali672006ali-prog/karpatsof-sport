import { Match, LeagueStandings, TeamLineup, MatchEvent, StandingRow } from './types';

// API Configuration
export const API_KEY = 'b72728925f4c052bee27308875d62463';
export const API_BASE_URL = 'https://v3.football.api-sports.io';

export interface SupportedLeague {
  id: number;
  nameAr: string;
  nameEn: string;
  logo: string;
}

export const SUPPORTED_LEAGUES: SupportedLeague[] = [
  {
    id: 1,
    nameAr: 'كأس العالم',
    nameEn: 'World Cup',
    logo: 'https://media.api-sports.io/football/leagues/1.png',
  },
  {
    id: 39,
    nameAr: 'الدوري الإنجليزي الممتاز',
    nameEn: 'Premier League',
    logo: 'https://media.api-sports.io/football/leagues/39.png',
  },
  {
    id: 140,
    nameAr: 'الدوري الإسباني',
    nameEn: 'La Liga',
    logo: 'https://media.api-sports.io/football/leagues/140.png',
  },
  {
    id: 135,
    nameAr: 'الدوري الإيطالي',
    nameEn: 'Serie A',
    logo: 'https://media.api-sports.io/football/leagues/135.png',
  },
  {
    id: 78,
    nameAr: 'الدوري الألماني',
    nameEn: 'Bundesliga',
    logo: 'https://media.api-sports.io/football/leagues/78.png',
  },
  {
    id: 233,
    nameAr: 'الدوري المصري الممتاز',
    nameEn: 'Egyptian Premier League',
    logo: 'https://media.api-sports.io/football/leagues/233.png',
  },
  {
    id: 307,
    nameAr: 'دوري روشن السعودي',
    nameEn: 'Saudi Pro League',
    logo: 'https://media.api-sports.io/football/leagues/307.png',
  },
  {
    id: 2,
    nameAr: 'دوري أبطال أوروبا',
    nameEn: 'UEFA Champions League',
    logo: 'https://media.api-sports.io/football/leagues/2.png',
  },
];

// Fallback Mock Data in Arabic for high-fidelity interactive experience
export const MOCK_MATCHES: Match[] = [
  {
    fixture: {
      id: 1001,
      referee: 'محمد معروف',
      timezone: 'UTC',
      date: new Date().toISOString(),
      timestamp: Math.floor(Date.now() / 1000),
      periods: { first: null, second: null },
      venue: { id: 1, name: "ستاد القاهرة الدولي", city: "القاهرة" },
      status: { long: "Live", short: "1H", elapsed: 42 }
    },
    league: {
      id: 233,
      name: "Egyptian Premier League",
      country: "Egypt",
      logo: "https://media.api-sports.io/football/leagues/233.png",
      flag: null,
      season: 2025,
      round: "الأسبوع 18"
    },
    teams: {
      home: { id: 1007, name: "الأهلي", logo: "https://media.api-sports.io/football/teams/1007.png", winner: null },
      away: { id: 1008, name: "الزمالك", logo: "https://media.api-sports.io/football/teams/1008.png", winner: null }
    },
    goals: { home: 1, away: 0 },
    score: {
      halftime: { home: 1, away: 0 },
      fulltime: { home: null, away: null },
      extratime: { home: null, away: null },
      penalty: { home: null, away: null }
    }
  },
  {
    fixture: {
      id: 1002,
      referee: 'مايكل أوليفر',
      timezone: 'UTC',
      date: new Date().toISOString(),
      timestamp: Math.floor(Date.now() / 1000) - 3600,
      periods: { first: null, second: null },
      venue: { id: 2, name: "أولد ترافورد", city: "مانشستر" },
      status: { long: "Live", short: "2H", elapsed: 78 }
    },
    league: {
      id: 39,
      name: "Premier League",
      country: "England",
      logo: "https://media.api-sports.io/football/leagues/39.png",
      flag: null,
      season: 2025,
      round: "الأسبوع 24"
    },
    teams: {
      home: { id: 33, name: "مانشستر يونايتد", logo: "https://media.api-sports.io/football/teams/33.png", winner: null },
      away: { id: 40, name: "ليفربول", logo: "https://media.api-sports.io/football/teams/40.png", winner: null }
    },
    goals: { home: 2, away: 2 },
    score: {
      halftime: { home: 1, away: 1 },
      fulltime: { home: null, away: null },
      extratime: { home: null, away: null },
      penalty: { home: null, away: null }
    }
  },
  {
    fixture: {
      id: 1003,
      referee: 'خيسوس جيل مانزانو',
      timezone: 'UTC',
      date: new Date().toISOString(),
      timestamp: Math.floor(Date.now() / 1000) - 7200,
      periods: { first: null, second: null },
      venue: { id: 3, name: "سانتياغو برنابيو", city: "مدريد" },
      status: { long: "Match Finished", short: "FT", elapsed: 90 }
    },
    league: {
      id: 140,
      name: "La Liga",
      country: "Spain",
      logo: "https://media.api-sports.io/football/leagues/140.png",
      flag: null,
      season: 2025,
      round: "الأسبوع 20"
    },
    teams: {
      home: { id: 541, name: "ريال مدريد", logo: "https://media.api-sports.io/football/teams/541.png", winner: true },
      away: { id: 529, name: "برشلونة", logo: "https://media.api-sports.io/football/teams/529.png", winner: false }
    },
    goals: { home: 3, away: 1 },
    score: {
      halftime: { home: 2, away: 0 },
      fulltime: { home: 3, away: 1 },
      extratime: { home: null, away: null },
      penalty: { home: null, away: null }
    }
  },
  {
    fixture: {
      id: 1004,
      referee: 'دانييلي أورساتو',
      timezone: 'UTC',
      date: new Date(Date.now() + 7200000).toISOString(), // 2 hours in future
      timestamp: Math.floor(Date.now() / 1000) + 7200,
      periods: { first: null, second: null },
      venue: { id: 4, name: "الملعب الأولمبي", city: "روما" },
      status: { long: "Not Started", short: "NS", elapsed: null }
    },
    league: {
      id: 135,
      name: "Serie A",
      country: "Italy",
      logo: "https://media.api-sports.io/football/leagues/135.png",
      flag: null,
      season: 2025,
      round: "الأسبوع 22"
    },
    teams: {
      home: { id: 497, name: "روما", logo: "https://media.api-sports.io/football/teams/497.png", winner: null },
      away: { id: 489, name: "إنتر ميلان", logo: "https://media.api-sports.io/football/teams/489.png", winner: null }
    },
    goals: { home: null, away: null },
    score: {
      halftime: { home: null, away: null },
      fulltime: { home: null, away: null },
      extratime: { home: null, away: null },
      penalty: { home: null, away: null }
    }
  },
  {
    fixture: {
      id: 1005,
      referee: 'خالد الطريس',
      timezone: 'UTC',
      date: new Date(Date.now() + 14400000).toISOString(), // 4 hours in future
      timestamp: Math.floor(Date.now() / 1000) + 14400,
      periods: { first: null, second: null },
      venue: { id: 5, name: "مدينة الملك عبدالله الرياضية", city: "جدة" },
      status: { long: "Not Started", short: "NS", elapsed: null }
    },
    league: {
      id: 307,
      name: "Saudi Pro League",
      country: "Saudi Arabia",
      logo: "https://media.api-sports.io/football/leagues/307.png",
      flag: null,
      season: 2025,
      round: "الأسبوع 19"
    },
    teams: {
      home: { id: 1101, name: "الاتحاد", logo: "https://media.api-sports.io/football/teams/1101.png", winner: null },
      away: { id: 1102, name: "الهلال", logo: "https://media.api-sports.io/football/teams/1102.png", winner: null }
    },
    goals: { home: null, away: null },
    score: {
      halftime: { home: null, away: null },
      fulltime: { home: null, away: null },
      extratime: { home: null, away: null },
      penalty: { home: null, away: null }
    }
  }
];

export const MOCK_STANDINGS: Record<number, StandingRow[]> = {
  39: [
    { rank: 1, team: { id: 40, name: "ليفربول", logo: "https://media.api-sports.io/football/teams/40.png" }, points: 54, goalsDiff: 28, group: "Premier League", form: "WWWDW", status: "same", all: { played: 22, win: 17, draw: 3, lose: 2, goals: { for: 50, against: 22 } } },
    { rank: 2, team: { id: 50, name: "مانشستر سيتي", logo: "https://media.api-sports.io/football/teams/50.png" }, points: 51, goalsDiff: 32, group: "Premier League", form: "WDLWW", status: "same", all: { played: 22, win: 16, draw: 3, lose: 3, goals: { for: 56, against: 24 } } },
    { rank: 3, team: { id: 42, name: "أرسنال", logo: "https://media.api-sports.io/football/teams/42.png" }, points: 48, goalsDiff: 21, group: "Premier League", form: "WWLWD", status: "same", all: { played: 22, win: 14, draw: 6, lose: 2, goals: { for: 45, against: 24 } } },
    { rank: 4, team: { id: 49, name: "تشيلسي", logo: "https://media.api-sports.io/football/teams/49.png" }, points: 41, goalsDiff: 12, group: "Premier League", form: "DWLWW", status: "same", all: { played: 22, win: 12, draw: 5, lose: 5, goals: { for: 40, against: 28 } } },
    { rank: 5, team: { id: 47, name: "توتنهام", logo: "https://media.api-sports.io/football/teams/47.png" }, points: 40, goalsDiff: 14, group: "Premier League", form: "LWWLD", status: "same", all: { played: 22, win: 12, draw: 4, lose: 6, goals: { for: 44, against: 30 } } },
    { rank: 6, team: { id: 33, name: "مانشستر يونايتد", logo: "https://media.api-sports.io/football/teams/33.png" }, points: 35, goalsDiff: -2, group: "Premier League", form: "WLDDW", status: "same", all: { played: 22, win: 10, draw: 5, lose: 7, goals: { for: 32, against: 34 } } }
  ],
  140: [
    { rank: 1, team: { id: 541, name: "ريال مدريد", logo: "https://media.api-sports.io/football/teams/541.png" }, points: 58, goalsDiff: 30, group: "La Liga", form: "WWWWW", status: "same", all: { played: 23, win: 18, draw: 4, lose: 1, goals: { for: 52, against: 22 } } },
    { rank: 2, team: { id: 529, name: "برشلونة", logo: "https://media.api-sports.io/football/teams/529.png" }, points: 53, goalsDiff: 24, group: "La Liga", form: "WLWWW", status: "same", all: { played: 23, win: 16, draw: 5, lose: 2, goals: { for: 49, against: 25 } } },
    { rank: 3, team: { id: 530, name: "أتلتيكو مدريد", logo: "https://media.api-sports.io/football/teams/530.png" }, points: 47, goalsDiff: 18, group: "La Liga", form: "WDLWD", status: "same", all: { played: 23, win: 14, draw: 5, lose: 4, goals: { for: 41, against: 23 } } },
    { rank: 4, team: { id: 536, name: "إشبيلية", logo: "https://media.api-sports.io/football/teams/536.png" }, points: 39, goalsDiff: 8, group: "La Liga", form: "DWLWW", status: "same", all: { played: 23, win: 11, draw: 6, lose: 6, goals: { for: 35, against: 27 } } }
  ],
  233: [
    { rank: 1, team: { id: 1007, name: "الأهلي", logo: "https://media.api-sports.io/football/teams/1007.png" }, points: 46, goalsDiff: 25, group: "Egyptian Premier League", form: "WWWDW", status: "same", all: { played: 18, win: 14, draw: 4, lose: 0, goals: { for: 38, against: 13 } } },
    { rank: 2, team: { id: 1009, name: "بيراميدز", logo: "https://media.api-sports.io/football/teams/1009.png" }, points: 40, goalsDiff: 18, group: "Egyptian Premier League", form: "WLWWW", status: "same", all: { played: 18, win: 12, draw: 4, lose: 2, goals: { for: 32, against: 14 } } },
    { rank: 3, team: { id: 1008, name: "الزمالك", logo: "https://media.api-sports.io/football/teams/1008.png" }, points: 38, goalsDiff: 14, group: "Egyptian Premier League", form: "WDLWW", status: "same", all: { played: 18, win: 11, draw: 5, lose: 2, goals: { for: 29, against: 15 } } },
    { rank: 4, team: { id: 1010, name: "مودرن سبورت", logo: "https://media.api-sports.io/football/teams/1010.png" }, points: 30, goalsDiff: 5, group: "Egyptian Premier League", form: "DDWLW", status: "same", all: { played: 18, win: 8, draw: 6, lose: 4, goals: { for: 22, against: 17 } } }
  ]
};

export const MOCK_LINEUP_HOME: TeamLineup = {
  team: { id: 1007, name: "الأهلي", logo: "https://media.api-sports.io/football/teams/1007.png", colors: null },
  coach: { id: 1, name: "مارسيل كولر", photo: null },
  formation: "4-3-3",
  startXI: [
    { player: { id: 11, name: "محمد الشناوي", number: 1, pos: "G", grid: "1:1" } },
    { player: { id: 12, name: "محمد هاني", number: 30, pos: "D", grid: "2:1" } },
    { player: { id: 13, name: "رامي ربيعة", number: 5, pos: "D", grid: "2:2" } },
    { player: { id: 14, name: "ياسر إبراهيم", number: 6, pos: "D", grid: "2:3" } },
    { player: { id: 15, name: "يحيى عطية الله", number: 18, pos: "D", grid: "2:4" } },
    { player: { id: 16, name: "مروان عطية", number: 13, pos: "M", grid: "3:1" } },
    { player: { id: 17, name: "إمام عاشور", number: 22, pos: "M", grid: "3:2" } },
    { player: { id: 18, name: "أكرم توفيق", number: 8, pos: "M", grid: "3:3" } },
    { player: { id: 19, name: "حسين الشحات", number: 14, pos: "F", grid: "4:1" } },
    { player: { id: 20, name: "وسام أبو علي", number: 9, pos: "F", grid: "4:2" } },
    { player: { id: 21, name: "بيرسي تاو", number: 10, pos: "F", grid: "4:3" } }
  ],
  substitutes: [
    { player: { id: 22, name: "مصطفى شوبير", number: 31, pos: "G", grid: null } },
    { player: { id: 23, name: "عمر كمال", number: 4, pos: "D", grid: null } },
    { player: { id: 24, name: "أحمد نبيل كوكا", number: 26, pos: "M", grid: null } },
    { player: { id: 25, name: "محمد مجدي أفشة", number: 19, pos: "M", grid: null } },
    { player: { id: 26, name: "رضا سليم", number: 12, pos: "F", grid: null } },
    { player: { id: 27, name: "محمود كهربا", number: 7, pos: "F", grid: null } }
  ]
};

export const MOCK_LINEUP_AWAY: TeamLineup = {
  team: { id: 1008, name: "الزمالك", logo: "https://media.api-sports.io/football/teams/1008.png", colors: null },
  coach: { id: 2, name: "خوسيه غوميز", photo: null },
  formation: "4-2-3-1",
  startXI: [
    { player: { id: 31, name: "محمد صبحي", number: 16, pos: "G", grid: "1:1" } },
    { player: { id: 32, name: "عمر جابر", number: 4, pos: "D", grid: "2:1" } },
    { player: { id: 33, name: "حمزة المثلوثي", number: 24, pos: "D", grid: "2:2" } },
    { player: { id: 34, name: "حسام عبد المجيد", number: 2, pos: "D", grid: "2:3" } },
    { player: { id: 35, name: "أحمد فتوح", number: 29, pos: "D", grid: "2:4" } },
    { player: { id: 36, name: "دونجا", number: 8, pos: "M", grid: "3:1" } },
    { player: { id: 37, name: "عبدالله السعيد", number: 19, pos: "M", grid: "3:2" } },
    { player: { id: 38, name: "أحمد سيد زيزو", number: 25, pos: "M", grid: "3:3" } },
    { player: { id: 39, name: "ناصر ماهر", number: 10, pos: "M", grid: "3:4" } },
    { player: { id: 40, name: "مصطفى شلبي", number: 11, pos: "M", grid: "3:5" } },
    { player: { id: 41, name: "سيف الدين الجزيري", number: 9, pos: "F", grid: "4:1" } }
  ],
  substitutes: [
    { player: { id: 42, name: "محمود الشناوي", number: 1, pos: "G", grid: null } },
    { player: { id: 43, name: "مصطفى الزناري", number: 5, pos: "D", grid: null } },
    { player: { id: 44, name: "زياد كمال", number: 15, pos: "M", grid: null } },
    { player: { id: 45, name: "شيكابالا", number: 18, pos: "M", grid: null } },
    { player: { id: 46, name: "ناصر منسي", number: 17, pos: "F", grid: null } },
    { player: { id: 47, name: "سامسون أكينيولا", number: 21, pos: "F", grid: null } }
  ]
};

export const MOCK_EVENTS: MatchEvent[] = [
  {
    time: { elapsed: 12, extra: null },
    team: { id: 1007, name: "الأهلي", logo: "https://media.api-sports.io/football/teams/1007.png" },
    player: { id: 19, name: "حسين الشحات" },
    assist: { id: 17, name: "إمام عاشور" },
    type: "Goal",
    detail: "Normal Goal",
    comments: null
  },
  {
    time: { elapsed: 35, extra: null },
    team: { id: 1008, name: "الزمالك", logo: "https://media.api-sports.io/football/teams/1008.png" },
    player: { id: 33, name: "حمزة المثلوثي" },
    assist: null,
    type: "Card",
    detail: "Yellow Card",
    comments: "خشن"
  },
  {
    time: { elapsed: 58, extra: null },
    team: { id: 1008, name: "الزمالك", logo: "https://media.api-sports.io/football/teams/1008.png" },
    player: { id: 45, name: "شيكابالا" },
    assist: { id: 40, name: "مصطفى شلبي" },
    type: "subst",
    detail: "Substituted",
    comments: null
  }
];
