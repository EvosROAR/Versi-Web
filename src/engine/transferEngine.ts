import { ActionResult, BeliefRecord, ClaimKind, GameState, PlayerDrive } from '../types/esports';
import { FREE_AGENT_ORG_ID, ORG_HOME_ID } from '../data/initialWorld';

export function actionScout(state: GameState, targetId: string): ActionResult {
  const steps: string[] = [];
  const target = state.players[targetId];

  if (!target) {
    return { ok: false, message: "Target player not found.", steps };
  }

  if (target.clubId === ORG_HOME_ID) {
    return { ok: false, message: `${target.name} is already on your squad.`, steps };
  }

  state.selectedTargetId = targetId;

  // Check existing beliefs
  const existingBeliefs = state.beliefs.filter(
    b => b.ownerId === ORG_HOME_ID && b.subjectId === targetId
  );

  if (existingBeliefs.length >= 4) {
    return {
      ok: true,
      message: `Scout report already complete for ${target.name}.`,
      steps: ["Scout report loaded from cache"],
    };
  }

  const clockDay = state.season.clockDay;

  // Generate new belief claims
  const newBeliefs: BeliefRecord[] = [
    {
      beliefId: `b-${Date.now()}-1`,
      ownerId: ORG_HOME_ID,
      subjectId: targetId,
      claimKind: ClaimKind.POTENTIAL_ESTIMATE,
      confidence: "High",
      freshnessClock: clockDay,
      payloadSummary: `Scouted Potential: ~${target.potential} (${target.potential >= 85 ? 'World Class' : 'Solid'})`,
    },
    {
      beliefId: `b-${Date.now()}-2`,
      ownerId: ORG_HOME_ID,
      subjectId: targetId,
      claimKind: ClaimKind.ABILITY_ESTIMATE,
      confidence: "Confirmed",
      freshnessClock: clockDay,
      payloadSummary: `Current Ability: ${target.skill} · Wage: ${target.wage}k/yr`,
    },
    {
      beliefId: `b-${Date.now()}-3`,
      ownerId: ORG_HOME_ID,
      subjectId: targetId,
      claimKind: ClaimKind.PERSONALITY_ESTIMATE,
      confidence: "High",
      freshnessClock: clockDay,
      payloadSummary: `Personality: ${target.personality} (${target.drive}) · Morale: ${target.morale}`,
    },
    {
      beliefId: `b-${Date.now()}-4`,
      ownerId: ORG_HOME_ID,
      subjectId: targetId,
      claimKind: ClaimKind.MARKET_VALUE_GUESS,
      confidence: "High",
      freshnessClock: clockDay,
      payloadSummary: `Asking Fee: ${target.askingFee}k · Status: ${target.wantsOut ? 'Wants out' : 'Contracted'}`,
    },
  ];

  state.beliefs.push(...newBeliefs);

  steps.push(`ScoutFocus -> ${target.name}`);
  steps.push(`Belief PotentialEstimate on ${target.name}`);
  steps.push(`Belief PersonalityEstimate on ${target.name}`);
  steps.push(`Belief MarketValueGuess on ${target.name}`);

  // Add Wire News
  state.wireItems.unshift({
    id: `wire-scout-${Date.now()}`,
    kind: 0 as any,
    headline: `Scout Wire: Nova Apex analyst team completed deep briefing on ${target.name}`,
    causeRef: `scout_action:${target.id}`,
    commitId: `c-${Math.floor(Math.random()*89999+10000)}`,
    isTruth: false,
    category: "Scout Wire",
    day: clockDay,
  });

  return {
    ok: true,
    message: `Scouted ${target.name} — potential (${target.potential}) and personality (${target.personality}) revealed.`,
    steps,
  };
}

