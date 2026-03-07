import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import { BlugApiError, BlugClient } from '@blug-io/sdk';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

function getBlugClient(): BlugClient {
  const apiKey = process.env['BLUG_API_KEY'];
  if (!apiKey) {
    throw new Error('BLUG_API_KEY is required.');
  }

  const baseUrl = process.env['BLUG_API_BASE_URL'] || 'https://api.blug.io';
  return new BlugClient({ baseUrl, apiKey });
}

function toPage(value: string | undefined): number {
  const page = Number.parseInt(value || '1', 10);
  if (Number.isNaN(page) || page < 1) {
    return 1;
  }
  return page;
}

function handleBlugError(res: express.Response, error: unknown): void {
  if (error instanceof BlugApiError) {
    res.status(error.status).json({
      message: error.message,
      status: error.status,
      body: error.body,
    });
    return;
  }

  console.error(error);
  res.status(500).json({ message: 'Unexpected server error' });
}

app.get('/api/articles', async (req, res) => {
  try {
    const client = getBlugClient();
    const page = toPage(req.query['page'] as string | undefined);
    const response = await client.listArticles({ page });
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.get('/api/articles/:id', async (req, res) => {
  try {
    const client = getBlugClient();
    const response = await client.getArticle(req.params['id']);
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const client = getBlugClient();
    const page = toPage(req.query['page'] as string | undefined);
    const response = await client.listCategories({ page });
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.get('/api/categories/:id', async (req, res) => {
  try {
    const client = getBlugClient();
    const response = await client.getCategory(req.params['id']);
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.get('/api/tags', async (req, res) => {
  try {
    const client = getBlugClient();
    const page = toPage(req.query['page'] as string | undefined);
    const response = await client.listTags({ page });
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.get('/api/tags/:id', async (req, res) => {
  try {
    const client = getBlugClient();
    const response = await client.getTag(req.params['id']);
    res.json(response);
  } catch (error) {
    handleBlugError(res, error);
  }
});

app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
} 

export const reqHandler = createNodeRequestHandler(app);
