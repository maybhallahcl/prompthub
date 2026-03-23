import { Router } from 'express';
import Ajv from 'ajv';
import { getAllPrompts, getPromptById, getSchema } from '../services/promptRepository.js';

const router = Router();
const ajv = new Ajv();

router.get('/', (req, res) => {
  const { role, tag, search } = req.query;
  let prompts = getAllPrompts();

  if (role && typeof role === 'string') {
    prompts = prompts.filter((p) => p.role.toLowerCase() === role.toLowerCase());
  }
  if (tag && typeof tag === 'string') {
    prompts = prompts.filter((p) => p.tags?.includes(tag));
  }
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    prompts = prompts.filter((p) =>
      [p.name, p.description, p.role, ...(p.tags ?? [])].join(' ').toLowerCase().includes(q)
    );
  }

  res.json(prompts);
});

router.get('/:id', (req, res) => {
  const prompt = getPromptById(req.params.id);
  if (!prompt) return res.status(404).json({ message: 'Prompt not found' });
  res.json(prompt);
});

router.post('/validate', (req, res) => {
  const { promptId, payload } = req.body as { promptId: string; payload: unknown };
  const prompt = getPromptById(promptId);
  if (!prompt?.input_schema) return res.status(404).json({ message: 'Input schema not found' });

  const schema = getSchema(prompt.input_schema);
  const validate = ajv.compile(schema);
  const valid = validate(payload);
  res.json({ valid, errors: validate.errors ?? [] });
});

export default router;
