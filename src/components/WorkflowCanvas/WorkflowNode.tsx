import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { WorkflowNodeData, WorkflowNodeType } from '../../types/workflow';

// A single visual component used for all workflow node types for now
export const WorkflowNode: React.FC<NodeProps<WorkflowNodeData>> = (props) => {
  const { data, type, selected } = props as NodeProps<WorkflowNodeData> & {
    type: WorkflowNodeType;
  };

  const title = (data as any).title ?? 'Untitled';

  const typeLabelMap: Record<WorkflowNodeType, string> = {
    start: 'Start',
    task: 'Task',
    approval: 'Approval',
    automated: 'Automated Step',
    end: 'End',
  };

  const typeLabel = typeLabelMap[type as WorkflowNodeType] ?? 'Node';

  return (
    <div
      style={{
        borderRadius: 8,
        border: `2px solid ${selected ? '#007bff' : '#222'}`,
        padding: '8px 12px',
        background: '#fff',
        minWidth: 160,
        boxShadow: selected ? '0 0 0 2px rgba(0, 123, 255, 0.25)' : '0 1px 3px rgba(0,0,0,0.15)',
      }}
    >
      {/* Target handle (incoming edge) */}
      <Handle type="target" position={Position.Top} />

      <div style={{ fontSize: 10, textTransform: 'uppercase', opacity: 0.6 }}>
        {typeLabel}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>

      {/* Source handle (outgoing edge) */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};