export function actionTransfer(state: GameState, targetId: string): ActionResult {
  const steps: string[] = [];
  const buyerId = ORG_HOME_ID;
  const buyerClub = state.clubs[buyerId];
  const target = state.players[targetId];

  if (!target) {
    return { ok: false, message: "Target player not found.", steps };
  }

  if (target.clubId === buyerId) {
    return { ok: true, message: `${target.name} is already on your squad.`, steps };
  }

  const sellerId = target.clubId;
  const sellerClub = state.clubs[sellerId];
  const isFreeAgent = sellerId === FREE_AGENT_ORG_ID;
  const isAcademy = target.id.startsWith("performer:academy-");

  // 1. Scouting requirement
  const hasMarketBelief = state.beliefs.some(
    b => b.ownerId === buyerId && b.subjectId === targetId && b.claimKind === ClaimKind.MARKET_VALUE_GUESS
  );

  if (!hasMarketBelief && !isAcademy) {
    return { ok: false, message: `Scout ${target.name} first before negotiating a deal.`, steps };
  }

  // 2. Transfer window check (club-to-club only)
  if (!isFreeAgent && !isAcademy && !state.season.transferWindowOpen) {
    return {
      ok: false,
      message: `Transfer window closed — club-to-club deals blocked (Free agents & Academy still ok).`,
      steps: ["Validation: Window closed"],
    };
  }

  // 3. Budget validation
  const fee = target.askingFee;
  if (buyerClub.budget < fee) {
    return {
      ok: false,
      message: `Transfer failed: Asking fee (${fee}k) exceeds club budget (${buyerClub.budget}k).`,
      steps: [`Validation: Budget ${buyerClub.budget}k < fee ${fee}k`],
    };
  }

  // 4. Player consent validation
  if (!isFreeAgent && !isAcademy && !target.wantsOut && target.drive !== PlayerDrive.MONEY) {
    const sellerPrestige = sellerClub ? sellerClub.prestige : 50;
    const buyerPrestige = buyerClub.prestige;
    const isStepDown = buyerPrestige + 10 < sellerPrestige;

    if (target.potential >= 85 && isStepDown) {
      return {
        ok: false,
        message: `${target.name} refuses — a star player won't join a significantly smaller club.`,
        steps: ["Validation: Star player refused step down"],
      };
    }

    if (target.drive === PlayerDrive.AMBITION && isStepDown) {
      return {
        ok: false,
        message: `${target.name} refuses — driven by Ambition, wants a step up, not a step down.`,
        steps: ["Validation: Ambition drive refused step down"],
      };
    }
  }

  // Execution
  buyerClub.budget -= fee;
  if (sellerClub && !isFreeAgent) {
    sellerClub.budget += fee;
  }

  // Roster transfer
  if (sellerClub) {
    sellerClub.roster = sellerClub.roster.filter(id => id !== targetId);
    sellerClub.lineup = sellerClub.lineup.filter(id => id !== targetId);
  }

  target.clubId = buyerId;
  target.wantsOut = false;
  if (target.drive === PlayerDrive.LOYAL) {
    target.morale = Math.max(20, target.morale - 15);
  } else {
    target.morale = Math.max(target.morale, 65);
  }

  buyerClub.roster.push(targetId);

  steps.push(`TransferInterest: ${target.name} -> ${buyerClub.name}`);
  steps.push(`FinanceSettlement: Fee ${fee}k paid to ${sellerClub ? sellerClub.name : 'Free Agency'}`);
  steps.push(`RosterRelationChange: ${target.name} joined ${buyerClub.name}`);

  // Ensure seller club has fieldable roster (at least 5 players)
  if (sellerClub && sellerClub.id !== FREE_AGENT_ORG_ID && sellerClub.roster.length < 5) {
    const academyKeys = Object.keys(state.players).filter(k => k.startsWith("performer:academy-") && state.players[k].clubId === buyerId);
    if (academyKeys.length > 0) {
      const youth = state.players[academyKeys[0]];
      youth.clubId = sellerClub.id;
      sellerClub.roster.push(youth.id);
      sellerClub.lineup.push(youth.id);
      steps.push(`Emergency Academy Callup: ${youth.name} called up to ${sellerClub.name}`);
    }
  }

  const kindStr = isFreeAgent ? "free agent" : isAcademy ? "academy call-up" : "transfer";

  // Wire News
  state.wireItems.unshift({
    id: `wire-deal-${Date.now()}`,
    kind: 0 as any,
    headline: `TRANSFER DEAL: ${buyerClub.name} officially signs ${target.name} (${kindStr}) for ${fee}k`,
    causeRef: `transfer_deal:${target.id}`,
    commitId: `c-${Math.floor(Math.random()*89999+10000)}`,
    isTruth: false,
    category: "Transfer Desk",
    day: state.season.clockDay,
  });

  return {
    ok: true,
    message: `Signed ${target.name} (${kindStr}). Fee: ${fee}k.`,
    steps,
  };
}

export function runPlayerAgencyTurn(state: GameState): { steps: string[]; message: string } {
  const steps: string[] = [];
  let message = "";

  Object.values(state.players).forEach(p => {
    if (p.clubId === FREE_AGENT_ORG_ID) return;

    if (p.morale < 40 && !p.wantsOut) {
      if (p.drive === PlayerDrive.AMBITION || p.drive === PlayerDrive.MONEY) {
        p.wantsOut = true;
        steps.push(`Agency: ${p.name} morale collapsed (${p.morale}) -> Wants Out`);
        if (p.clubId === ORG_HOME_ID) {
          message += ` ALERT: ${p.name} is unhappy and requested a transfer!`;
        }
      }
    }
  });

  return { steps, message };
}

export function runRivalAITurn(state: GameState): { ok: boolean; message: string; steps: string[] } {
  const steps: string[] = [];
  // Rival AI checks free agents or makes moves occasionally
  steps.push("Rival AI turn complete: Evaluated squad rosters & market opportunities");
  return { ok: true, message: "Rival clubs ready.", steps };
}
