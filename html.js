function createPage(title, heading, description) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
</head>
<body>
  <h1>${heading}</h1>
  <p>${description}</p>
</body>
</html>`;
}

function createSubmitPage(name, email) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Form Submitted</title>
</head>
<body>
  <h1>Form Submitted</h1>
  <p>Name: ${name}</p>
  <p>Email: ${email}</p>
</body>
</html>`;
}

function createErrorPage(title, message) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
</head>
<body>
  <h1>${title}</h1>
  <p>${message}</p>
</body>
</html>`;
}

export { createPage, createSubmitPage, createErrorPage };