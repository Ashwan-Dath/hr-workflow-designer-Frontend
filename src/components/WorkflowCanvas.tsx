// import React, { useCallback } from 'react';
// import ReactFlow, {
//   Background,
//   Controls,
//   MiniMap,
//   addEdge,
//   applyNodeChanges,
//   applyEdgeChanges,
// } from 'reactflow';

// import type {
//   Connection,
//   Edge,
//   EdgeChange,
//   Node,
//   NodeChange,
// } from 'reactflow';

// import 'reactflow/dist/style.css';

// const initialNodes: Node[] = [
//   {
//     id: '1',
//     position: { x: 250, y: 100 },
//     data: { label: 'Hello Workflow 👋' },
//     type: 'default',
//   },
//   {
//     id: '2',
//     position: { x: 300, y: 120 },
//     data: { label: 'Bye Workflow 👋' },
//     type: 'default',
//   },
// ];

// const initialEdges: Edge[] = [];

// export const WorkflowCanvas: React.FC = () => {
//   const [nodes, setNodes] = React.useState<Node[]>(initialNodes);
//   const [edges, setEdges] = React.useState<Edge[]>(initialEdges);

//   const onNodesChange = useCallback(
//     (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
//     [],
//   );

//   const onEdgesChange = useCallback(
//     (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
//     [],
//   );

//   const onConnect = useCallback(
//     (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
//     [],
//   );

//   return (
//     <ReactFlow
//       nodes={nodes}
//       edges={edges}
//       onNodesChange={onNodesChange}
//       onEdgesChange={onEdgesChange}
//       onConnect={onConnect}
//       fitView
//     >
//       <Background />
//       <MiniMap />
//       <Controls />
//     </ReactFlow>
//   );
// };





























// import React, { useCallback } from 'react';
// import ReactFlow, {
//   Background,
//   Controls,
//   MiniMap,
//   addEdge,
//   applyNodeChanges,
//   applyEdgeChanges,
// } from 'reactflow';

// import type {
//   Connection,
//   Edge,
//   EdgeChange,
//   Node,
//   NodeChange,
// } from 'reactflow';

// import 'reactflow/dist/style.css';

// import { WorkflowNode } from './WorkflowCanvas/WorkflowNode';
// // import { WorkflowNode } from '../components/WorkflowCanvas/WorkflowNode';
// import type { WorkflowNodeData, WorkflowNodeType } from '../types/workflow';

// // Map React Flow node "type" -> component
// const nodeTypes = {
//   start: WorkflowNode,
//   task: WorkflowNode,
//   approval: WorkflowNode,
//   automated: WorkflowNode,
//   end: WorkflowNode,
// } satisfies Record<WorkflowNodeType, React.FC<any>>;

// // Initial nodes with our custom types/data
// const initialNodes: Node<WorkflowNodeData>[] = [
//   {
//     id: 'start-1',
//     type: 'start',
//     position: { x: 250, y: 50 },
//     data: {
//       title: 'Start Onboarding',
//       metadata: {},
//     },
//   },
//   {
//     id: 'task-1',
//     type: 'task',
//     position: { x: 250, y: 180 },
//     data: {
//       title: 'Collect Documents',
//       description: 'Ask employee to upload ID and tax forms',
//     },
//   },
//   {
//     id: 'end-1',
//     type: 'end',
//     position: { x: 250, y: 320 },
//     data: {
//       title: 'Complete Onboarding',
//       summary: true,
//     },
//   },
// ];

// const initialEdges: Edge[] = [
//   { id: 'e-start-task', source: 'start-1', target: 'task-1' },
//   { id: 'e-task-end', source: 'task-1', target: 'end-1' },
// ];

// export const WorkflowCanvas: React.FC = () => {
//   const [nodes, setNodes] = React.useState<Node<WorkflowNodeData>[]>(initialNodes);
//   const [edges, setEdges] = React.useState<Edge[]>(initialEdges);

//   const onNodesChange = useCallback(
//     (changes: NodeChange[]) =>
//       setNodes((nds) => applyNodeChanges(changes, nds)),
//     [],
//   );

//   const onEdgesChange = useCallback(
//     (changes: EdgeChange[]) =>
//       setEdges((eds) => applyEdgeChanges(changes, eds)),
//     [],
//   );

//   const onConnect = useCallback(
//     (connection: Connection) =>
//       setEdges((eds) => addEdge(connection, eds)),
//     [],
//   );

//   return (
//     <ReactFlow
//       nodes={nodes}
//       edges={edges}
//       nodeTypes={nodeTypes}
//       onNodesChange={onNodesChange}
//       onEdgesChange={onEdgesChange}
//       onConnect={onConnect}
//       fitView
//     >
//       <Background />
//       <MiniMap />
//       <Controls />
//     </ReactFlow>
//   );
// };





























































































import React, { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from 'reactflow';

import type {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
} from 'reactflow';

import 'reactflow/dist/style.css';

// import { WorkflowNode } from './WorkflowNode';
import { WorkflowNode } from './WorkflowCanvas/WorkflowNode';
import type { WorkflowNodeData, WorkflowNodeType } from '../types/workflow';

// Map React Flow node "type" -> component
const nodeTypes = {
  start: WorkflowNode,
  task: WorkflowNode,
  approval: WorkflowNode,
  automated: WorkflowNode,
  end: WorkflowNode,
} satisfies Record<WorkflowNodeType, React.FC<any>>;

interface WorkflowCanvasProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  onNodeClick: (node: Node<WorkflowNodeData>) => void;
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onNodeClick,
}) => {
  // Adapt React Flow's (event, node) signature to our simpler callback
  const handleNodeClick = useCallback(
    (_: any, node: Node<WorkflowNodeData>) => {
      onNodeClick(node);
    },
    [onNodeClick],
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={handleNodeClick}
      fitView
    >
      <Background />
      <MiniMap />
      <Controls />
    </ReactFlow>
  );
};




