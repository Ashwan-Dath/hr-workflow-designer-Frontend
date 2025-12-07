import React from 'react';
import type { EndNodeData } from '../../types/workflow';

interface Props {
  value: EndNodeData;
  onChange: (value: EndNodeData) => void;
}

export const EndNodeForm: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div>
      <label style={{ fontSize: 12 }}>End message</label>
      <input
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
        <input
          type="checkbox"
          checked={value.summary}
          onChange={(e) => onChange({ ...value, summary: e.target.checked })}
        />
        Show in summary
      </label>
    </div>
  );
};
