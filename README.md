# HR WORKFLOW DESIGNER - PROTOTYPE

## Architecture

  ### Top-level structure (folders & responsibilities)

    src/App.tsx – main layout, owns workflow state (nodes, edges, selected node) and passes it down.

    src/components/WorkflowCanvas.tsx – wraps React Flow, displays the graph.

    src/components/WorkflowNode.tsx – how each node looks.

    src/components/NodePalette.tsx – sidebar buttons that create new nodes.

    src/components/NodeFormPanel.tsx + src/components/nodeForms/* – right panel forms for each node type.

    src/components/SandboxPanel.tsx – bottom panel that runs simulation and shows logs.

    src/api/automations.ts – mock GET /automations API.

    src/api/simulate.ts – mock POST /simulate API.

    src/types/workflow.ts – TypeScript types for node data and node types.


  ### State ownership

    App.tsx keeps nodes, edges, and selectedNodeId.

    Canvas, form panel, sandbox all receive props and never own global state → this shows good separation.


  ### Data flow

    User clicks “+ Task Node” → NodePalette calls onAddNode → App creates a new node and updates nodes → WorkflowCanvas renders it.

    User clicks on a node → WorkflowCanvas calls onNodeClick → App updates selectedNodeId → NodeFormPanel shows the right form for that node.

    User edits fields in form → form calls onChangeData → App updates that node’s data in nodes → React Flow re-renders with new values.

    User clicks “Run Simulation” → SandboxPanel calls simulateWorkflow({ nodes, edges }) → shows result log.



## How to run
  
  `npm install` - Install dependencies

  `npm run dev` - Run dev server



## Design decisions

  ### What is implemented
    - **Using React Flow**
      - Handles node dragging, edges, zoom/pan, minimap, etc. so you can focus on business logic.
    - **Lifted state in `App.tsx`**
      - Keeps a single source of truth for nodes/edges and selection.
      - Makes components (canvas, forms, sandbox) reusable and easy to test.
    - **Typed node models**
      - `WorkflowNodeData` union type (`StartNodeData`, `TaskNodeData`, etc.).
      - Helps with type safety in forms and makes it easy to add new node types later.
    - **Mock API as local async functions**
      - No need for real backend.
      - Shape is similar to a real fetch: async function returning a promise.
      - Easy to swap out for real HTTP calls later.
    - **Simulation strategy**
      - Basic validations (single Start node, at least one End).
      - Build adjacency lists from edges.
      - Use BFS from Start node to generate execution order.
      - Mark unreachable nodes with warnings.


  ### If I had more time - I would have done
    - Export / import workflow JSON
    - Visual validation on nodes (error/warning badges)
    - If I had more time, I would have developed a backend using Node.js and Express.js to implement a RESTful API. This would allow for efficient communication between the frontend and the server. I would have designed endpoints to handle various HTTP requests (GET, POST, PUT, DELETE), retrieve data from a database (such as MongoDB or MySQL), and ensure smooth CRUD (Create, Read, Update, Delete) operations.
