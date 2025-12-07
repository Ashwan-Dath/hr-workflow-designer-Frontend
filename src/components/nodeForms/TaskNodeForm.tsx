import React, { useMemo } from 'react';
import type { TaskNodeData } from '../../types/workflow';

interface Props {
  value: TaskNodeData;
  onChange: (value: TaskNodeData) => void;
}

export const TaskNodeForm: React.FC<Props> = ({ value, onChange }) => {
  const customEntries = useMemo(
    () => Object.entries(value.customFields ?? {}),
    [value.customFields],
  );

  return (
    <div>
      <label style={{ fontSize: 12 }}>Title *</label>
      <input
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Description</label>
      <textarea
        value={value.description ?? ''}
        onChange={(e) => onChange({ ...value, description: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', minHeight: 60, marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Assignee</label>
      <input
        value={value.assignee ?? ''}
        onChange={(e) => onChange({ ...value, assignee: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Due date</label>
      <input
        type="date"
        value={value.dueDate ?? ''}
        onChange={(e) => onChange({ ...value, dueDate: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <div style={{ fontSize: 12, marginBottom: 4 }}>Custom fields</div>
      {customEntries.map(([k, v], idx) => (
        <div key={idx} style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
          <input
            placeholder="key"
            value={k}
            onChange={(e) => {
              const newKey = e.target.value;
              const newFields: Record<string, string> = {};
              customEntries.forEach(([oldK, oldV], i) => {
                const kToUse = i === idx ? newKey : oldK;
                if (kToUse) newFields[kToUse] = oldV;
              });
              onChange({ ...value, customFields: newFields });
            }}
            style={{ flex: 1, padding: '4px 6px', fontSize: 12 }}
          />
          <input
            placeholder="value"
            value={v}
            onChange={(e) => {
              const newVal = e.target.value;
              const newFields: Record<string, string> = {};
              customEntries.forEach(([oldK, oldV], i) => {
                const vToUse = i === idx ? newVal : oldV;
                if (oldK) newFields[oldK] = vToUse;
              });
              onChange({ ...value, customFields: newFields });
            }}
            style={{ flex: 1, padding: '4px 6px', fontSize: 12, width:'20px' }}
          />
          <button
            type="button"
            onClick={() => {
              const newFields: Record<string, string> = {};
              customEntries.forEach(([oldK, oldV], i) => {
                if (i !== idx) newFields[oldK] = oldV;
              });
              onChange({ ...value, customFields: newFields });
            }}
            style={{ fontSize: 11 }}
          >
            ✕
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          onChange({
            ...value,
            customFields: { ...(value.customFields ?? {}), [`field${customEntries.length + 1}`]: '' },
          })
        }
        style={{ fontSize: 12, marginTop: 4 }}
      >
        + Add custom field
      </button>
    </div>
  );
};
