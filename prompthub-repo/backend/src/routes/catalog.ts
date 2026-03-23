import { Router } from 'express';
import { getAllPrompts } from '../services/promptRepository.js';

const router = Router();

router.get('/summary', (_req, res) => {
  const prompts = getAllPrompts();
  const roles = [...new Set(prompts.map((p) => p.role))];
  const tags = [...new Set(prompts.flatMap((p) => p.tags ?? []))];

  res.json({
    totalPrompts: prompts.length,
    totalRoles: roles.length,
    totalTags: tags.length,
    approvedPrompts: prompts.filter((p) => p.status === 'approved').length
  });
});

export default router;
