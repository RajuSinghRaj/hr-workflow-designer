import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { Node, Edge } from "reactflow";
import { SimulationResult } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { nodes, edges } = await req.json() as { nodes: Node[], edges: Edge[] };

    if (!nodes || nodes.length === 0) {
      return NextResponse.json({ success: false, error: "Workflow is empty", logs: [] }, { status: 400 });
    }

    const logs: string[] = [];
    logs.push(`Initializing workflow simulation with ${nodes.length} nodes and ${edges.length} edges...`);

    const startNodes = nodes.filter(n => n.type === "start");
    if (startNodes.length === 0) {
      return NextResponse.json({ success: false, error: "Workflow must have a Start node", logs }, { status: 400 });
    }
    if (startNodes.length > 1) {
      return NextResponse.json({ success: false, error: "Workflow can only have one Start node", logs }, { status: 400 });
    }

    // Build adjacency list
    const adjList = new Map<string, string[]>();
    edges.forEach(edge => {
      if (!adjList.has(edge.source)) adjList.set(edge.source, []);
      adjList.get(edge.source)?.push(edge.target);
    });

    let currentNodeId: string | undefined = startNodes[0].id;
    const visited = new Set<string>();

    while (currentNodeId) {
      if (visited.has(currentNodeId)) {
         logs.push(`ERROR: Cycle detected at node ID: ${currentNodeId}`);
         return NextResponse.json({ success: false, error: "Cycle detected in workflow. Simulation aborted.", logs }, { status: 400 });
      }
      visited.add(currentNodeId);

      const node = nodes.find(n => n.id === currentNodeId);
      if (node) {
        let details = "";
        if (node.type === "task") details = `Assignee: ${node.data.assignee || 'Unassigned'}`;
        if (node.type === "automated") details = `Action: ${node.data.actionId || 'None'}`;
        let suffix = details ? ` (${details})` : "";
        logs.push(`[${node.type?.toUpperCase() || 'UNKNOWN'}] ${node.data?.label || 'Unnamed Node'}${suffix}`);
      }

      const nextNodes: string[] = adjList.get(currentNodeId) || [];
      if (nextNodes.length === 0) {
         logs.push("Workflow reached an end.");
         if (node?.type !== "end") {
           logs.push("Warning: Workflow ended without an explicit 'End' node.");
         }
         currentNodeId = undefined; 
      } else {
         if (nextNodes.length > 1) {
           logs.push(`Branching detected! Taking the primary path to node ${nextNodes[0]}.`);
         }
         currentNodeId = nextNodes[0];
      }
    }

    logs.push("Simulation completed successfully.");
    
    return NextResponse.json({ success: true, logs } as SimulationResult);
  } catch (err) {
    return NextResponse.json({ success: false, error: "Invalid payload: " + String(err) }, { status: 400 });
  }
}
