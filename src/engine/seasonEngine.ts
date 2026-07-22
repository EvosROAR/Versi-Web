import { ActionResult, GameState } from '../types/esports';
import { ORG_CRIMSON_ID, ORG_HOME_ID, ORG_OWLS_ID, ORG_RIVAL_ID } from '../data/initialWorld';
import { applyPostMatchEffects, resolveMatch } from './matchEngine';
import { runPlayerAgencyTurn, runRivalAITurn } from './transferEngine';

export const PRIZE_BY_PLACEMENT = [800, 500, 300, 150];
export const SPONSOR_BASE = 100;

export function getOpponentForMatchday(state: GameState): string {
  const rivals = [ORG_RIVAL_ID, ORG_CRIMSON_ID, ORG_OWLS_ID];
  return rivals[state.season.matchday % rivals.length];
}

export function getBackgroundPair(state: GameState, homeOpponentId: string): [string, string] {
  const allLeagueClubs = [ORG_HOME_ID, ORG_RIVAL_ID, ORG_CRIMSON_ID, ORG_OWLS_ID];
  const rest = allLeagueClubs.filter(id => id !== ORG_HOME_ID && id !== homeOpponentId);
  return [rest[0], rest[1]];
}

export function actionMatch(state: GameState): ActionResult {
  const steps: string[] = [];

  if (state.season.matchday >= state.season.length) {
    return {
      ok: false,
      message: `Season ${state.season.season} complete! Click "Next Season" to close books and reset fixtures.`,
      steps,
    };
  }

  // Advance day clock
  state.season.clockDay += 1;
  const currentDay = state.season.clockDay;

  // Sync transfer window (open during matchdays 0-1, closed during 2-4)
  state.season.transferWindowOpen = state.season.matchday < 1;

  // 1. Rival AI turn
  const rivalResult = runRivalAITurn(state);
  steps.push(...rivalResult.steps);

  // 2. Main Match Execution
  const opponentId = getOpponentForMatchday(state);
  const matchRes = resolveMatch(state, ORG_HOME_ID, opponentId);
  steps.push(`Match Resolution: ${matchRes.scoreLine}`);

  // Award table points (+3 for win)
  if (matchRes.winnerOrgId) {
    state.clubs[matchRes.winnerOrgId].tablePoints += 3;
    steps.push(`Table update: +3 pts to ${state.clubs[matchRes.winnerOrgId].name}`);
  }

  // Post match effects (growth & morale)
  const effectSteps = applyPostMatchEffects(state, matchRes);
  steps.push(...effectSteps);

  // 3. Background Match Execution
  const bgPair = getBackgroundPair(state, opponentId);
  const bgRes = resolveMatch(state, bgPair[0], bgPair[1]);
  if (bgRes.winnerOrgId) {
    state.clubs[bgRes.winnerOrgId].tablePoints += 3;
  }
  const bgLine = `Elsewhere: ${bgRes.scoreLine}.`;
  steps.push(`Background Match: ${bgRes.scoreLine}`);

  // 4. Player Agency Turn
  const agencyResult = runPlayerAgencyTurn(state);
  steps.push(...agencyResult.steps);

  // Advance matchday
  state.season.matchday += 1;
  state.season.transferWindowOpen = state.season.matchday <= 1;

  // Add Wire News Item
  state.wireItems.unshift({
    id: `wire-match-${Date.now()}`,
    kind: 0 as any,
    headline: `MATCHDAY RESULT: ${matchRes.scoreLine} | ${bgRes.scoreLine}`,
    causeRef: `matchday_resolution:m${state.season.matchday}`,
    commitId: `c-${Math.floor(Math.random()*89999+10000)}`,
    isTruth: false,
    category: "Match Night",
    day: currentDay,
  });

  const won = matchRes.winnerOrgId === ORG_HOME_ID;
  const homePts = state.clubs[ORG_HOME_ID].tablePoints;
  const resultMsg = `${won ? 'WON' : 'LOST'} (${matchRes.scoreA}–${matchRes.scoreB} vs ${state.clubs[opponentId].name}). ${bgLine} Nova Apex now has ${homePts} pts.${agencyResult.message}`;

  return {
    ok: true,
    message: resultMsg,
    steps,
  };
}

export function actionNextSeason(state: GameState): ActionResult {
  const steps: string[] = [];

  if (state.season.matchday < state.season.length) {
    return {
      ok: false,
      message: `Season still running (Matchday ${state.season.matchday}/${state.season.length}). Finish all 5 matchdays first.`,
      steps,
    };
  }

  // Sort standings
  const leagueClubs = [ORG_HOME_ID, ORG_RIVAL_ID, ORG_CRIMSON_ID, ORG_OWLS_ID]
    .map(id => state.clubs[id])
    .sort((a, b) => b.tablePoints - a.tablePoints);

  const champion = leagueClubs[0];
  const financeLines: string[] = [];

  // Financial Close-Out
  leagueClubs.forEach((club, placement) => {
    const prize = PRIZE_BY_PLACEMENT[placement] || 150;
    const squadPlayers = club.roster.map(id => state.players[id]).filter(Boolean);
    const wageBill = squadPlayers.reduce((sum, p) => sum + p.wage, 0);

    club.budget += prize + SPONSOR_BASE - wageBill;
    financeLines.push(`${club.name}: +${prize + SPONSOR_BASE}k prize/sponsor, -${wageBill}k wages -> ${club.budget}k`);
  });

  // Reset Table Points
  leagueClubs.forEach(club => {
    club.tablePoints = 0;
  });

  // Advance Season
  state.season.season += 1;
  state.season.matchday = 0;
  state.season.transferWindowOpen = true;
  state.season.clockDay += 10;

  steps.push(`Next Season Started: Season ${state.season.season}`);
  steps.push(...financeLines);

  // Wire News
  state.wireItems.unshift({
    id: `wire-season-${Date.now()}`,
    kind: 0 as any,
    headline: `SEASON ${state.season.season - 1} OVER: ${champion.name} crowned Champions! Prize money awarded & Season ${state.season.season} transfer window OPEN.`,
    causeRef: `season_transition:s${state.season.season}`,
    commitId: `c-${Math.floor(Math.random()*89999+10000)}`,
    isTruth: false,
    category: "Season Event",
    day: state.season.clockDay,
  });

  return {
    ok: true,
    message: `Season ${state.season.season - 1} books closed! Champion: ${champion.name}. Starting Season ${state.season.season} — transfer window OPEN. Squad & skills retained.`,
    steps,
  };
}
