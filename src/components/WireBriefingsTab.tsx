import React from 'react';
import { GameState } from '../types/esports';
import { ORG_HOME_ID } from '../data/initialWorld';
import { Newspaper, FileText, Sparkles, CheckCircle2 } from 'lucide-react';

interface WireBriefingsTabProps {
  state: GameState;
}

export const WireBriefingsTab: React.FC<WireBriefingsTabProps> = ({ state }) => {
  const wireItems = state.wireItems;
  const beliefs = state.beliefs.filter(b => b.ownerId === ORG_HOME_ID);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* Official Wire Feed */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between border-b border-[#2a4038] pb-3">
          <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#3ecf9a]" />
            OFFICIAL LEAGUE WIRE (BC8 PRESENTATION FEED)
          </h2>
          <span className="text-xs text-[#8fa39a]">{wireItems.length} Stories</span>
        </div>

        <div className="space-y-3">
          {wireItems.map(item => (
            <article
              key={item.id}
              className="bg-[#12201c] border border-[#2a4038] border-l-4 border-l-[#3ecf9a] p-4 rounded-r-lg space-y-2 hover:border-[#3ecf9a]/60 transition"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase text-[#d4a017]">
                <span>{item.category}</span>
                <span className="text-[#8fa39a]">Day {item.day} · Commit {item.commitId}</span>
              </div>

              <h3 className="font-semibold text-white text-sm leading-snug">
                {item.headline}
              </h3>

              <div className="flex items-center justify-between text-[11px] text-[#8fa39a] pt-1 border-t border-[#2a4038]/40">
                <span className="font-mono text-[10px]">Cause: {item.causeRef}</span>
                <span className="text-[#3ecf9a]">Presentation (is_truth = false)</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Scout Briefings Knowledge Base */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#2a4038] pb-3">
          <h2 className="font-bebas text-xl text-[#d4a017] tracking-wide flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#6ec1ff]" />
            SCOUT BRIEFINGS (BC4 KNOWLEDGE STORE)
          </h2>
          <span className="text-xs text-[#8fa39a]">{beliefs.length} Notes</span>
        </div>

        <div className="space-y-3">
          {beliefs.length > 0 ? (
            beliefs.map(belief => {
              const subject = state.players[belief.subjectId];
              return (
                <div
                  key={belief.beliefId}
                  className="bg-[#12201c] border border-[#2a4038] p-3.5 rounded-lg space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#d4a017]" />
                      {subject ? subject.name : belief.subjectId}
                    </span>
                    <span className="text-[10px] bg-[#3ecf9a]/20 text-[#3ecf9a] px-1.5 py-0.5 rounded font-mono">
                      {belief.confidence}
                    </span>
                  </div>

                  <p className="text-xs text-[#e8efe9] bg-[#0b1412] p-2 rounded border border-[#2a4038]">
                    {belief.payloadSummary}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-[#8fa39a]">
                    <span>{belief.claimKind}</span>
                    <span>Day {belief.freshnessClock}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-[#12201c] border border-[#2a4038] p-6 rounded-lg text-center text-xs text-[#8fa39a] space-y-2">
              <CheckCircle2 className="w-6 h-6 text-[#8fa39a] mx-auto opacity-50" />
              <p>No scout reports yet.</p>
              <p className="text-[11px]">Go to the Transfer Market tab and select "Scout" on any market target to build your knowledge base.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
