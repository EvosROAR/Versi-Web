import { Club, GameState, Player, PlayerDrive, PresentationItem, PresentationKind } from '../types/esports';

export const ORG_HOME_ID = "org:player-ecosystem"; // Nova Apex
export const ORG_RIVAL_ID = "org:rival-high";       // Iron Wave
export const ORG_CRIMSON_ID = "org:crimson-fox";    // Crimson Fox
export const ORG_OWLS_ID = "org:azure-owls";        // Azure Owls
export const FREE_AGENT_ORG_ID = "org:free-agent";  // Free Agency

export const INITIAL_CLUBS: Record<string, Club> = {
  [ORG_HOME_ID]: {
    id: ORG_HOME_ID,
    name: "Nova Apex",
    prestige: 50,
    budget: 1000,
    tablePoints: 0,
    roster: ["performer:home-1", "performer:home-2", "performer:home-3", "performer:home-4", "performer:home-5"],
    lineup: ["performer:home-1", "performer:home-2", "performer:home-3", "performer:home-4", "performer:home-5"],
  },
  [ORG_RIVAL_ID]: {
    id: ORG_RIVAL_ID,
    name: "Iron Wave",
    prestige: 60,
    budget: 1000,
    tablePoints: 0,
    roster: ["performer:away-1", "performer:away-2", "performer:away-3", "performer:away-4", "performer:away-5"],
    lineup: ["performer:away-1", "performer:away-2", "performer:away-3", "performer:away-4", "performer:away-5"],
  },
  [ORG_CRIMSON_ID]: {
    id: ORG_CRIMSON_ID,
    name: "Crimson Fox",
    prestige: 70,
    budget: 1000,
    tablePoints: 0,
    roster: ["performer:cf-1", "performer:cf-2", "performer:cf-3", "performer:cf-4", "performer:cf-5"],
    lineup: ["performer:cf-1", "performer:cf-2", "performer:cf-3", "performer:cf-4", "performer:cf-5"],
  },
  [ORG_OWLS_ID]: {
    id: ORG_OWLS_ID,
    name: "Azure Owls",
    prestige: 38,
    budget: 1000,
    tablePoints: 0,
    roster: ["performer:ao-1", "performer:ao-2", "performer:ao-3", "performer:ao-4", "performer:ao-5"],
    lineup: ["performer:ao-1", "performer:ao-2", "performer:ao-3", "performer:ao-4", "performer:ao-5"],
  },
  [FREE_AGENT_ORG_ID]: {
    id: FREE_AGENT_ORG_ID,
    name: "Free Agency",
    prestige: 0,
    budget: 0,
    tablePoints: 0,
    roster: ["performer:fa-1", "performer:fa-2"],
    lineup: [],
  },
};

