import React, { useState } from "react";
import { Node, Edge } from "reactflow";
import { PlayCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import { useMockApi } from "@/hooks/useMockApi";

interface SandboxPanelProps {
  nodes: Node[];
  edges: Edge[];
}

export default function SandboxPanel({ nodes, edges }: SandboxPanelProps) {
  const { simulateWorkflow } = useMockApi();
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSimulate = async () => {
    setIsSimulating(true);
    setError(null);
    setLogs([]);

    const result = await simulateWorkflow(nodes, edges);

    if (!result.success) {
      setError(result.error || "Simulation failed.");
    }
    setLogs(result.logs || []);
    setIsSimulating(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 border-l border-slate-800 text-slate-300 text-sm">
      <div className="p-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center shrink-0 shadow-sm z-10">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <PlayCircle size={18} className="text-blue-400" /> Sandbox
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Test your workflow execution</p>
        </div>
        <button
          onClick={handleSimulate}
          disabled={isSimulating || nodes.length === 0}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors flex items-center gap-2 shadow-sm"
        >
          {isSimulating ? "Simulating..." : "Run Simulation"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs flex flex-col gap-2">
        {logs.length === 0 && !error && !isSimulating && (
          <div className="text-center text-slate-600 italic mt-10">
            Click 'Run Simulation' to test your workflow logic.
          </div>
        )}

        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 p-2 rounded bg-slate-800/50 border border-slate-800 break-words hover:bg-slate-800 transition-colors">
            <span className="text-slate-500 shrink-0">[{String(i + 1).padStart(2, "0")}]</span>
            <span className={log.includes("ERROR") || log.includes("Warning") ? "text-amber-400" : log.includes("successfully") ? "text-emerald-400" : "text-slate-300"}>
              {log}
            </span>
          </div>
        ))}

        {error && (
           <div className="mt-2 flex items-start gap-2 p-3 bg-rose-950/40 border border-rose-900/50 rounded text-rose-400 shadow-sm">
             <AlertCircle size={16} className="shrink-0 mt-0.5" />
             <div>
               <div className="font-bold mb-1">Simulation Error</div>
               <div>{error}</div>
             </div>
           </div>
        )}
        
        {logs.length > 0 && !error && !isSimulating && (
           <div className="mt-2 flex items-center gap-2 p-3 bg-emerald-950/40 border border-emerald-900/50 rounded text-emerald-400 shadow-sm">
             <CheckCircle2 size={16} className="shrink-0" />
             <span className="font-bold">Simulation completed successfully</span>
           </div>
        )}
      </div>
    </div>
  );
}
