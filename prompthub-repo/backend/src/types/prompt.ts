export interface PromptDefinition {
  id: string;
  name: string;
  role: string;
  owner?: string;
  version: string;
  description?: string;
  tags?: string[];
  input_schema?: string;
  output_schema?: string;
  status?: string;
  prompt?: string;
}
