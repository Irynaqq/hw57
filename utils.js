import querystring from 'querystring';

const MAX_BODY_SIZE = 1024 * 1024;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendHtml(res, statusCode, html) {
  const contentLength = Buffer.byteLength(html, 'utf8');

  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': contentLength,
    'X-Content-Type-Options': 'nosniff',
  });

  res.end(html);
}

function collectRequestData(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let isRejected = false;

    req.on('data', chunk => {
      if (isRejected) {
        return;
      }

      body += chunk;

      if (Buffer.byteLength(body, 'utf8') > MAX_BODY_SIZE) {
        isRejected = true;
        const error = new Error('Payload Too Large');
        error.statusCode = 413;
        reject(error);
      }
    });

    req.on('end', () => {
      if (!isRejected) {
        resolve(body);
      }
    });

    req.on('error', error => {
      if (!isRejected) {
        reject(error);
      }
    });
  });
}

function parseFormData(body) {
  return querystring.parse(body);
}

function isValidFormData(name, email) {
  return (
    typeof name === 'string' &&
    typeof email === 'string' &&
    name.trim() !== '' &&
    email.trim() !== ''
  );
}

export {
  MAX_BODY_SIZE,
  escapeHtml,
  sendHtml,
  collectRequestData,
  parseFormData,
  isValidFormData,
};