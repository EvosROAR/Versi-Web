import React, { useState, useEffect } from 'react';
import { GameState, Player } from './types/esports';
import { createInitialGameState, ORG_HOME_ID } from './data/initialWorld';
import { actionMatch, actionNextSeason } from './engine/seasonEngine';
import { actionScout, actionTransfer } from './engine/transferEngine';
import { Header } from './components/Header';
import { SquadTab } from './components/SquadTab';
import { TransfersTab } from './components/TransfersTab';
import { TableFixturesTab } from './components/TableFixturesTab';
import { WireBriefingsTab } from './components/WireBriefingsTab';
import { ActionLogModal } from './components/ActionLogModal';
import { PlayerDetailModal } from './components/PlayerDetailModal';
import { Shield, ShoppingBag, Trophy, Newspaper, AlertCircle } from 'lucide-react';

const SAVE_KEY = "esports_manager_state_v1";

export function App() {
  const [state, setState] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load saved game:", e);
    }
    return createInitialGameState();
  });

  const [activeTab, setActiveTab] = useState<'squad' | 'transfers' | 'table' | 'wire'>('squad');
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [selectedPlayerDetail, setSelectedPlayerDetail] = useState<Player | null>(null);

  // Auto-save game state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save game:", e);
    }
  }, [state]);

  // Handlers
  const handlePlayMatch = () => {
    setState(prev => {
      const draft = JSON.parse(JSON.stringify(prev)) as GameState;
      const res = actionMatch(draft);
      draft.flashMessage = res.message;
      if (res.steps.length > 0) {
        draft.logs.unshift(...res.steps);
      }
      return draft;
    });
  };

  const handleNextSeason = () => {
    setState(prev => {
      const draft = JSON.parse(JSON.stringify(prev)) as GameState;
      const res = actionNextSeason(draft);
      draft.flashMessage = res.message;
      if (res.steps.length > 0) {
        draft.logs.unshift(...res.steps);
      }
      return draft;
    });
  };

  const handleScout = (targetId: string) => {
    setState(prev => {
      const draft = JSON.parse(JSON.stringify(prev)) as GameState;
      const res = actionScout(draft, targetId);
      draft.flashMessage = res.message;
      if (res.steps.length > 0) {
        draft.logs.unshift(...res.steps);
      }
      return draft;
    });
  };

  const handleTransfer = (targetId: string) => {
    setState(prev => {
      const draft = JSON.parse(JSON.stringify(prev)) as GameState;
      const res = actionTransfer(draft, targetId);
      draft.flashMessage = res.message;
      if (res.steps.length > 0) {
        draft.logs.unshift(...res.steps);
      }
      return draft;
    });
  };

  const handleSaveLineup = (starterIds: string[]) => {
    setState(prev => {
      const draft = JSON.parse(JSON.stringify(prev)) as GameState;
      draft.clubs[ORG_HOME_ID].lineup = starterIds;
      // Update isStarter property on players
      Object.values(draft.players).forEach(p => {
        if (p.clubId === ORG_HOME_ID) {
          p.isStarter = starterIds.includes(p.id);
        }
      });
      const names = starterIds.map(id => draft.players[id]?.name || id).join(', ');
      draft.flashMessage = `Starting five saved: ${names}.`;
      draft.logs.unshift(`Lineup Intent updated for ${draft.clubs[ORG_HOME_ID].name}`);
      return draft;
    });
  };

  const handleResetGame = () => {
    if (window.confirm("Are you sure you want to reset the game and start a new season?")) {
      const fresh = createInitialGameState();
      localStorage.removeItem(SAVE_KEY);
      setState(fresh);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1412] text-[#e8efe9] flex flex-col selection:bg-[#3ecf9a] selection:text-[#0b1412]">
      
      {/* Top Header & Metrics Bar */}
      <Header
        state={state}
        onPlayMatch={handlePlayMatch}
        onNextSeason={handleNextSeason}
        onResetGame={handleResetGame}
        onOpenLogs={() => setIsLogOpen(true)}
      />

      {/* Flash Banner Alert */}
      {state.flashMessage && (
        <div className="bg-[#12201c] border-b border-[#2a4038] py-2.5 px-4 text-xs font-medium text-center text-[#3ecf9a] flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#d4a017] shrink-0" />
          <span>{state.flashMessage}</span>
        </div>
      )}

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#2a4038] overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('squad')}
            className={`pb-3 px-4 font-bebas text-lg tracking-wider border-b-2 flex items-center gap-2 transition ${
              activeTab === 'squad'
                ? 'border-[#3ecf9a] text-[#3ecf9a]'
                : 'border-transparent text-[#8fa39a] hover:text-white'
            }`}
          >
            <Shield className="w-4 h-4" />
            SQUAD & LINEUP
          </button>

          <button
            onClick={() => setActiveTab('transfers')}
            className={`pb-3 px-4 font-bebas text-lg tracking-wider border-b-2 flex items-center gap-2 transition ${
              activeTab === 'transfers'
                ? 'border-[#3ecf9a] text-[#3ecf9a]'
                : 'border-transparent text-[#8fa39a] hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            TRANSFER MARKET
          </button>

          <button
            onClick={() => setActiveTab('table')}
            className={`pb-3 px-4 font-bebas text-lg tracking-wider border-b-2 flex items-center gap-2 transition ${
              activeTab === 'table'
                ? 'border-[#3ecf9a] text-[#3ecf9a]'
                : 'border-transparent text-[#8fa39a] hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            LEAGUE TABLE & FIXTURES
          </button>

          <button
            onClick={() => setActiveTab('wire')}
            className={`pb-3 px-4 font-bebas text-lg tracking-wider border-b-2 flex items-center gap-2 transition ${
              activeTab === 'wire'
                ? 'border-[#3ecf9a] text-[#3ecf9a]'
                : 'border-transparent text-[#8fa39a] hover:text-white'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            OFFICIAL WIRE & BRIEFINGS
          </button>
        </div>

        {/* Active Tab Content */}
        <div className="pt-2">
          {activeTab === 'squad' && (
            <SquadTab
              state={state}
              onSaveLineup={handleSaveLineup}
              onSelectPlayer={(player) => setSelectedPlayerDetail(player)}
            />
          )}

          {activeTab === 'transfers' && (
            <TransfersTab
              state={state}
              onScout={handleScout}
              onTransfer={handleTransfer}
              onSelectPlayer={(player) => setSelectedPlayerDetail(player)}
            />
          )}

          {activeTab === 'table' && (
            <TableFixturesTab state={state} />
          )}

          {activeTab === 'wire' && (
            <WireBriefingsTab state={state} />
          )}
        </div>

      </main>

      {/* Player Detail & Skill Progression Chart Modal */}
      <PlayerDetailModal
        player={
          selectedPlayerDetail
            ? state.players[selectedPlayerDetail.id] || selectedPlayerDetail
            : null
        }
        state={state}
        isOpen={!!selectedPlayerDetail}
        onClose={() => setSelectedPlayerDetail(null)}
        onScout={handleScout}
        onTransfer={handleTransfer}
      />

      {/* Engine Action Trace Logs Modal */}
      <ActionLogModal
        logs={state.logs}
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-[#2a4038] bg-[#0e1a16] py-4 px-4 text-center text-xs text-[#8fa39a]">
        Esports Manager Prototype · BC2 World Commits · BC4 Scouting Knowledge · BC5 Dual Validation Deals · BC6 Skill Engine
      </footer>

    </div>
  );
}

export default App;
