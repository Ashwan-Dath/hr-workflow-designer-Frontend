// src/types/workflow.ts

// All possible node "types" on the canvas
export type WorkflowNodeType =
  | 'start'
  | 'task'
  | 'approval'
  | 'automated'
  | 'end';

// Data stored inside each node type

export interface StartNodeData {
  title: string;
  metadata: Record<string, string>;
}

export interface TaskNodeData {
  title: string;
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData {
  title: string;
  approverRole: string;
  autoApproveThreshold?: number;
}

export interface AutomatedNodeData {
  title: string;
  actionId?: string;                // e.g. "send_email"
  params?: Record<string, string>;  // action parameters
}

export interface EndNodeData {
  title: string;   // we will use this as the "end message" on the node
  summary: boolean;
}

// Union of all node data
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;
