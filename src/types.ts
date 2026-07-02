export interface Team {
  id: number;
  name: string;
  logo: string;
  winner: boolean | null;
}

export interface FixtureStatus {
  long: string;
  short: string;
  elapsed: number | null;
}

export interface Venue {
  id: number | null;
  name: string;
  city: string;
}

export interface FixtureInfo {
  id: number;
  referee: string | null;
  timezone: string;
  date: string;
  timestamp: number;
  periods: {
    first: number | null;
    second: number | null;
  };
  venue: Venue;
  status: FixtureStatus;
}

export interface League {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag: string | null;
  season: number;
  round: string;
}

export interface Goals {
  home: number | null;
  away: number | null;
}

export interface MatchScore {
  halftime: Goals;
  fulltime: Goals;
  extratime: Goals;
  penalty: Goals;
}

export interface Match {
  fixture: FixtureInfo;
  league: League;
  teams: {
    home: Team;
    away: Team;
  };
  goals: Goals;
  score: MatchScore;
}

export interface Player {
  id: number;
  name: string;
  number: number;
  pos: string;
  grid: string | null;
}

export interface LineupPlayer {
  player: Player;
}

export interface TeamLineup {
  team: {
    id: number;
    name: string;
    logo: string;
    colors: any;
  };
  coach: {
    id: number | null;
    name: string | null;
    photo: string | null;
  };
  formation: string;
  startXI: LineupPlayer[];
  substitutes: LineupPlayer[];
}

export interface MatchEvent {
  time: {
    elapsed: number;
    extra: number | null;
  };
  team: {
    id: number;
    name: string;
    logo: string;
  };
  player: {
    id: number | null;
    name: string;
  };
  assist: {
    id: number | null;
    name: string | null;
  } | null;
  type: 'Goal' | 'Card' | 'subst' | string;
  detail: string;
  comments: string | null;
}

export interface StandingRow {
  rank: number;
  team: {
    id: number;
    name: string;
    logo: string;
  };
  points: number;
  goalsDiff: number;
  group: string;
  form: string;
  status: string;
  all: {
    played: number;
    win: number;
    draw: number;
    lose: number;
    goals: {
      for: number;
      against: number;
    };
  };
}

export interface LeagueStandings {
  league: {
    id: number;
    name: string;
    country: string;
    logo: string;
    flag: string;
    season: number;
    standings: StandingRow[][];
  };
}
