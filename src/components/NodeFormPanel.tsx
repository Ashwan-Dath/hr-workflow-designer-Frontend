// import React from 'react';
// import type { Node } from 'reactflow';
// import type { WorkflowNodeData, WorkflowNodeType } from '../types/workflow';

// interface NodeFormPanelProps {
//   selectedNode?: Node<WorkflowNodeData>;
//   onChangeData: (data: WorkflowNodeData) => void;
// }

// const typeLabelMap: Record<WorkflowNodeType, string> = {
//   start: 'Start Node',
//   task: 'Task Node',
//   approval: 'Approval Node',
//   automated: 'Automated Step Node',
//   end: 'End Node',
// };

// export const NodeFormPanel: React.FC<NodeFormPanelProps> = ({
//   selectedNode,
//   onChangeData,
// }) => {
//   if (!selectedNode) {
//     return (
//       <div>
//         <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Node Configuration</h2>
//         <p style={{ fontSize: '12px', opacity: 0.8 }}>
//           Select a node on the canvas to configure it.
//         </p>
//       </div>
//     );
//   }

//   const type = (selectedNode.type || 'task') as WorkflowNodeType;
//   const title = (selectedNode.data as any).title ?? '';

//   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const newTitle = e.target.value;
//     onChangeData({
//       ...(selectedNode.data as any),
//       title: newTitle,
//     });
//   };

//   return (
//     <div>
//       <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Node Configuration</h2>
//       <div style={{ fontSize: 12, marginBottom: 8, opacity: 0.8 }}>
//         <div>Type: {typeLabelMap[type]}</div>
//         <div style={{ wordBreak: 'break-all' }}>ID: {selectedNode.id}</div>
//       </div>

//       <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>
//         Title
//       </label>
//       <input
//         value={title}
//         onChange={handleTitleChange}
//         style={{
//           width: '100%',
//           padding: '6px 8px',
//           fontSize: 13,
//           marginBottom: 12,
//         }}
//       />

//       <p style={{ fontSize: 11, opacity: 0.7 }}>
//         (Later this panel will show different fields for each node type: assignee,
//         approver role, automation action, etc.)
//       </p>
//     </div>
//   );
// };




























import React from 'react';
import type { Node } from 'reactflow';
import type {
  WorkflowNodeData,
  WorkflowNodeType,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '../types/workflow';

import { StartNodeForm } from './nodeForms/StartNodeForm';
import { TaskNodeForm } from './nodeForms/TaskNodeForm';
import { ApprovalNodeForm } from './nodeForms/ApprovalNodeForm';
import { AutomatedNodeForm } from './nodeForms/AutomatedNodeForm';
import { EndNodeForm } from './nodeForms/EndNodeForm';

// interface NodeFormPanelProps {
//   selectedNode?: Node<WorkflowNodeData>;
//   onChangeData: (data: WorkflowNodeData) => void;
// }

interface NodeFormPanelProps {
  selectedNode?: Node<WorkflowNodeData>;
  onChangeData: (data: WorkflowNodeData) => void;
  onDeleteNode: () => void;
}


const typeLabelMap: Record<WorkflowNodeType, string> = {
  start: 'Start Node',
  task: 'Task Node',
  approval: 'Approval Node',
  automated: 'Automated Step Node',
  end: 'End Node',
};

export const NodeFormPanel: React.FC<NodeFormPanelProps> = ({
  selectedNode,
  onChangeData,
  onDeleteNode
}) => {
  if (!selectedNode) {
    return (
      <div>
        <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Node Configuration</h2>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          Select a node on the canvas to configure it.
        </p>
      </div>
    );
  }

  const type = (selectedNode.type || 'task') as WorkflowNodeType;

  const renderForm = () => {
    switch (type) {
      case 'start':
        return (
          <StartNodeForm
            value={selectedNode.data as StartNodeData}
            onChange={onChangeData}
          />
        );
      case 'task':
        return (
          <TaskNodeForm
            value={selectedNode.data as TaskNodeData}
            onChange={onChangeData}
          />
        );
      case 'approval':
        return (
          <ApprovalNodeForm
            value={selectedNode.data as ApprovalNodeData}
            onChange={onChangeData}
          />
        );
      case 'automated':
        return (
          <AutomatedNodeForm
            value={selectedNode.data as AutomatedNodeData}
            onChange={onChangeData}
          />
        );
      case 'end':
      default:
        return (
          <EndNodeForm
            value={selectedNode.data as EndNodeData}
            onChange={onChangeData}
          />
        );
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Node Configuration</h2>
      <div style={{ fontSize: 12, marginBottom: 8, opacity: 0.8 }}>
        <div>Type: {typeLabelMap[type]}</div>
        <div style={{ wordBreak: 'break-all' }}>ID: {selectedNode.id}</div>
      </div>

      {renderForm()}

      <button
    type="button"
    onClick={onDeleteNode}
    style={{
      marginTop: 12,
      padding: '6px 10px',
      fontSize: 12,
      background: '#ffe5e5',
      border: '1px solid #ffb3b3',
      cursor: 'pointer',
    }}
  >
    Delete this node
  </button>

    </div>
  );
};
