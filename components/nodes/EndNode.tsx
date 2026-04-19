import { Handle, Position } from "reactflow";
import { Flag } from "lucide-react";
import { cn } from "@/utils/cn";
import { EndNodeData } from "@/types";

export default function EndNode({ data, selected }: { data: EndNodeData; selected: boolean }) {
  return (
    <div className={cn(
      "bg-white border-2 rounded-2xl shadow-lg min-w-[180px] transition-all overflow-hidden",
      selected ? "border-rose-500 shadow-xl shadow-rose-100" : "border-slate-200"
    )}>
      <Handle type="target" position={Position.Top} className="w-3.5 h-3.5 bg-rose-500 outline-none border-2 border-white" />
      
      <div className="bg-gradient-to-r from-rose-500 to-red-500 text-white p-3 flex items-center gap-2 font-bold text-sm">
        <Flag size={18} className="fill-rose-200" /> End
      </div>
      <div className="p-4 bg-white text-slate-800 flex flex-col gap-2">
        <div className="font-semibold text-center text-slate-900">{data.label || "End Workflow"}</div>
        {data.endMessage && (
          <p className="text-xs text-slate-500 text-center italic">"{data.endMessage}"</p>
        )}
        {data.isSummary && (
          <div className="mt-1 text-[10px] uppercase font-bold text-rose-600 tracking-wider text-center bg-rose-50 rounded p-1">
            Generates Summary
          </div>
        )}
      </div>
    </div>
  );
}
