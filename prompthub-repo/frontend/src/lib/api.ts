export interface PromptDefinition {
  id: string;
  name: string;
  role: string;
  version: string;
  description?: string;
  tags?: string[];
  owner?: string;
  prompt?: string;
  input_schema?: string;
  output_schema?: string;
}

const API_BASE = 'http://localhost:4000/api';

export async function fetchSummary() {
  const res = await fetch(`${API_BASE}/catalog/summary`);
  return res.json();
}

export async function fetchPrompts(role?: string, search?: string): Promise<PromptDefinition[]> {
  const params = new URLSearchParams();
  if (role) params.set('role', role);
  if (search) params.set('search', search);
  const res = await fetch(`${API_BASE}/prompts?${params.toString()}`);
  return res.json();
}

export async function fetchPrompt(id: string): Promise<PromptDefinition> {
  const res = await fetch(`${API_BASE}/prompts/${id}`);
  return res.json();
}
