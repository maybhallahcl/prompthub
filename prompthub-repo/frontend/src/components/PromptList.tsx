import { PromptDefinition } from '../lib/api';

interface Props {
  prompts: PromptDefinition[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function PromptList({ prompts, selectedId, onSelect }: Props) {
  return (
    <div className="card list-panel">
      <h2>Prompt Catalog</h2>
      <div className="list-items">
        {prompts.map((prompt) => (
          <button
            key={prompt.id}
            className={selectedId === prompt.id ? 'prompt-item active' : 'prompt-item'}
            onClick={() => onSelect(prompt.id)}
          >
            <div className="prompt-name">{prompt.name}</div>
            <div className="prompt-meta">{prompt.role} • v{prompt.version}</div>
            <div className="prompt-desc">{prompt.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
