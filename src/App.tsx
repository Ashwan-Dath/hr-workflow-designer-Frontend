import React, { useCallback } from 'react';
import { WorkflowCanvas } from './components/WorkflowCanvas';

import type {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
} from 'reactflow';
import { addEdge, applyEdgeChanges, applyNodeChanges } from 'reactflow';

import type {
  WorkflowNodeData,
  WorkflowNodeType,
} from './types/workflow';
import { NodeFormPanel } from './components/NodeFormPanel';
import { NodePalette } from './components/NodePalette';
import { SandboxPanel } from './components/SandboxPanel';

// ---- Initial graph ----
// Uncomment this section to see the default workflow diagram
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


const initialNodes: Node<WorkflowNodeData>[] = [];
const initialEdges: Edge[] = [];

// ---- App component ----
const App: React.FC = () => {
  const [nodes, setNodes] = React.useState<Node<WorkflowNodeData>[]>(initialNodes);
  const [edges, setEdges] = React.useState<Edge[]>(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(null);

  // React Flow helpers
  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) => addEdge(connection, eds)),
    [],
  );

  const handleNodeClick = useCallback(
    (node: Node<WorkflowNodeData>) => {
      setSelectedNodeId(node.id);
    },
    [],
  );

  // Add a new node of a given type (called from sidebar buttons)
  const handleAddNode = useCallback(
    (type: WorkflowNodeType) => {
      const id = `${type}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const baseY = 60 + nodes.length * 80;

      let data: WorkflowNodeData;

      switch (type) {
        case 'start':
          data = { title: 'Start', metadata: {} };
          break;
        case 'task':
          data = { title: 'Task', description: '' };
          break;
        case 'approval':
          data = { title: 'Approval', approverRole: 'Manager' };
          break;
        case 'automated':
          data = { title: 'Automated Step', actionId: undefined, params: {} };
          break;
        case 'end':
        default:
          data = { title: 'End', summary: true };
          break;
      }

      const newNode: Node<WorkflowNodeData> = {
        id,
        type,
        position: { x: 250, y: baseY },
        data,
      };

      setNodes((nds) => [...nds, newNode]);
      setSelectedNodeId(id);
    },
    [nodes.length],
  );

  // Update the data for the currently selected node (called from form panel)
  const handleUpdateSelectedNodeData = useCallback(
    (newData: WorkflowNodeData) => {
      if (!selectedNodeId) return;
      setNodes((nds) =>
        nds.map((node) =>
          node.id === selectedNodeId ? { ...node, data: newData } : node,
        ),
      );
    },
    [selectedNodeId],
  );


  const handleDeleteSelectedNode = useCallback(() => {
    if (!selectedNodeId) return;

    setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
    setEdges((eds) =>
      eds.filter(
        (e) => e.source !== selectedNodeId && e.target !== selectedNodeId,
      ),
    );

    setSelectedNodeId(null);
  }, [selectedNodeId]);


  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="app-root">
      <header
        style={{
          padding: '10px 16px',
          borderBottom: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1 style={{ fontSize: '24px' }}>HR Workflow - Prototype</h1>
        {/* <span style={{ fontSize: '12px', opacity: 0.7 }}>React + React Flow</span> */}
      </header>

      <div className="app-main-layout">
        {/* Sidebar with node type buttons */}
        <aside className="app-sidebar">
          <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Node Types</h2>
          <NodePalette onAddNode={handleAddNode} />
        </aside>

        {/* Canvas */}
        <main className="app-canvas">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={handleNodeClick}
          />
        </main>

        {/* Node config panel */}
        <section className="app-node-panel">
          {/* <NodeFormPanel
            selectedNode={selectedNode}
            onChangeData={handleUpdateSelectedNodeData}
          /> */}
          <NodeFormPanel
            selectedNode={selectedNode}
            onChangeData={handleUpdateSelectedNodeData}
            onDeleteNode={handleDeleteSelectedNode}
          />
        </section>

        {/* Sandbox: will be wired later */}
        {/* <section className="app-sandbox">
          <h2 style={{ fontSize: '14px', marginBottom: '8px' }}>Workflow Test / Sandbox</h2>
          <p style={{ fontSize: '12px', opacity: 0.8 }}>
            (Later: simulate workflow execution and show logs here.)
          </p>
        </section> */}
        <section className="app-sandbox">
          <SandboxPanel nodes={nodes} edges={edges} />
        </section>

      </div>
    </div>
  );
};

export default App;
