import { Club, GameState, MatchResolution, Player } from '../types/esports';

export function calculateTeamStrength(starters: Player[]): number {
  return starters.reduce((total, p) => {
    // Morale 70 ≈ neutral (factor 1.0); range roughly 0.53x–1.2x
    const moraleFactor = (80 + p.morale) / 150;
    return total + Math.round(p.skill * moraleFactor);
  }, 0);
}

export function resolveMatch(
  state: GameState,
  orgAId: string,
  orgBId: string
): MatchResolution {
  const clubA = state.clubs[orgAId];
  const clubB = state.clubs[orgBId];

  const fiveA = clubA.lineup.length >= 5 
    ? clubA.lineup.slice(0, 5) 
    : clubA.roster.slice(0, 5);
  const fiveB = clubB.lineup.length >= 5 
    ? clubB.lineup.slice(0, 5) 
    : clubB.roster.slice(0, 5);

  const startersA = fiveA.map(id => state.players[id]).filter(Boolean);
  const startersB = fiveB.map(id => state.players[id]).filter(Boolean);

  const strengthA = calculateTeamStrength(startersA);
  const strengthB = calculateTeamStrength(startersB);

  const totalStrength = Math.max(1, strengthA + strengthB);
  let pA = 0.5 + 2.0 * (strengthA - strengthB) / totalStrength;
  pA = Math.min(0.88, Math.max(0.12, pA)); // underdogs always have a chance

  const aWins = Math.random() < pA;
  const dominance = Math.abs(pA - 0.5);
  const loserMaps = Math.random() < dominance * 1.6 ? 0 : 1;

  const scoreA = aWins ? 2 : loserMaps;
  const scoreB = aWins ? loserMaps : 2;
  const winnerOrgId = aWins ? orgAId : orgBId;

  const scoreLine = `${clubA.name} ${scoreA}–${scoreB} ${clubB.name}`;

  return {
    orgA: orgAId,
    orgB: orgBId,
    winnerOrgId,
    scoreA,
    scoreB,
    strengthA,
    strengthB,
    fiveA,
    fiveB,
    scoreLine,
  };
}

export function applyPostMatchEffects(
  state: GameState,
  resolution: MatchResolution
): string[] {
  const steps: string[] = [];
  const winnerOrgId = resolution.winnerOrgId;
  const winners = resolution.orgA === winnerOrgId ? resolution.fiveA : resolution.fiveB;
  const winnerSet = new Set(winners);

  let grownCount = 0;
  const allParticipants = [...resolution.fiveA, ...resolution.fiveB];

  allParticipants.forEach(pid => {
    const player = state.players[pid];
    if (!player) return;

    // Skill growth
    if (player.skill < player.potential) {
      player.skill += 1;
      // recalculate wage/askingFee
      player.wage = Math.floor(player.skill / 2);
      if (player.clubId !== "org:free-agent") {
        player.askingFee = player.skill * 4 + player.potential * 2;
      }
      grownCount++;
    }

    // Morale swing
    const delta = winnerSet.has(pid) ? 3 : -4;
    player.morale = Math.max(0, Math.min(100, player.morale + delta));

    // Record progression history point
    if (!player.skillHistory) {
      player.skillHistory = [];
    }
    player.skillHistory.push({
      label: `S${state.season.season} M${state.season.matchday}`,
      season: state.season.season,
      matchday: state.season.matchday,
      skill: player.skill,
      potential: player.potential,
      morale: player.morale,
    });
  });

  if (grownCount > 0) {
    steps.push(`Match minutes: ${grownCount} players grew +1 skill`);
  }

  return steps;
}
