import React, { useState } from 'react';
import { ClaimKind, GameState, Player } from '../types/esports';
import { FREE_AGENT_ORG_ID, ORG_HOME_ID } from '../data/initialWorld';
import { Search, ShoppingBag, Eye, Lock, CheckCircle, AlertCircle, Sparkles, UserPlus, LineChart as ChartIcon } from 'lucide-react';

interface TransfersTabProps {
  state: GameState;
  onScout: (targetId: string) => void;
  onTransfer: (targetId: string) => void;
  onSelectPlayer: (player: Player) => void;
}

export const TransfersTab: React.FC<TransfersTabProps> = ({ state, onScout, onTransfer, onSelectPlayer }) => {
  const [filter, setFilter] = useState<'all' | 'free' | 'clubs' | 'academy'>('all');
  const homeClub = state.clubs[ORG_HOME_ID];

  const marketPlayers = Object.values(state.players).filter(p => {
    if (p.clubId === ORG_HOME_ID && !p.id.startsWith("performer:academy-")) return false;

    if (filter === 'free') return p.clubId === FREE_AGENT_ORG_ID;
    if (filter === 'clubs') return p.clubId !== FREE_AGENT_ORG_ID && !p.id.startsWith("performer:academy-") && p.clubId !== ORG_HOME_ID;
    if (filter === 'academy') return p.id.startsWith("performer:academy-") && p.clubId === ORG_HOME_ID;

    return p.clubId !== ORG_HOME_ID || p.id.startsWith("performer:academy-");
  });

  return (
    <div className="space-y-6">

      {/* Transfer Window Status & Filter Header */}
      <div className="bg-[#12201c] border border-[#2a4038] p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#3ecf9a]" />
            TRANSFER MARKET & SCOUTING WIRE (BC4 / BC5)
          </h2>
          <p className="text-xs text-[#8fa39a] mt-1">
            Scout targets to reveal true Potential, Personality & Contract Stance into Knowledge. Dual-validated transfers check Window, Budget & Consent.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-[#0b1412] p-1 rounded-lg border border-[#2a4038]">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${filter === 'all' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'}`}
          >
            All ({marketPlayers.length})
          </button>
          <button
            onClick={() => setFilter('clubs')}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${filter === 'clubs' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'}`}
          >
            Rival Clubs
          </button>
          <button
            onClick={() => setFilter('free')}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${filter === 'free' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'}`}
          >
            Free Agents
          </button>
          <button
            onClick={() => setFilter('academy')}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${filter === 'academy' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'}`}
          >
            Academy
          </button>
        </div>
      </div>

      {/* Players List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {marketPlayers.map(player => {
          const club = state.clubs[player.clubId] || { name: 'Free Agent' };
          const isFreeAgent = player.clubId === FREE_AGENT_ORG_ID;
          const isAcademy = player.id.startsWith('performer:academy-');
          const isOwned = player.clubId === ORG_HOME_ID;

          // Check if scouted in beliefs
          const isScouted = state.beliefs.some(
            b => b.ownerId === ORG_HOME_ID && b.subjectId === player.id && b.claimKind === ClaimKind.MARKET_VALUE_GUESS
          );

          const fee = player.askingFee;
          const canAfford = homeClub.budget >= fee;
          const windowOk = isFreeAgent || isAcademy || state.season.transferWindowOpen;

          return (
            <div
              key={player.id}
              className={`bg-[#12201c] border p-4 rounded-lg space-y-3 relative transition hover:border-[#3ecf9a]/50 ${
                state.selectedTargetId === player.id ? 'border-[#3ecf9a] bg-[#12201c]/90' : 'border-[#2a4038]'
              }`}
            >
              {/* Card Top */}
              <div className="flex items-start justify-between">
                <div>
                  <button
                    onClick={() => onSelectPlayer(player)}
                    className="text-left font-bold text-white text-base hover:text-[#3ecf9a] transition flex items-center gap-1.5 group"
                  >
                    <span className="underline decoration-[#3ecf9a]/30 group-hover:decoration-[#3ecf9a]">{player.name}</span>
                    {isAcademy && (
                      <span className="text-[10px] bg-[#6ec1ff]/20 text-[#6ec1ff] px-1.5 py-0.5 rounded border border-[#6ec1ff]/30">
                        Academy
                      </span>
                    )}
                  </button>
                  <div className="text-xs text-[#8fa39a]">{club.name}</div>
                </div>

                <div className="text-right flex flex-col items-end gap-1">
                  <div className="text-xs font-mono font-bold text-[#3ecf9a]">
                    {isFreeAgent ? 'FREE' : isAcademy ? 'FREE CALLUP' : `${fee}k`}
                  </div>
                  <button
                    onClick={() => onSelectPlayer(player)}
                    title="View Skill Progression Chart"
                    className="text-[10px] bg-[#0b1412] hover:bg-[#3ecf9a]/20 text-[#3ecf9a] border border-[#2a4038] hover:border-[#3ecf9a] px-2 py-0.5 rounded flex items-center gap-1 transition"
                  >
                    <ChartIcon className="w-3 h-3" /> Chart
                  </button>
                </div>
              </div>

              {/* Attributes / Knowledge Box */}
              <div className="bg-[#0b1412] p-2.5 rounded border border-[#2a4038] text-xs space-y-1.5">
                <div className="flex items-center justify-between text-[#8fa39a]">
                  <span>Current Ability (Skill):</span>
                  <strong className="text-white font-mono">{player.skill}</strong>
                </div>

                <div className="flex items-center justify-between text-[#8fa39a]">
                  <span>Potential:</span>
                  {isScouted || isAcademy ? (
                    <strong className="text-[#6ec1ff] font-mono flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#d4a017]" />
                      {player.potential}
                    </strong>
                  ) : (
                    <span className="text-[#8fa39a] italic flex items-center gap-1">
                      <Lock className="w-3 h-3 text-amber-500" />
                      Scout required
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-[#8fa39a]">
                  <span>Drive / Stance:</span>
                  {isScouted || isAcademy ? (
                    <span className="text-[#3ecf9a] font-medium">
                      {player.drive} ({player.personality})
                    </span>
                  ) : (
                    <span className="text-[#8fa39a] italic">Hidden</span>
                  )}
                </div>
              </div>

              {/* Status Pills */}
              <div className="flex items-center gap-2 text-[10px]">
                {isScouted ? (
                  <span className="text-[#3ecf9a] bg-[#3ecf9a]/10 border border-[#3ecf9a]/30 px-2 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Scouted (Knowledge)
                  </span>
                ) : !isAcademy ? (
                  <span className="text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Unscouted
                  </span>
                ) : null}

                {player.wantsOut && (
                  <span className="text-red-400 bg-red-950/60 border border-red-800/40 px-2 py-0.5 rounded">
                    Wants Out
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#2a4038]">
                {!isAcademy && (
                  <button
                    onClick={() => onScout(player.id)}
                    className="bg-[#1a2e28] hover:bg-[#233f37] border border-[#2a4038] text-white text-xs py-1.5 px-3 rounded flex items-center justify-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#6ec1ff]" />
                    Scout
                  </button>
                )}

                {!isOwned ? (
                  <button
                    onClick={() => onTransfer(player.id)}
                    disabled={(!isScouted && !isAcademy) || !canAfford || !windowOk}
                    className={`text-xs py-1.5 px-3 rounded flex items-center justify-center gap-1.5 font-semibold transition ${
                      (!isScouted && !isAcademy) || !canAfford || !windowOk
                        ? 'bg-[#2a4038] text-[#8fa39a] cursor-not-allowed opacity-50'
                        : 'bg-[#3ecf9a] text-[#0b1412] hover:bg-[#34b384] cursor-pointer'
                    } ${isAcademy ? 'col-span-2' : ''}`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {isFreeAgent ? 'Sign Free' : isAcademy ? 'Promote Youth' : `Buy (${fee}k)`}
                  </button>
                ) : (
                  <button
                    disabled
                    className="col-span-2 bg-[#2a4038] text-[#3ecf9a] text-xs py-1.5 px-3 rounded text-center opacity-80"
                  >
                    On Squad
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
