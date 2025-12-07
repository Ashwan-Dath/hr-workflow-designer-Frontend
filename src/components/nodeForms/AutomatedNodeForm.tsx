import React from 'react';
import type { AutomatedNodeData } from '../../types/workflow';
import { getAutomations, type AutomationDefinition } from '../../api/automations';

interface Props {
  value: AutomatedNodeData;
  onChange: (value: AutomatedNodeData) => void;
}

export const AutomatedNodeForm: React.FC<Props> = ({ value, onChange }) => {
  const [actions, setActions] = React.useState<AutomationDefinition[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    getAutomations()
      .then((res) => setActions(res))
      .finally(() => setLoading(false));
  }, []);

  const selectedAction = actions.find((a) => a.id === value.actionId);

  const handleParamChange = (param: string, val: string) => {
    onChange({
      ...value,
      params: { ...(value.params ?? {}), [param]: val },
    });
  };

  return (
    <div>
      <label style={{ fontSize: 12 }}>Title</label>
      <input
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Action</label>
      <select
        value={value.actionId ?? ''}
        onChange={(e) =>
          onChange({
            ...value,
            actionId: e.target.value || undefined,
            params: {}, // reset params when action changes
          })
        }
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      >
        <option value="" disabled>
          {loading ? 'Loading actions...' : 'Select action'}
        </option>
        {actions.map((a) => (
          <option key={a.id} value={a.id}>
            {a.label}
          </option>
        ))}
      </select>

      {selectedAction && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 12, marginBottom: 4 }}>Action parameters</div>
          {selectedAction.params.map((p) => (
            <div key={p} style={{ marginBottom: 6 }}>
              <label style={{ fontSize: 12 }}>{p}</label>
              <input
                value={value.params?.[p] ?? ''}
                onChange={(e) => handleParamChange(p, e.target.value)}
                style={{ width: '100%', padding: '6px 8px' }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
