import http from 'http';
import { URL } from 'url';
import { handleRoutes } from './routes.js';
import { sendHtml } from './utils.js';
import { createErrorPage } from './html.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  try {
    const currentUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = currentUrl.pathname;

    await handleRoutes(req, res, pathname);
  } catch (error) {
    const html = createErrorPage('500 Internal Server Error', 'Server Error');
    sendHtml(res, 500, html);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});