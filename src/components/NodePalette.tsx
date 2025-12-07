import React from 'react';
import type { WorkflowNodeType } from '../types/workflow';

interface NodePaletteProps {
  onAddNode: (type: WorkflowNodeType) => void;
}

export const NodePalette: React.FC<NodePaletteProps> = ({ onAddNode }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button onClick={() => onAddNode('start')}>+ Start Node</button>
      <button onClick={() => onAddNode('task')}>+ Task Node</button>
      <button onClick={() => onAddNode('approval')}>+ Approval Node</button>
      <button onClick={() => onAddNode('automated')}>+ Automated Step</button>
      <button onClick={() => onAddNode('end')}>+ End Node</button>

      <p style={{ fontSize: 11, marginTop: 12, opacity: 0.7 }}>
        Click a button to add a node to the canvas.  
        Then click a node to edit it on the right.
      </p>
    </div>
  );
};
