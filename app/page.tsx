"use client";

import React, { useState, useCallback } from "react";
import ReactFlow, { Background, Controls, ReactFlowProvider, Node } from "reactflow";
import "reactflow/dist/style.css";

import StartNode from "@/components/nodes/StartNode";
import TaskNode from "@/components/nodes/TaskNode";
import ApprovalNode from "@/components/nodes/ApprovalNode";
import AutomatedNode from "@/components/nodes/AutomatedNode";
import EndNode from "@/components/nodes/EndNode";

import Sidebar from "@/components/slidebar/Sidebar";
import ConfigPanel from "@/components/panel/ConfigPanel";
import SandboxPanel from "@/components/panel/SandboxPanel";

import { useWorkflow } from "@/hooks/useWorkflow";
import { Layers } from "lucide-react";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

function FlowEditor() {
  const {
    nodes,
    setNodes,
    onNodesChange,
    edges,
    onEdgesChange,
    onConnect,
    onDragOver,
    onDrop,
    setReactFlowInstance,
  } = useWorkflow();

  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [activeTab, setActiveTab] = useState<"config" | "sandbox">("config");

  const onSelectionChange = useCallback(({ nodes }: { nodes: Node[] }) => {
    setSelectedNode(nodes.length > 0 ? nodes[0] : null);
    if (nodes.length > 0 && activeTab !== "config") setActiveTab("config");
  }, [activeTab]);

  return (
    <div className="h-screen w-full flex bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 h-full flex flex-col relative" ref={(ref) => { if (ref) ref.focus(); }}>
        <div className="absolute top-4 left-4 z-10 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center gap-2 text-sm font-semibold text-slate-800">
           <Layers className="text-blue-500" size={18} />
           HR Workflow Designer
        </div>
        
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onSelectionChange={onSelectionChange}
          nodeTypes={nodeTypes}
          fitView
          className="bg-slate-50"
        >
          <Background color="#cbd5e1" gap={16} size={1} />
          <Controls className="bg-white shadow-md border border-slate-200 rounded-lg overflow-hidden" 
            showInteractive={false} />
        </ReactFlow>
      </div>

      <div className="w-80 h-full flex flex-col bg-white border-l border-slate-200 shadow-xl z-20">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab("config")}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              activeTab === "config"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            Configuration
          </button>
          <button
            onClick={() => setActiveTab("sandbox")}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              activeTab === "sandbox"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            Sandbox Test
          </button>
        </div>

        {activeTab === "config" ? (
          <ConfigPanel selectedNode={selectedNode as any} setNodes={setNodes} />
        ) : (
          <SandboxPanel nodes={nodes} edges={edges} />
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ReactFlowProvider>
      <FlowEditor />
    </ReactFlowProvider>
  );
}