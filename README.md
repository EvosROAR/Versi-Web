# Esports Manager — Prototype (LDM vertical slices)

Thin executable stubs — mocks only, no database.

**Match High:** `BC9` → `BC1` → `BC7` → `BC10` → `BC6` → `BC3` → `BC2`

**Transfer Deal:** `BC7 ConsumeProposal` → `BC5` dual validation → `BC2` `DealStep` x3

**BC3 mini:** Outcome Medium → Validation → `CompetitionOutcome`

**BC8 Story:** baca `BC2CommitLog` → `PresentationItem` (observer only, bukan Truth)

**UI Feed:** League Desk HTML — Official Wire + Scout Briefing (Knowledge ≠ Truth)

**BC4 Knowledge:** `InformationProposal` → Validation → `InformationAccepted` → `BeliefRecord`

**BC7 Decision:** `PerceptionBundle` → `ScoutFocus` / `TransferInterest` → BC4 / BC5 (Proposal ≠ Commit)

**Full Loop:** `BC7` → `BC4` → `BC5` → `BC6/BC3` → `BC8/UI`

**Persistence:** JSON save/load (`saves/latest.json`) + continue next match day

**Manager Desk:** interactive UI — manual **Starting Five / Bench** · scouting reveals **Ability + Potential + Personality + Fee** as Knowledge · Squad / Transfer / Play · **Season** · **Rival Disposition** · **Transfer window** · **Academy BC2 call-ups** · **Player Agency** (Drive/Morale → ContractStance)

**League v1:** 4 clubs (Nova Apex · Iron Wave · Crimson Fox · Azure Owls) with prestige tiers · rotating fixtures + background matches · **skill-based match engine** (skill × morale, underdogs can win, growth toward potential)

**Finance v1:** club budgets · transfer fees move money buyer→seller · free agents cost wages only · season prize money + sponsor − wages · broke club can't buy

**Player consent:** stars refuse smaller clubs · Ambition wants a step up · Money joins whoever pays · a player who wants out accepts any move

## Run

```powershell
cd D:\Projects\Esports-Manager-Prototype
python run_manager_desk.py
```

Browser: `http://127.0.0.1:8765/`  
Mainkan 5× **Play match day** → muncul **Next season** (squad tetap, table reset).

Requires Python 3.10+.

Design docs: `..\Esports-Manager-GDD.md`, `..\Esports-Manager-LDM.md`, `..\Esports-Manager-CoreSystemsNotes.md`.
