import { Handle, Position } from "reactflow";
import { CheckCircle2, User, Calendar } from "lucide-react";
import { cn } from "@/utils/cn";
import { TaskNodeData } from "@/types";

export default function TaskNode({ data, selected }: { data: TaskNodeData; selected: boolean }) {
  return (
    <div className={cn(
      "bg-white border-2 rounded-2xl shadow-lg min-w-[220px] transition-all overflow-hidden",
      selected ? "border-blue-500 shadow-xl shadow-blue-100" : "border-slate-200"
    )}>
      <Handle type="target" position={Position.Top} className="w-3.5 h-3.5 bg-blue-500 outline-none border-2 border-white" />
      
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-3 flex items-center gap-2 font-bold text-sm">
        <CheckCircle2 size={18} /> Human Task
      </div>
      <div className="p-4 bg-white text-slate-800 flex flex-col gap-3">
        <div className="font-semibold text-slate-900">{data.label || "Unnamed Task"}</div>
        
        {data.description && (
          <p className="text-xs text-slate-500 line-clamp-2">{data.description}</p>
        )}
        
        {(data.assignee || data.dueDate) && (
          <div className="flex flex-col gap-1 mt-1 text-xs text-slate-600 bg-slate-50 rounded p-2">
            {data.assignee && (
              <div className="flex items-center gap-1">
                <User size={12} className="text-blue-500" /> 
                <span className="font-medium truncate">{data.assignee}</span>
              </div>
            )}
            {data.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar size={12} className="text-blue-500" /> 
                <span>{data.dueDate}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3.5 h-3.5 bg-blue-500 outline-none border-2 border-white" />
    </div>
  );
}