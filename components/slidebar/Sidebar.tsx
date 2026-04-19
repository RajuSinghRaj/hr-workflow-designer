import React from "react";
import { Play, CheckCircle2, UserCheck, Zap, Flag } from "lucide-react";
import { WorkflowNodeType } from "@/types";

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>, nodeType: WorkflowNodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const nodeTypes = [
    { type: "start", label: "Start Node", icon: <Play size={16} />, color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300" },
    { type: "task", label: "Human Task", icon: <CheckCircle2 size={16} />, color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:border-blue-300" },
    { type: "approval", label: "Approval Step", icon: <UserCheck size={16} />, color: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 hover:border-amber-300" },
    { type: "automated", label: "Automated Action", icon: <Zap size={16} />, color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 hover:border-purple-300" },
    { type: "end", label: "End Node", icon: <Flag size={16} />, color: "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 hover:border-rose-300" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col gap-4 shadow-sm z-10">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">
          Components
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          Drag nodes to the canvas to build your workflow.
        </p>

        <div className="flex flex-col gap-3">
          {nodeTypes.map((node) => (
            <div
              key={node.type}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-grab transition-all duration-200 active:cursor-grabbing ${node.color}`}
              onDragStart={(event) => onDragStart(event, node.type as WorkflowNodeType)}
              draggable
            >
              <div className="p-1.5 bg-white rounded-lg shadow-sm">
                {node.icon}
              </div>
              <span className="font-semibold text-sm">{node.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
