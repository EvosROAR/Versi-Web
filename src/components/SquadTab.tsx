import React, { useState } from 'react';
import { GameState, Player } from '../types/esports';
import { ORG_HOME_ID } from '../data/initialWorld';
import { Check, Shield, User, AlertTriangle, Zap, TrendingUp, DollarSign, Heart, LineChart as ChartIcon } from 'lucide-react';

interface SquadTabProps {
  state: GameState;
  onSaveLineup: (starterIds: string[]) => void;
  onSelectPlayer: (player: Player) => void;
}

export const SquadTab: React.FC<SquadTabProps> = ({ state, onSaveLineup, onSelectPlayer }) => {
  const homeClub = state.clubs[ORG_HOME_ID];
  const squadPlayers = homeClub.roster.map(id => state.players[id]).filter(Boolean);

  const [selectedStarters, setSelectedStarters] = useState<string[]>(
    homeClub.lineup.length === 5 ? homeClub.lineup : squadPlayers.slice(0, 5).map(p => p.id)
  );

  const toggleStarter = (id: string) => {
    if (selectedStarters.includes(id)) {
      setSelectedStarters(selectedStarters.filter(sId => sId !== id));
    } else {
      if (selectedStarters.length >= 5) {
        return; // Max 5 starters
      }
      setSelectedStarters([...selectedStarters, id]);
    }
  };

  const isChanged = JSON.stringify(selectedStarters.sort()) !== JSON.stringify([...homeClub.lineup].sort());

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-[#12201c] border border-[#2a4038] p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#3ecf9a]" />
            <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide">
              NOVA APEX · ROSTER & LINEUP INTENT (BC7)
            </h2>
          </div>
          <p className="text-xs text-[#8fa39a] mt-1">
            Select exactly 5 players to form your starting five for upcoming matchdays. Click any player name or "View Chart" to inspect career progression stats.
          </p>
        </div>

        <button
          onClick={() => onSaveLineup(selectedStarters)}
          disabled={selectedStarters.length !== 5 || !isChanged}
          className={`px-4 py-2 rounded text-xs font-semibold flex items-center gap-2 transition ${
            selectedStarters.length === 5 && isChanged
              ? 'bg-[#3ecf9a] text-[#0b1412] hover:bg-[#34b384] cursor-pointer'
              : 'bg-[#2a4038] text-[#8fa39a] cursor-not-allowed opacity-60'
          }`}
        >
          <Check className="w-4 h-4" />
          Save Starting Five ({selectedStarters.length}/5)
        </button>
      </div>

      {/* Squad Table */}
      <div className="bg-[#12201c] border border-[#2a4038] rounded-lg overflow-hidden">
        <div className="p-4 border-b border-[#2a4038] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-[#3ecf9a]" />
            First Team Squad ({squadPlayers.length} Players)
          </h3>
          <span className="text-xs text-[#8fa39a]">
            Total Squad Wage: <strong className="text-white">{squadPlayers.reduce((a, b) => a + b.wage, 0)}k/yr</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#e8efe9]">
            <thead className="bg-[#0b1412] text-[#8fa39a] uppercase text-[10px] tracking-wider border-b border-[#2a4038]">
              <tr>
                <th className="py-3 px-4">Starting 5</th>
                <th className="py-3 px-4">Player Name</th>
                <th className="py-3 px-4">Role / Status</th>
                <th className="py-3 px-4">Skill (Current)</th>
                <th className="py-3 px-4">Potential</th>
                <th className="py-3 px-4">Drive / Personality</th>
                <th className="py-3 px-4">Morale</th>
                <th className="py-3 px-4">Wage</th>
                <th className="py-3 px-4 text-right">Analytics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a4038]/50">
              {squadPlayers.map((player) => {
                const isStarter = selectedStarters.includes(player.id);
                return (
                  <tr 
                    key={player.id} 
                    className={`hover:bg-[#1a2e28] transition ${isStarter ? 'bg-[#3ecf9a]/5' : ''}`}
                  >
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={isStarter}
                        onChange={() => toggleStarter(player.id)}
                        className="w-4 h-4 rounded border-[#2a4038] text-[#3ecf9a] focus:ring-0 cursor-pointer accent-[#3ecf9a]"
                      />
                    </td>

                    <td className="py-3 px-4 font-semibold text-white">
                      <button
                        onClick={() => onSelectPlayer(player)}
                        className="text-left hover:text-[#3ecf9a] transition group"
                      >
                        <div className="flex items-center gap-2">
                          <span className="underline decoration-[#3ecf9a]/40 group-hover:decoration-[#3ecf9a]">{player.name}</span>
                          {player.wantsOut && (
                            <span className="inline-flex items-center gap-1 text-[10px] bg-red-950 text-red-400 border border-red-800/50 px-1.5 py-0.5 rounded">
                              <AlertTriangle className="w-3 h-3" />
                              Wants Out
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#8fa39a] font-normal">{player.id}</div>
                      </button>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        isStarter 
                          ? 'bg-[#3ecf9a]/20 text-[#3ecf9a] border border-[#3ecf9a]/30'
                          : 'bg-[#2a4038] text-[#8fa39a]'
                      }`}>
                        {isStarter ? 'Starter' : 'Bench'}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-base text-white">
                      <div className="flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-[#d4a017]" />
                        {player.skill}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-[#6ec1ff]">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {player.potential}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-white font-medium">{player.drive}</div>
                      <div className="text-[10px] text-[#8fa39a]">{player.personality}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Heart className={`w-3.5 h-3.5 ${player.morale >= 70 ? 'text-[#3ecf9a]' : player.morale >= 40 ? 'text-[#d4a017]' : 'text-red-400'}`} />
                        <span className="font-mono">{player.morale}%</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-[#3ecf9a]">
                      {player.wage}k/yr
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSelectPlayer(player)}
                        className="px-2.5 py-1 rounded bg-[#0b1412] hover:bg-[#3ecf9a]/20 border border-[#2a4038] hover:border-[#3ecf9a] text-[#3ecf9a] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <ChartIcon className="w-3.5 h-3.5" />
                        Progression Chart
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
