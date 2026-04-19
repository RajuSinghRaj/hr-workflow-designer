import { useState, useCallback } from "react";
import { ApiAutomatedAction, SimulationResult } from "@/types";
import { Node, Edge } from "reactflow";

export function useMockApi() {
  const [actions, setActions] = useState<ApiAutomatedAction[]>([]);
  const [loadingActions, setLoadingActions] = useState(false);

  const fetchActions = useCallback(async () => {
    setLoadingActions(true);
    try {
      const res = await fetch("/api/automations");
      if (res.ok) {
        const data = await res.json();
        setActions(data);
      }
    } catch (e) {
      console.error("Failed to fetch actions", e);
    } finally {
      setLoadingActions(false);
    }
  }, []);

  const simulateWorkflow = async (nodes: Node[], edges: Edge[]): Promise<SimulationResult> => {
    try {
      const res = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges })
      });
      return await res.json();
    } catch (e) {
       console.error("Simulation error", e);
       return { success: false, logs: [], error: String(e) };
    }
  };

  return { actions, loadingActions, fetchActions, simulateWorkflow };
}
