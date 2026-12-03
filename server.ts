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

function getCliArg(name: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === `--${name}` && args[i + 1]) {
      return args[i + 1];
    }
    if (arg.startsWith(`--${name}=`)) {
      return arg.slice(name.length + 3);
    }
  }
  return undefined;
}

async function startServer() {
  const app = express();
  const cliPort = Number(getCliArg('port'));
  const port =
    Number.isFinite(cliPort) && cliPort > 0
      ? cliPort
      : Number(process.env.PORT) || 3000;
  const host = getCliArg('host') || '0.0.0.0';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ ok: false, emailed: false, error: 'Invalid request payload.' });
      return;
    }
    next(err);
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
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const viteReadyPromise = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: {
          middlewareMode: true,
          hmr: disableHmr ? false : undefined,
          watch: disableHmr ? null : undefined,
        },
        appType: 'spa',
      })
    );

    let viteMiddleware:
      | ((req: Request, res: Response, next: NextFunction) => void)
      | null = null;
    viteReadyPromise
      .then((vite) => {
        viteMiddleware = vite.middlewares;
      })
      .catch((err) => {
        console.error('[vite] Failed to start Vite middleware:', err);
      });

    app.use(async (req, res, next) => {
      try {
        if (!viteMiddleware) {
          const vite = await viteReadyPromise;
          viteMiddleware = vite.middlewares;
        }
        viteMiddleware(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, host, () => {
    console.log(`Server listening on http://${host}:${port}`);
    const timer = setTimeout(() => {
      verifySmtpConnection()
        .then((result) => {
          console.log('[mailer] Startup email check:', result);
        })
        .catch(() => {
          console.log('[mailer] Startup email check failed');
        });
    }, 500);
    timer.unref();
  });
}

startServer();
