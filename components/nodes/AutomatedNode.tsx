import { Handle, Position } from "reactflow";
import { Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { AutomatedStepNodeData } from "@/types";

export default function AutomatedNode({ data, selected }: { data: AutomatedStepNodeData; selected: boolean }) {
  return (
    <div className={cn(
      "bg-white border-2 rounded-2xl shadow-lg min-w-[220px] transition-all overflow-hidden",
      selected ? "border-purple-500 shadow-xl shadow-purple-100" : "border-slate-200"
    )}>
      <Handle type="target" position={Position.Top} className="w-3.5 h-3.5 bg-purple-500 outline-none border-2 border-white" />
      
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 flex items-center gap-2 font-bold text-sm">
        <Zap size={18} className="fill-purple-200" /> Automated Step
      </div>
      <div className="p-4 bg-white text-slate-800 flex flex-col gap-2">
        <div className="font-semibold text-slate-900">{data.label || "System Action"}</div>
        
        {data.actionId && (
          <div className="mt-1 text-xs border border-purple-200 bg-purple-50 rounded-md p-1.5 text-purple-800 font-medium text-center">
            {data.actionId.replace("_", " ").toUpperCase()}
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3.5 h-3.5 bg-purple-500 outline-none border-2 border-white" />
    </div>
  );
}
