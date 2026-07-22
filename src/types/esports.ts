export enum PlayerDrive {
  AMBITION = "Ambition",
  MONEY = "Money",
  LOYAL = "Loyal",
}

export interface EntityRef {
  id: string;
}

export interface PlayerAgencyState {
  playerId: string;
  drive: PlayerDrive;
  morale: number; // 0-100
  wantsOut: boolean;
  lastStanceCause: string;
}

export interface PerformerProfile {
  playerId: string;
  potential: number; // 1-100
  skill: number; // 1-100
  personality: string; // e.g. "Driven", "Materialistic", "Loyal"
}

export interface SkillDataPoint {
  label: string;
  season: number;
  matchday: number;
  skill: number;
  potential: number;
  morale: number;
}

export interface Player {
  id: string;
  name: string;
  clubId: string; // org:player-ecosystem, org:rival-high, org:crimson-fox, org:azure-owls, org:free-agent
  isStarter: boolean;
  skill: number;
  potential: number;
  personality: string;
  drive: PlayerDrive;
  morale: number;
  wantsOut: boolean;
  wage: number; // in k
  askingFee: number; // in k
  skillHistory?: SkillDataPoint[];
}

export interface Club {
  id: string;
  name: string;
  prestige: number; // 0-100
  budget: number; // in k
  tablePoints: number;
  roster: string[]; // player IDs
  lineup: string[]; // starting 5 player IDs
}

export enum ClaimKind {
  ABILITY_ESTIMATE = "AbilityEstimate",
  POTENTIAL_ESTIMATE = "PotentialEstimate",
  PERSONALITY_ESTIMATE = "PersonalityEstimate",
  CONTRACT_SITUATION = "ContractSituation",
  MARKET_VALUE_GUESS = "MarketValueGuess",
}

export interface BeliefRecord {
  beliefId: string;
  ownerId: string;
  subjectId: string;
  claimKind: ClaimKind;
  confidence: "High" | "Medium" | "Confirmed";
  freshnessClock: number;
  payloadSummary: string;
}

export interface SeasonState {
  season: number;
  matchday: number; // 0..5
  length: number; // 5
  clockDay: number; // e.g. 200
  transferWindowOpen: boolean;
}

export enum PresentationKind {
  NEWS_ITEM = "NewsItem",
  TIMELINE_ENTRY = "TimelineEntry",
}

export interface PresentationItem {
  id: string;
  kind: PresentationKind;
  headline: string;
  causeRef: string;
  commitId: string;
  isTruth: boolean; // Always false for presentation items according to BC8 spec
  category: "Match Night" | "Transfer Desk" | "League Table" | "Scout Wire" | "Season Event";
  day: number;
}

export interface MatchResolution {
  orgA: string;
  orgB: string;
  winnerOrgId: string;
  scoreA: number;
  scoreB: number;
  strengthA: number;
  strengthB: number;
  fiveA: string[];
  fiveB: string[];
  scoreLine: string;
}

export interface GameState {
  clubs: Record<string, Club>;
  players: Record<string, Player>;
  beliefs: BeliefRecord[];
  season: SeasonState;
  wireItems: PresentationItem[];
  logs: string[];
  flashMessage: string;
  selectedTargetId: string | null;
}

export interface ActionResult {
  ok: boolean;
  message: string;
  steps: string[];
}
