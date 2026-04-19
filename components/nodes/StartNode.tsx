import { Handle, Position } from "reactflow";
import { Play } from "lucide-react";
import { cn } from "@/utils/cn";
import { StartNodeData } from "@/types";

export default function StartNode({ data, selected }: { data: StartNodeData; selected: boolean }) {
  return (
    <div className={cn(
      "bg-white border-2 rounded-2xl shadow-lg min-w-[200px] transition-all overflow-hidden",
      selected ? "border-emerald-500 shadow-xl shadow-emerald-100" : "border-slate-200"
    )}>
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-3 flex items-center gap-2 font-bold text-sm">
        <Play size={18} className="fill-white" /> Start
      </div>
      <div className="p-4 bg-white text-slate-800 flex flex-col gap-2">
        <div className="font-semibold text-center">{data.label || "Start Workflow"}</div>
        {data.metadata && Object.keys(data.metadata).length > 0 && (
          <div className="mt-2 text-xs border-t pt-2 border-slate-100">
            {Object.entries(data.metadata).map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-slate-500">{k}:</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3.5 h-3.5 bg-emerald-500 outline-none border-2 border-white" />
    </div>
  );
}