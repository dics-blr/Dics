import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleCareerApply,
  handleEnquiry,
  handleHealth,
} from './server/handlers.mjs';
import { verifySmtpConnection } from './server/mailerCore.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ ok: false, emailed: false, error: 'Invalid request payload.' });
      return;
    }
    next(err);
  });

  verifySmtpConnection()
    .then((result) => {
      console.log('[mailer] Startup email check:', result);
    })
    .catch(() => {
      console.log('[mailer] Startup email check failed');
    });

  app.get('/api/health', handleHealth);
  app.post('/api/enquiry', handleEnquiry);
  app.post('/api/careers/apply', handleCareerApply);

  app.use('/api', (_req, res) => {
    res.status(404).json({
      ok: false,
      emailed: false,
      error: 'API endpoint not found.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
