// src/api/automations.ts

export interface AutomationDefinition {
  id: string;
  label: string;
  params: string[];
}

const MOCK_AUTOMATIONS: AutomationDefinition[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
];

export async function getAutomations(): Promise<AutomationDefinition[]> {
  // simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_AUTOMATIONS), 300);
  });
}
