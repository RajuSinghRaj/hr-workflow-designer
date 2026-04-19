import { Handle, Position } from "reactflow";
import { UserCheck } from "lucide-react";
import { cn } from "@/utils/cn";
import { ApprovalNodeData } from "@/types";

export default function ApprovalNode({ data, selected }: { data: ApprovalNodeData; selected: boolean }) {
  return (
    <div className={cn(
      "bg-white border-2 rounded-2xl shadow-lg min-w-[220px] transition-all overflow-hidden",
      selected ? "border-amber-500 shadow-xl shadow-amber-100" : "border-slate-200"
    )}>
      <Handle type="target" position={Position.Top} className="w-3.5 h-3.5 bg-amber-500 outline-none border-2 border-white" />
      
      <div className="bg-gradient-to-r from-amber-500 to-orange-400 text-white p-3 flex items-center gap-2 font-bold text-sm">
        <UserCheck size={18} /> Approval
      </div>
      <div className="p-4 bg-white text-slate-800 flex flex-col gap-2">
        <div className="font-semibold text-slate-900">{data.label || "Approval Step"}</div>
        
        {data.approverRole && (
          <div className="mt-2 text-xs border border-amber-200 bg-amber-50 rounded-md p-1.5 px-2 w-max text-amber-800 font-medium border-l-4 border-l-amber-500">
            {data.approverRole}
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3.5 h-3.5 bg-amber-500 outline-none border-2 border-white" />
    </div>
  );
}