export const INITIAL_PLAYERS: Record<string, Player> = {
  // Nova Apex
  "performer:home-1": { id: "performer:home-1", name: "Rizky Nova", clubId: ORG_HOME_ID, isStarter: true, skill: 82, potential: 88, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 41, askingFee: 504 },
  "performer:home-2": { id: "performer:home-2", name: "Alya Frost", clubId: ORG_HOME_ID, isStarter: true, skill: 78, potential: 82, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 39, askingFee: 476 },
  "performer:home-3": { id: "performer:home-3", name: "Kenji Vale", clubId: ORG_HOME_ID, isStarter: true, skill: 74, potential: 79, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 37, askingFee: 454 },
  "performer:home-4": { id: "performer:home-4", name: "Mira Sol", clubId: ORG_HOME_ID, isStarter: true, skill: 85, potential: 91, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 42, askingFee: 522 },
  "performer:home-5": { id: "performer:home-5", name: "Dex Orion", clubId: ORG_HOME_ID, isStarter: true, skill: 80, potential: 84, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 40, askingFee: 488 },

  // Iron Wave
  "performer:away-1": { id: "performer:away-1", name: "Juno Blade", clubId: ORG_RIVAL_ID, isStarter: true, skill: 86, potential: 90, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 43, askingFee: 524 },
  "performer:away-2": { id: "performer:away-2", name: "Sera Quinn", clubId: ORG_RIVAL_ID, isStarter: true, skill: 81, potential: 86, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 40, askingFee: 496 },
  "performer:away-3": { id: "performer:away-3", name: "Viktor Ash", clubId: ORG_RIVAL_ID, isStarter: true, skill: 74, potential: 78, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 37, askingFee: 452 },
  "performer:away-4": { id: "performer:away-4", name: "Nina Cross", clubId: ORG_RIVAL_ID, isStarter: true, skill: 84, potential: 89, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 42, askingFee: 514 },
  "performer:away-5": { id: "performer:away-5", name: "Omar Drift", clubId: ORG_RIVAL_ID, isStarter: true, skill: 77, potential: 81, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 38, askingFee: 470 },

  // Crimson Fox
  "performer:cf-1": { id: "performer:cf-1", name: "Draven Kolt", clubId: ORG_CRIMSON_ID, isStarter: true, skill: 88, potential: 92, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 44, askingFee: 536 },
  "performer:cf-2": { id: "performer:cf-2", name: "Tessa Wren", clubId: ORG_CRIMSON_ID, isStarter: true, skill: 85, potential: 88, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 42, askingFee: 516 },
  "performer:cf-3": { id: "performer:cf-3", name: "Milo Hart", clubId: ORG_CRIMSON_ID, isStarter: true, skill: 78, potential: 80, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 39, askingFee: 472 },
  "performer:cf-4": { id: "performer:cf-4", name: "Suri Anand", clubId: ORG_CRIMSON_ID, isStarter: true, skill: 81, potential: 84, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 40, askingFee: 492 },
  "performer:cf-5": { id: "performer:cf-5", name: "Bo Ramsey", clubId: ORG_CRIMSON_ID, isStarter: true, skill: 75, potential: 77, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 37, askingFee: 454 },

  // Azure Owls
  "performer:ao-1": { id: "performer:ao-1", name: "Yuki Tan", clubId: ORG_OWLS_ID, isStarter: true, skill: 70, potential: 90, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 35, askingFee: 460 },
  "performer:ao-2": { id: "performer:ao-2", name: "Petra Lind", clubId: ORG_OWLS_ID, isStarter: true, skill: 68, potential: 74, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 34, askingFee: 420 },
  "performer:ao-3": { id: "performer:ao-3", name: "Iggy Bram", clubId: ORG_OWLS_ID, isStarter: true, skill: 66, potential: 71, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 33, askingFee: 406 },
  "performer:ao-4": { id: "performer:ao-4", name: "Cato Diaz", clubId: ORG_OWLS_ID, isStarter: true, skill: 69, potential: 73, personality: "Loyal", drive: PlayerDrive.LOYAL, morale: 70, wantsOut: false, wage: 34, askingFee: 422 },
  "performer:ao-5": { id: "performer:ao-5", name: "Nia Kessler", clubId: ORG_OWLS_ID, isStarter: true, skill: 71, potential: 76, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 35, askingFee: 436 },

  // Free Agents
  "performer:fa-1": { id: "performer:fa-1", name: "Kai Rivers", clubId: FREE_AGENT_ORG_ID, isStarter: false, skill: 72, potential: 76, personality: "Materialistic", drive: PlayerDrive.MONEY, morale: 70, wantsOut: false, wage: 36, askingFee: 0 },
  "performer:fa-2": { id: "performer:fa-2", name: "Lena Voss", clubId: FREE_AGENT_ORG_ID, isStarter: false, skill: 80, potential: 87, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 40, askingFee: 0 },

  // Academy Prospects
  "performer:academy-1": { id: "performer:academy-1", name: "Academy Prospect A", clubId: ORG_HOME_ID, isStarter: false, skill: 58, potential: 78, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 29, askingFee: 0 },
  "performer:academy-2": { id: "performer:academy-2", name: "Academy Prospect B", clubId: ORG_HOME_ID, isStarter: false, skill: 55, potential: 75, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 27, askingFee: 0 },
  "performer:academy-3": { id: "performer:academy-3", name: "Academy Prospect C", clubId: ORG_HOME_ID, isStarter: false, skill: 60, potential: 80, personality: "Driven", drive: PlayerDrive.AMBITION, morale: 70, wantsOut: false, wage: 30, askingFee: 0 },
};

export const INITIAL_WIRE_ITEMS: PresentationItem[] = [
  {
    id: "init-1",
    kind: PresentationKind.NEWS_ITEM,
    headline: "SEA Circuit Season 1 officially begins — 4 clubs ready for matchday 1",
    causeRef: "season_start:s1",
    commitId: "c-00101",
    isTruth: false,
    category: "Season Event",
    day: 200,
  },
  {
    id: "init-2",
    kind: PresentationKind.NEWS_ITEM,
    headline: "Transfer desk open for early-season scouting and contract negotiations",
    causeRef: "transfer_window:open",
    commitId: "c-00102",
    isTruth: false,
    category: "Transfer Desk",
    day: 200,
  }
];

export function createInitialGameState(): GameState {
  const players: Record<string, Player> = JSON.parse(JSON.stringify(INITIAL_PLAYERS));

  // Generate initial multi-season historical skill progression for each player
  Object.values(players).forEach(p => {
    const curSkill = p.skill;
    const pot = p.potential;
    const baseMorale = p.morale || 70;

    // 4 historical points leading up to current season 1 start
    p.skillHistory = [
      { label: "S0 M1", season: 0, matchday: 1, skill: Math.max(40, curSkill - 6), potential: pot, morale: Math.max(50, baseMorale - 10) },
      { label: "S0 M3", season: 0, matchday: 3, skill: Math.max(42, curSkill - 4), potential: pot, morale: Math.max(55, baseMorale - 5) },
      { label: "S0 M5", season: 0, matchday: 5, skill: Math.max(44, curSkill - 2), potential: pot, morale: baseMorale },
      { label: "S1 M0", season: 1, matchday: 0, skill: curSkill, potential: pot, morale: baseMorale },
    ];
  });

  return {
    clubs: JSON.parse(JSON.stringify(INITIAL_CLUBS)),
    players,
    beliefs: [],
    season: {
      season: 1,
      matchday: 0,
      length: 5,
      clockDay: 200,
      transferWindowOpen: true,
    },
    wireItems: [...INITIAL_WIRE_ITEMS],
    logs: ["New game initialized — Season 1 · Matchday 0/5"],
    flashMessage: "New game started — Season 1 · Matchday 0/5. Pick a market player, then Scout or set Lineup.",
    selectedTargetId: "performer:away-1",
  };
}
