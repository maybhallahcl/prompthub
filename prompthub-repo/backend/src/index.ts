import express from 'express';
import cors from 'cors';
import promptsRouter from './routes/prompts.js';
import catalogRouter from './routes/catalog.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/prompts', promptsRouter);
app.use('/api/catalog', catalogRouter);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`PromptHub API listening on ${port}`);
});
