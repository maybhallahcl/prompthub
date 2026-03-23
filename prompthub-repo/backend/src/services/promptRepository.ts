import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { PromptDefinition } from '../types/prompt.js';

const promptsRoot = path.resolve(process.cwd(), '..', 'prompts');
const schemasRoot = path.resolve(process.cwd(), '..', 'schemas');

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

export function getAllPrompts(): PromptDefinition[] {
  const files = walk(promptsRoot).filter((f) => f.endsWith('.yaml'));
  return files.map((file) => yaml.load(fs.readFileSync(file, 'utf-8')) as PromptDefinition);
}

export function getPromptById(id: string): PromptDefinition | undefined {
  return getAllPrompts().find((p) => p.id === id);
}

export function getSchema(schemaName: string): unknown {
  const full = path.join(schemasRoot, schemaName);
  return JSON.parse(fs.readFileSync(full, 'utf-8'));
}
