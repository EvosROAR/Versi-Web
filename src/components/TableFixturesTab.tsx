import React from 'react';
import { GameState } from '../types/esports';
import { ORG_HOME_ID } from '../data/initialWorld';
import { getBackgroundPair, getOpponentForMatchday, PRIZE_BY_PLACEMENT, SPONSOR_BASE } from '../engine/seasonEngine';
import { Trophy, Calendar, DollarSign, Award, Shield } from 'lucide-react';

interface TableFixturesTabProps {
  state: GameState;
}

export const TableFixturesTab: React.FC<TableFixturesTabProps> = ({ state }) => {
  const standings = Object.values(state.clubs)
    .filter(c => c.id !== "org:free-agent")
    .sort((a, b) => b.tablePoints - a.tablePoints || b.prestige - a.prestige);

  const opponentId = getOpponentForMatchday(state);
  const opponent = state.clubs[opponentId];
  const bgPairIds = getBackgroundPair(state, opponentId);
  const bgClubA = state.clubs[bgPairIds[0]];
  const bgClubB = state.clubs[bgPairIds[1]];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* Standings Table */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-[#12201c] border border-[#2a4038] rounded-lg overflow-hidden">
          <div className="p-4 border-b border-[#2a4038] flex items-center justify-between">
            <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#d4a017]" />
              SEA CIRCUIT LEAGUE TABLE (SEASON {state.season.season})
            </h2>
            <span className="text-xs text-[#8fa39a]">Matchday {state.season.matchday}/5</span>
          </div>

          <table className="w-full text-left text-xs text-[#e8efe9]">
            <thead className="bg-[#0b1412] text-[#8fa39a] uppercase text-[10px] tracking-wider border-b border-[#2a4038]">
              <tr>
                <th className="py-3 px-4">Pos</th>
                <th className="py-3 px-4">Club</th>
                <th className="py-3 px-4">Prestige</th>
                <th className="py-3 px-4 text-center">Budget</th>
                <th className="py-3 px-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a4038]/50">
              {standings.map((club, index) => {
                const isHome = club.id === ORG_HOME_ID;
                return (
                  <tr
                    key={club.id}
                    className={`hover:bg-[#1a2e28] transition ${isHome ? 'bg-[#3ecf9a]/10 font-semibold' : ''}`}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-sm">
                      {index + 1 === 1 ? (
                        <span className="text-[#d4a017]">🥇 1</span>
                      ) : index + 1 === 2 ? (
                        <span className="text-slate-300">🥈 2</span>
                      ) : index + 1 === 3 ? (
                        <span className="text-amber-600">🥉 3</span>
                      ) : (
                        index + 1
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-white flex items-center gap-2">
                      <Shield className={`w-4 h-4 ${isHome ? 'text-[#3ecf9a]' : 'text-[#8fa39a]'}`} />
                      <span>{club.name}</span>
                      {isHome && (
                        <span className="text-[10px] bg-[#3ecf9a]/20 text-[#3ecf9a] px-1.5 py-0.2 rounded border border-[#3ecf9a]/30">
                          YOU
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[#8fa39a]">
                      {club.prestige}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[#3ecf9a] text-center">
                      {club.budget}k
                    </td>

                    <td className="py-3.5 px-4 font-mono text-base font-bold text-[#3ecf9a] text-right">
                      {club.tablePoints} pts
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Projected Prize Breakdown */}
        <div className="bg-[#12201c] border border-[#2a4038] p-4 rounded-lg space-y-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-[#3ecf9a]" />
            Season Prize & Financial Structure
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {PRIZE_BY_PLACEMENT.map((prize, idx) => (
              <div key={idx} className="bg-[#0b1412] p-2.5 rounded border border-[#2a4038] text-center">
                <div className="text-[10px] text-[#8fa39a]">Rank {idx + 1} Prize</div>
                <div className="font-mono font-bold text-[#3ecf9a] text-sm">{prize}k</div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#8fa39a]">
            * Additional +{SPONSOR_BASE}k sponsor payout is awarded to all clubs at season close, minus total squad wages.
          </p>
        </div>
      </div>

      {/* Fixture Schedule */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-[#12201c] border border-[#2a4038] p-4 rounded-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#2a4038] pb-3">
            <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#6ec1ff]" />
              NEXT MATCHDAY (M{state.season.matchday + 1}/5)
            </h2>
            <span className="text-xs text-[#3ecf9a] font-mono">Day {state.season.clockDay + 1}</span>
          </div>

          {state.season.matchday < state.season.length ? (
            <div className="space-y-3">
              {/* Main Feature Match */}
              <div className="bg-[#0b1412] border border-[#3ecf9a]/40 p-3.5 rounded-lg">
                <div className="text-[10px] uppercase font-semibold text-[#3ecf9a] tracking-wider mb-2">
                  Featured Match
                </div>
                <div className="flex items-center justify-between text-sm font-bold text-white">
                  <span className="text-[#3ecf9a]">{state.clubs[ORG_HOME_ID].name}</span>
                  <span className="text-xs text-[#8fa39a] font-mono px-2 py-0.5 bg-[#12201c] rounded">VS</span>
                  <span>{opponent ? opponent.name : 'Rival'}</span>
                </div>
              </div>

              {/* Background Match */}
              {bgClubA && bgClubB && (
                <div className="bg-[#0b1412] border border-[#2a4038] p-3 rounded-lg">
                  <div className="text-[10px] uppercase font-semibold text-[#8fa39a] tracking-wider mb-1.5">
                    Background Fixture
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#e8efe9]">
                    <span>{bgClubA.name}</span>
                    <span className="text-[10px] text-[#8fa39a]">vs</span>
                    <span>{bgClubB.name}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#0b1412] p-4 rounded text-center text-xs text-[#3ecf9a] space-y-2 border border-[#3ecf9a]/30">
              <Award className="w-6 h-6 text-[#d4a017] mx-auto" />
              <div className="font-semibold text-sm">All Matchdays Completed!</div>
              <p className="text-[#8fa39a]">Press "Next Season" in the top header to process end-of-season books and start the next campaign.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
