import React from 'react';
import { GameState } from '../types/esports';
import { ORG_HOME_ID } from '../data/initialWorld';
import { Play, FastForward, RotateCcw, ScrollText, DollarSign, Award, Trophy, Lock, Unlock } from 'lucide-react';

interface HeaderProps {
  state: GameState;
  onPlayMatch: () => void;
  onNextSeason: () => void;
  onResetGame: () => void;
  onOpenLogs: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  onPlayMatch,
  onNextSeason,
  onResetGame,
  onOpenLogs,
}) => {
  const homeClub = state.clubs[ORG_HOME_ID];
  const { season, matchday, length, transferWindowOpen } = state.season;
  const isSeasonComplete = matchday >= length;

  return (
    <header className="border-b border-[#2a4038] bg-[#0e1a16]/90 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Brand & Subtitle */}
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-bebas text-3xl md:text-4xl tracking-wider text-[#d4a017] leading-none">
                ESPORTS MANAGER
              </h1>
              <span className="text-xs px-2 py-0.5 rounded bg-[#3ecf9a]/20 text-[#3ecf9a] font-semibold border border-[#3ecf9a]/30">
                PROTOTYPE V1
              </span>
            </div>
            <p className="text-xs text-[#8fa39a] mt-0.5">
              Tactical League Desk · {homeClub.name} vs Rivals
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <div className="bg-[#12201c] border border-[#2a4038] px-3 py-1.5 rounded flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#d4a017]" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8fa39a]">Season</div>
                <div className="text-xs font-bold text-white">S{season} · M{matchday}/{length}</div>
              </div>
            </div>

            <div className="bg-[#12201c] border border-[#2a4038] px-3 py-1.5 rounded flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#3ecf9a]" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8fa39a]">Club Budget</div>
                <div className="text-xs font-bold text-[#3ecf9a]">{homeClub.budget}k</div>
              </div>
            </div>

            <div className="bg-[#12201c] border border-[#2a4038] px-3 py-1.5 rounded flex items-center gap-2">
              <Award className="w-4 h-4 text-[#6ec1ff]" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8fa39a]">Prestige / Pts</div>
                <div className="text-xs font-bold text-white">{homeClub.prestige} / <span className="text-[#3ecf9a]">{homeClub.tablePoints}pts</span></div>
              </div>
            </div>

            <div className={`border px-2.5 py-1.5 rounded flex items-center gap-1.5 ${
              transferWindowOpen 
                ? 'bg-[#3ecf9a]/10 border-[#3ecf9a]/40 text-[#3ecf9a]' 
                : 'bg-[#d4a017]/10 border-[#d4a017]/40 text-[#d4a017]'
            }`}>
              {transferWindowOpen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <div className="text-[10px] uppercase tracking-wider font-semibold">
                Window {transferWindowOpen ? 'OPEN' : 'CLOSED'}
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex items-center gap-2">
            {!isSeasonComplete ? (
              <button
                onClick={onPlayMatch}
                className="bg-[#3ecf9a] hover:bg-[#34b384] text-[#0b1412] font-semibold text-sm px-4 py-2 rounded flex items-center gap-2 transition shadow-lg shadow-[#3ecf9a]/10 active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                Play Match Day
              </button>
            ) : (
              <button
                onClick={onNextSeason}
                className="bg-[#d4a017] hover:bg-[#b88a12] text-[#0b1412] font-semibold text-sm px-4 py-2 rounded flex items-center gap-2 transition shadow-lg shadow-[#d4a017]/10 animate-pulse"
              >
                <FastForward className="w-4 h-4" />
                Next Season
              </button>
            )}

            <button
              onClick={onOpenLogs}
              title="View Engine Logs"
              className="bg-[#12201c] hover:bg-[#1a2e28] border border-[#2a4038] text-[#8fa39a] hover:text-white p-2 rounded transition"
            >
              <ScrollText className="w-4 h-4" />
            </button>

            <button
              onClick={onResetGame}
              title="Reset Game"
              className="bg-[#12201c] hover:bg-red-950/40 border border-[#2a4038] text-[#8fa39a] hover:text-red-400 p-2 rounded transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
