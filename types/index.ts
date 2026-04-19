import { Node } from "reactflow";

// Common Node Data Structure
export type WorkflowNodeType = "start" | "task" | "approval" | "automated" | "end";

export interface BaseNodeData {
  label: string;
}

export interface StartNodeData extends BaseNodeData {
  metadata?: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomatedStepNodeData extends BaseNodeData {
  actionId?: string;
  actionParams?: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  endMessage?: string;
  isSummary?: boolean;
}

export type CustomNodeData = StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedStepNodeData | EndNodeData;

export type CustomNode = Node<CustomNodeData>;

// API Models
export interface ApiAutomatedAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationResult {
  logs: string[];
  success: boolean;
  error?: string;
}
