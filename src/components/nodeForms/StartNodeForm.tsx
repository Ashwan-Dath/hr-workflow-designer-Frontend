import React, { useMemo } from 'react';
import type { StartNodeData } from '../../types/workflow';

interface Props {
  value: StartNodeData;
  onChange: (value: StartNodeData) => void;
}

export const StartNodeForm: React.FC<Props> = ({ value, onChange }) => {
  // turn metadata object into list for easier rendering
  const entries = useMemo(
    () => Object.entries(value.metadata ?? {}),
    [value.metadata],
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, title: e.target.value });
  };

  const handleMetaKeyChange = (index: number, key: string) => {
    const current = entries[index];
    const updatedKey = key;
    const updatedValue = current?.[1] ?? '';

    const newMeta: Record<string, string> = {};
    entries.forEach(([k, v], i) => {
      const newK = i === index ? updatedKey : k;
      if (newK) newMeta[newK] = v;
    });
    onChange({ ...value, metadata: newMeta });
  };

  const handleMetaValueChange = (index: number, val: string) => {
    const current = entries[index];
    const key = current?.[0] ?? '';

    const newMeta: Record<string, string> = {};
    entries.forEach(([k, v], i) => {
      const newV = i === index ? val : v;
      if (k) newMeta[k] = newV;
    });
    onChange({ ...value, metadata: newMeta });
  };

  const handleAddMeta = () => {
    onChange({
      ...value,
      metadata: { ...value.metadata, [`key${entries.length + 1}`]: '' },
    });
  };

  const handleRemoveMeta = (index: number) => {
    const newMeta: Record<string, string> = {};
    entries.forEach(([k, v], i) => {
      if (i !== index) newMeta[k] = v;
    });
    onChange({ ...value, metadata: newMeta });
  };

  return (
    <div>
      <label style={{ fontSize: 12 }}>Start Title</label>
      <input
        value={value.title}
        onChange={handleTitleChange}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 12 }}
      />

      <div style={{ fontSize: 12, marginBottom: 4 }}>Metadata (optional)</div>
      {entries.map(([k, v], idx) => (
        <div key={idx} style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
          <input
            placeholder="key"
            value={k}
            onChange={(e) => handleMetaKeyChange(idx, e.target.value)}
            style={{ flex: 1, padding: '4px 6px', fontSize: 12 }}
          />
          <input
            placeholder="value"
            value={v}
            onChange={(e) => handleMetaValueChange(idx, e.target.value)}
            style={{ flex: 1, padding: '4px 6px', fontSize: 12, width:'20px' }}
          />
          <button
            type="button"
            onClick={() => handleRemoveMeta(idx)}
            style={{ fontSize: 11 }}
          >
            ✕
          </button>
        </div>
      ))}

      <button type="button" onClick={handleAddMeta} style={{ fontSize: 12, marginTop: 4 }}>
        + Add metadata
      </button>
    </div>
  );
};
