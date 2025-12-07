// src/api/simulate.ts
import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData } from '../types/workflow';

export interface SimulationRequest {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  title: string;
  status: 'ok' | 'warning';
  message: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors?: string[];
  warnings?: string[];
}

// Simple helper to run a fake execution + validation
export async function simulateWorkflow(
  payload: SimulationRequest,
): Promise<SimulationResult> {
  const { nodes, edges } = payload;
  const errors: string[] = [];
  const warnings: string[] = [];
  const steps: SimulationStep[] = [];

  if (nodes.length === 0) {
    errors.push('Workflow has no nodes.');
  }

  // basic node groups
  const startNodes = nodes.filter((n) => n.type === 'start');
  const endNodes = nodes.filter((n) => n.type === 'end');

  if (startNodes.length === 0) {
    errors.push('No Start node found. Add exactly one Start node.');
  } else if (startNodes.length > 1) {
    errors.push('Multiple Start nodes found. Expected exactly one.');
  }

  if (endNodes.length === 0) {
    errors.push('No End node found. Add at least one End node.');
  }

  // build adjacency + indegree/outdegree
  const outgoingByNode = new Map<string, Edge[]>();
  const incomingByNode = new Map<string, Edge[]>();

  for (const edge of edges) {
    if (!outgoingByNode.has(edge.source)) outgoingByNode.set(edge.source, []);
    if (!incomingByNode.has(edge.target)) incomingByNode.set(edge.target, []);
    outgoingByNode.get(edge.source)!.push(edge);
    incomingByNode.get(edge.target)!.push(edge);
  }

  // warnings for disconnected nodes
  for (const node of nodes) {
    const incoming = (incomingByNode.get(node.id) ?? []).length;    
    const outgoing = (outgoingByNode.get(node.id) ?? []).length;

    if (node.type !== 'start' && incoming === 0) {
      warnings.push(`Node "${(node.data as any).title ?? node.id}" has no incoming connection.`);
    }

    if (node.type !== 'end' && outgoing === 0) {
      warnings.push(`Node "${(node.data as any).title ?? node.id}" has no outgoing connection.`);
    }
  }

  // BFS from start node (if exactly one) to compute a rough execution order
  const visited = new Set<string>();
  const queue: Node<WorkflowNodeData>[] = [];

  if (startNodes.length === 1) {
    queue.push(startNodes[0]);
    visited.add(startNodes[0].id);
  }

  while (queue.length > 0) {
    const node = queue.shift()!;
    const title = (node.data as any).title ?? '';
    const nodeType = String(node.type ?? 'node');

    steps.push({
      nodeId: node.id,
      nodeType,
      title,
      status: 'ok',
      message: `Executed ${nodeType.toUpperCase()} "${title}"`,
    });

    const nextEdges = outgoingByNode.get(node.id) ?? [];
    for (const edge of nextEdges) {
      if (!visited.has(edge.target)) {
        const targetNode = nodes.find((n) => n.id === edge.target);
        if (targetNode) {
          visited.add(targetNode.id);
          queue.push(targetNode);
        }
      }
    }
  }

  // nodes that are not reachable from Start
  for (const node of nodes) {
    if (!visited.has(node.id)) {
      const title = (node.data as any).title ?? '';
      steps.push({
        nodeId: node.id,
        nodeType: String(node.type ?? 'node'),
        title,
        status: 'warning',
        message: `Node "${title}" is not reachable from the Start node.`,
      });
    }
  }

  const success = errors.length === 0;

  // simulate network latency
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve({
          success,
          steps,
          errors: errors.length ? errors : undefined,
          warnings: warnings.length ? warnings : undefined,
        }),
      400,
    );
  });
}
