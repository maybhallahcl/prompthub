import { PromptDefinition } from '../lib/api';

interface Props {
  prompt?: PromptDefinition;
}

export function PromptDetails({ prompt }: Props) {
  if (!prompt) {
    return <div className="card details-panel">Select a prompt to inspect it.</div>;
  }

  return (
    <div className="card details-panel">
      <h2>{prompt.name}</h2>
      <p>{prompt.description}</p>
      <div className="badge-row">
        <span className="badge">{prompt.role}</span>
        <span className="badge">v{prompt.version}</span>
        <span className="badge">{prompt.owner}</span>
      </div>
      <h3>Tags</h3>
      <div className="badge-row">
        {(prompt.tags ?? []).map((tag) => (
          <span key={tag} className="badge subtle">{tag}</span>
        ))}
      </div>
      <h3>Prompt</h3>
      <pre className="code-block">{prompt.prompt}</pre>
      <h3>Schemas</h3>
      <div className="schema-grid">
        <div><strong>Input:</strong> {prompt.input_schema ?? 'N/A'}</div>
        <div><strong>Output:</strong> {prompt.output_schema ?? 'N/A'}</div>
      </div>
    </div>
  );
}
