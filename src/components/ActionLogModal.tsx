import React from 'react';
import { X, ScrollText } from 'lucide-react';

interface ActionLogModalProps {
  logs: string[];
  isOpen: boolean;
  onClose: () => void;
}

export const ActionLogModal: React.FC<ActionLogModalProps> = ({ logs, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0e1a16] border border-[#2a4038] w-full max-w-2xl rounded-xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-[#2a4038] flex items-center justify-between bg-[#12201c]">
          <div className="flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-[#3ecf9a]" />
            <h3 className="font-bebas text-xl text-[#d4a017] tracking-wide">
              ENGINE STEP TRACE & ACTION LOGS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#8fa39a] hover:text-white p-1 rounded transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Log Lines */}
        <div className="p-4 overflow-y-auto space-y-2 font-mono text-xs text-[#e8efe9] bg-[#0b1412] flex-1">
          {logs.length > 0 ? (
            logs.map((log, index) => (
              <div key={index} className="p-2 rounded bg-[#12201c] border border-[#2a4038]/50 flex items-start gap-2">
                <span className="text-[#3ecf9a] select-none">›</span>
                <span className="leading-relaxed">{log}</span>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-[#8fa39a]">No logs recorded yet.</div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 border-t border-[#2a4038] bg-[#12201c] text-right">
          <button
            onClick={onClose}
            className="bg-[#2a4038] hover:bg-[#38544a] text-white text-xs px-4 py-2 rounded transition font-semibold"
          >
            Close Logs
          </button>
        </div>

      </div>
    </div>
  );
};
