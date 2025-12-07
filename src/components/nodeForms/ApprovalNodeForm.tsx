import React from 'react';
import type { ApprovalNodeData } from '../../types/workflow';

interface Props {
  value: ApprovalNodeData;
  onChange: (value: ApprovalNodeData) => void;
}

export const ApprovalNodeForm: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div>
      <label style={{ fontSize: 12 }}>Title</label>
      <input
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Approver role</label>
      <input
        placeholder="Manager, HRBP, Director..."
        value={value.approverRole}
        onChange={(e) => onChange({ ...value, approverRole: e.target.value })}
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />

      <label style={{ fontSize: 12 }}>Auto-approve threshold</label>
      <input
        type="number"
        value={value.autoApproveThreshold ?? ''}
        onChange={(e) =>
          onChange({
            ...value,
            autoApproveThreshold: e.target.value === '' ? undefined : Number(e.target.value),
          })
        }
        style={{ width: '100%', padding: '6px 8px', marginBottom: 8 }}
      />
    </div>
  );
};
