import { useEffect, useMemo, useState } from 'react';
import { fetchPrompt, fetchPrompts, fetchSummary, PromptDefinition } from './lib/api';
import { StatCard } from './components/StatCard';
import { PromptList } from './components/PromptList';
import { PromptDetails } from './components/PromptDetails';

const roles = ['', 'PM', 'Developer', 'QA', 'DevOps', 'Workflow'];

export default function App() {
  const [summary, setSummary] = useState({ totalPrompts: 0, totalRoles: 0, totalTags: 0, approvedPrompts: 0 });
  const [prompts, setPrompts] = useState<PromptDefinition[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptDefinition | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<string>('');
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSummary().then(setSummary);
  }, []);

  useEffect(() => {
    fetchPrompts(role || undefined, search || undefined).then((data) => {
      setPrompts(data);
      if (data.length && !selectedId) {
        setSelectedId(data[0].id);
      }
    });
  }, [role, search, selectedId]);

  useEffect(() => {
    if (selectedId) {
      fetchPrompt(selectedId).then(setSelectedPrompt);
    }
  }, [selectedId]);

  const title = useMemo(() => 'PromptHub - Internal Prompt Catalog', []);

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <h1>{title}</h1>
          <p>Role-based prompt catalogs, reusable prompt chains, and schema-backed definitions.</p>
        </div>
        <div className="toolbar">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts"
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            {roles.map((r) => (
              <option key={r} value={r}>{r || 'All roles'}</option>
            ))}
          </select>
        </div>
      </header>

      <section className="stats-grid">
        <StatCard label="Prompts" value={summary.totalPrompts} />
        <StatCard label="Roles" value={summary.totalRoles} />
        <StatCard label="Tags" value={summary.totalTags} />
        <StatCard label="Approved" value={summary.approvedPrompts} />
      </section>

      <main className="content-grid">
        <PromptList prompts={prompts} selectedId={selectedId} onSelect={setSelectedId} />
        <PromptDetails prompt={selectedPrompt} />
      </main>
    </div>
  );
}
