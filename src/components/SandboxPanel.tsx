import React from 'react';
import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData } from '../types/workflow';
import {
  simulateWorkflow,
  type SimulationResult,
} from '../api/simulate';

interface SandboxPanelProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

export const SandboxPanel: React.FC<SandboxPanelProps> = ({ nodes, edges }) => {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<SimulationResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await simulateWorkflow({ nodes, edges });
      setResult(res);
    } catch (e) {
      console.error(e);
      setError('Simulation failed. See console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '14px', marginBottom: 4 }}>Workflow Test / Sandbox</h2>
          <div style={{ fontSize: 11, opacity: 0.7 }}>
            Nodes: {nodes.length} · Edges: {edges.length}
          </div>
        </div>
        <button
          type="button"
          onClick={handleRun}
          disabled={loading}
          style={{ alignSelf: 'flex-start', padding: '6px 10px', fontSize: 13 }}
        >
          {loading ? 'Running...' : 'Run Simulation'}
        </button>
      </div>

      {error && (
        <div
          style={{
            background: '#ffe5e5',
            color: '#a11',
            padding: 8,
            fontSize: 12,
            marginBottom: 8,
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            borderTop: '1px solid #eee',
            paddingTop: 8,
            fontSize: 12,
          }}
        >
          {result.errors && result.errors.length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 600, color: '#b00020' }}>Errors</div>
              <ul>
                {result.errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {result.warnings && result.warnings.length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 600, color: '#c47f00' }}>Warnings</div>
              <ul>
                {result.warnings.map((warn, idx) => (
                  <li key={idx}>{warn}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Execution steps</div>
            {result.steps.length === 0 && (
              <div style={{ opacity: 0.7 }}>No steps to display.</div>
            )}
            <ol style={{ paddingLeft: 18 }}>
              {result.steps.map((step, idx) => (
                <li key={idx} style={{ marginBottom: 4 }}>
                  <span
                    style={{
                      fontWeight: 600,
                      marginRight: 6,
                      color: step.status === 'ok' ? '#0a7' : '#c47f00',
                    }}
                  >
                    [{step.status.toUpperCase()}]
                  </span>
                  {step.message}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {!result && !error && (
        <p style={{ fontSize: 11, opacity: 0.7 }}>
          Click "Run Simulation" to validate the workflow and see a mock execution log.
        </p>
      )}
    </div>
  );
};
