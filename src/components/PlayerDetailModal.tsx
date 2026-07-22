import React, { useState } from 'react';
import { GameState, Player, ClaimKind } from '../types/esports';
import { ORG_HOME_ID } from '../data/initialWorld';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  X,
  Zap,
  TrendingUp,
  Heart,
  DollarSign,
  Shield,
  Sparkles,
  AlertTriangle,
  Award,
  Eye,
  ShoppingBag,
  CheckCircle2,
  Lock,
} from 'lucide-react';

interface PlayerDetailModalProps {
  player: Player | null;
  state: GameState;
  isOpen: boolean;
  onClose: () => void;
  onScout?: (playerId: string) => void;
  onTransfer?: (playerId: string) => void;
}

export const PlayerDetailModal: React.FC<PlayerDetailModalProps> = ({
  player,
  state,
  isOpen,
  onClose,
  onScout,
  onTransfer,
}) => {
  const [chartMetric, setChartMetric] = useState<'all' | 'skill' | 'morale'>('all');

  if (!isOpen || !player) return null;

  const club = state.clubs[player.clubId] || { name: 'Free Agency' };
  const isHomePlayer = player.clubId === ORG_HOME_ID;
  const isAcademy = player.id.startsWith('performer:academy-');

  // Check if scouted in beliefs
  const isScouted = state.beliefs.some(
    b => b.ownerId === ORG_HOME_ID && b.subjectId === player.id && b.claimKind === ClaimKind.MARKET_VALUE_GUESS
  );

  const beliefs = state.beliefs.filter(
    b => b.ownerId === ORG_HOME_ID && b.subjectId === player.id
  );

  // Prepare chart data
  const history = player.skillHistory && player.skillHistory.length > 0
    ? player.skillHistory
    : [
        { label: "S0 M1", season: 0, matchday: 1, skill: Math.max(40, player.skill - 6), potential: player.potential, morale: 60 },
        { label: "S0 M3", season: 0, matchday: 3, skill: Math.max(42, player.skill - 4), potential: player.potential, morale: 65 },
        { label: "S0 M5", season: 0, matchday: 5, skill: Math.max(44, player.skill - 2), potential: player.potential, morale: 70 },
        { label: `S${state.season.season} M${state.season.matchday}`, season: state.season.season, matchday: state.season.matchday, skill: player.skill, potential: player.potential, morale: player.morale },
      ];

  const firstPoint = history[0];
  const lastPoint = history[history.length - 1];
  const skillGrowth = lastPoint.skill - firstPoint.skill;

  // Min and max for chart Y-axis scale
  const minVal = Math.max(30, Math.min(...history.map(h => Math.min(h.skill, h.morale))) - 5);
  const maxVal = Math.min(100, Math.max(...history.map(h => Math.max(h.potential, h.skill))) + 5);

  const canAfford = state.clubs[ORG_HOME_ID].budget >= player.askingFee;
  const windowOk = player.clubId === "org:free-agent" || isAcademy || state.season.transferWindowOpen;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#0e1a16] border border-[#2a4038] w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-[#2a4038] flex items-start justify-between bg-[#12201c] gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                {player.name}
              </h2>

              <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                isHomePlayer
                  ? 'bg-[#3ecf9a]/20 text-[#3ecf9a] border border-[#3ecf9a]/30'
                  : 'bg-[#6ec1ff]/20 text-[#6ec1ff] border border-[#6ec1ff]/30'
              }`}>
                {club.name}
              </span>

              {player.isStarter && (
                <span className="bg-[#d4a017]/20 text-[#d4a017] border border-[#d4a017]/30 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  Starting 5
                </span>
              )}

              {player.wantsOut && (
                <span className="bg-red-950 text-red-400 border border-red-800/50 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Wants Out
                </span>
              )}
            </div>

            <p className="text-xs text-[#8fa39a]">
              ID: {player.id} · Personality: <strong className="text-white">{player.personality}</strong> ({player.drive})
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-[#8fa39a] hover:text-white p-1.5 rounded-lg bg-[#0b1412] border border-[#2a4038] hover:border-[#3ecf9a] transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 bg-[#0b1412] flex-1">

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Skill */}
            <div className="bg-[#12201c] p-3.5 rounded-xl border border-[#2a4038] space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#8fa39a] flex items-center justify-between">
                <span>Skill Rating</span>
                <Zap className="w-3.5 h-3.5 text-[#d4a017]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-white">{player.skill}</span>
                <span className={`text-xs font-semibold font-mono ${skillGrowth >= 0 ? 'text-[#3ecf9a]' : 'text-red-400'}`}>
                  {skillGrowth >= 0 ? `+${skillGrowth}` : skillGrowth} career
                </span>
              </div>
            </div>

            {/* Potential */}
            <div className="bg-[#12201c] p-3.5 rounded-xl border border-[#2a4038] space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#8fa39a] flex items-center justify-between">
                <span>Potential</span>
                <TrendingUp className="w-3.5 h-3.5 text-[#6ec1ff]" />
              </div>
              <div className="flex items-baseline gap-2">
                {isScouted || isHomePlayer || isAcademy ? (
                  <>
                    <span className="font-mono text-2xl font-bold text-[#6ec1ff]">{player.potential}</span>
                    <span className="text-[10px] text-[#8fa39a]">Max</span>
                  </>
                ) : (
                  <span className="text-xs text-amber-500 italic flex items-center gap-1 mt-1">
                    <Lock className="w-3.5 h-3.5" /> Scout to reveal
                  </span>
                )}
              </div>
            </div>

            {/* Morale */}
            <div className="bg-[#12201c] p-3.5 rounded-xl border border-[#2a4038] space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#8fa39a] flex items-center justify-between">
                <span>Morale</span>
                <Heart className={`w-3.5 h-3.5 ${player.morale >= 70 ? 'text-[#3ecf9a]' : player.morale >= 40 ? 'text-[#d4a017]' : 'text-red-400'}`} />
              </div>
              <div className="font-mono text-2xl font-bold text-white">
                {player.morale}%
              </div>
            </div>

            {/* Valuation / Fee */}
            <div className="bg-[#12201c] p-3.5 rounded-xl border border-[#2a4038] space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#8fa39a] flex items-center justify-between">
                <span>Asking Fee / Wage</span>
                <DollarSign className="w-3.5 h-3.5 text-[#3ecf9a]" />
              </div>
              <div className="font-mono text-base font-bold text-[#3ecf9a]">
                {player.askingFee > 0 ? `${player.askingFee}k` : 'FREE'}
                <span className="text-xs text-[#8fa39a] font-normal ml-1">({player.wage}k/yr)</span>
              </div>
            </div>
          </div>

          {/* Skill Progression Chart Section */}
          <div className="bg-[#12201c] border border-[#2a4038] p-4 sm:p-5 rounded-xl space-y-4">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-bebas text-xl text-[#d4a017] tracking-wider flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#3ecf9a]" />
                  MULTI-SEASON SKILL PROGRESSION & CAREER STATS
                </h3>
                <p className="text-xs text-[#8fa39a]">
                  Skill growth trajectory mapped across matches and seasonal progression cycles.
                </p>
              </div>

              {/* Chart Metric Filter Toggles */}
              <div className="flex items-center gap-1 bg-[#0b1412] p-1 rounded-lg border border-[#2a4038] text-xs">
                <button
                  onClick={() => setChartMetric('all')}
                  className={`px-2.5 py-1 rounded font-semibold transition ${
                    chartMetric === 'all' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'
                  }`}
                >
                  All Metrics
                </button>
                <button
                  onClick={() => setChartMetric('skill')}
                  className={`px-2.5 py-1 rounded font-semibold transition ${
                    chartMetric === 'skill' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'
                  }`}
                >
                  Skill & Potential
                </button>
                <button
                  onClick={() => setChartMetric('morale')}
                  className={`px-2.5 py-1 rounded font-semibold transition ${
                    chartMetric === 'morale' ? 'bg-[#3ecf9a] text-[#0b1412]' : 'text-[#8fa39a] hover:text-white'
                  }`}
                >
                  Morale
                </button>
              </div>
            </div>

            {/* Recharts Component */}
            <div className="h-64 sm:h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="skillGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3ecf9a" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3ecf9a" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="moraleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4a017" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#d4a017" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#2a4038" opacity={0.5} />
                  <XAxis
                    dataKey="label"
                    stroke="#8fa39a"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[minVal, maxVal]}
                    stroke="#8fa39a"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0b1412',
                      borderColor: '#2a4038',
                      borderRadius: '8px',
                      color: '#e8efe9',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#ffffff' }}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    wrapperStyle={{ fontSize: '12px', color: '#8fa39a' }}
                  />

                  {/* Potential Ceiling Line */}
                  {(chartMetric === 'all' || chartMetric === 'skill') && (
                    <Line
                      type="monotone"
                      dataKey="potential"
                      name="Potential Ceiling"
                      stroke="#6ec1ff"
                      strokeDasharray="4 4"
                      strokeWidth={2}
                      dot={false}
                    />
                  )}

                  {/* Skill Area & Line */}
                  {(chartMetric === 'all' || chartMetric === 'skill') && (
                    <Area
                      type="monotone"
                      dataKey="skill"
                      name="Skill Rating"
                      stroke="#3ecf9a"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#skillGradient)"
                      activeDot={{ r: 6, fill: '#3ecf9a', stroke: '#0b1412', strokeWidth: 2 }}
                    />
                  )}

                  {/* Morale Line */}
                  {(chartMetric === 'all' || chartMetric === 'morale') && (
                    <Area
                      type="monotone"
                      dataKey="morale"
                      name="Morale (%)"
                      stroke="#d4a017"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#moraleGradient)"
                      activeDot={{ r: 5, fill: '#d4a017' }}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#8fa39a] pt-2 border-t border-[#2a4038]/50">
              <span>First recorded match: {firstPoint.label} ({firstPoint.skill} Skill)</span>
              <span>Latest status: {lastPoint.label} ({lastPoint.skill} Skill)</span>
            </div>
          </div>

          {/* Intelligence & Scout Briefings */}
          <div className="bg-[#12201c] border border-[#2a4038] p-4 sm:p-5 rounded-xl space-y-3">
            <h3 className="font-bebas text-lg text-[#d4a017] tracking-wide flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#6ec1ff]" />
              SCOUT BRIEFINGS & BELIEFS (KNOWLEDGE BASE)
            </h3>

            {beliefs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {beliefs.map(b => (
                  <div key={b.beliefId} className="bg-[#0b1412] p-2.5 rounded border border-[#2a4038] text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-[#8fa39a]">
                      <span className="font-semibold text-[#3ecf9a]">{b.claimKind}</span>
                      <span className="font-mono bg-[#3ecf9a]/10 text-[#3ecf9a] px-1 rounded">{b.confidence}</span>
                    </div>
                    <p className="text-white font-medium">{b.payloadSummary}</p>
                  </div>
                ))}
              </div>
            ) : isHomePlayer ? (
              <p className="text-xs text-[#8fa39a]">
                Direct squad access: Full player attributes and ratings are completely verified by your coaching staff.
              </p>
            ) : (
              <div className="bg-[#0b1412] p-3 rounded border border-[#2a4038] text-xs text-[#8fa39a] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8fa39a]" />
                <span>No custom scout reports yet. Scout this player on the Transfer Market tab to compile briefing notes.</span>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-[#2a4038] bg-[#12201c] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#8fa39a]">
            {isHomePlayer
              ? "Player is currently on your active squad roster."
              : isScouted
              ? "Scout intelligence complete."
              : "Unscouted market player."}
          </div>

          <div className="flex items-center gap-2">
            {!isHomePlayer && onScout && (
              <button
                onClick={() => {
                  onScout(player.id);
                }}
                className="bg-[#1a2e28] hover:bg-[#233f37] border border-[#2a4038] text-white text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 font-semibold transition"
              >
                <Eye className="w-3.5 h-3.5 text-[#6ec1ff]" />
                Scout Briefing
              </button>
            )}

            {!isHomePlayer && onTransfer && (
              <button
                onClick={() => {
                  onTransfer(player.id);
                }}
                disabled={(!isScouted && !isAcademy) || !canAfford || !windowOk}
                className={`text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 font-semibold transition ${
                  (!isScouted && !isAcademy) || !canAfford || !windowOk
                    ? 'bg-[#2a4038] text-[#8fa39a] cursor-not-allowed opacity-50'
                    : 'bg-[#3ecf9a] text-[#0b1412] hover:bg-[#34b384] cursor-pointer'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {player.clubId === "org:free-agent" ? 'Sign Free' : isAcademy ? 'Promote Youth' : `Buy (${player.askingFee}k)`}
              </button>
            )}

            <button
              onClick={onClose}
              className="bg-[#2a4038] hover:bg-[#38544a] text-white text-xs px-4 py-2 rounded-lg font-semibold transition"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
