import {
  escapeHtml,
  sendHtml,
  collectRequestData,
  parseFormData,
  isValidFormData,
} from './utils.js';

import {
  createPage,
  createSubmitPage,
  createErrorPage,
} from './html.js';

async function handleRoutes(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/') {
    const html = createPage('Home', 'Home', 'Welcome to the Home Page');
    return sendHtml(res, 200, html);
  }

  if (req.method === 'GET' && pathname === '/about') {
    const html = createPage('About', 'About', 'Learn more about us');
    return sendHtml(res, 200, html);
  }

  if (req.method === 'GET' && pathname === '/contact') {
    const html = createPage('Contact', 'Contact', 'Get in touch');
    return sendHtml(res, 200, html);
  }

  if (req.method === 'POST' && pathname === '/submit') {
    try {
      const body = await collectRequestData(req);
      const parsedData = parseFormData(body);

      const name = parsedData.name;
      const email = parsedData.email;

      if (!isValidFormData(name, email)) {
        const html = createErrorPage('400 Bad Request', 'Invalid form data');
        return sendHtml(res, 400, html);
      }

      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());

      const html = createSubmitPage(safeName, safeEmail);
      return sendHtml(res, 200, html);
    } catch (error) {
      if (error.statusCode === 413 || error.message === 'Payload Too Large') {
        const html = createErrorPage('413 Payload Too Large', 'Payload Too Large');
        return sendHtml(res, 413, html);
      }

      const html = createErrorPage('500 Internal Server Error', 'Server Error');
      return sendHtml(res, 500, html);
    }
  }

  const html = createErrorPage('404 Not Found', 'Page Not Found');
  return sendHtml(res, 404, html);
}

export { handleRoutes };