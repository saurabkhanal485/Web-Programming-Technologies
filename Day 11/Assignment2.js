const http = require('http');
const url = require('url');

const todos = [
  { id: 1, title: 'Buy groceries', status: 'pending' },
  { id: 2, title: 'Clean the house', status: 'completed' },
  { id: 3, title: 'Finish homework', status: 'pending' }
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method.toLowerCase();

  res.setHeader('Content-Type', 'application/json');

  if (method === 'get' && path === '/todos') {
    res.statusCode = 200;
    res.end(JSON.stringify(todos));
  } else if (method === 'get' && path.startsWith('/todos/')) {
    const id = parseInt(path.split('/')[2]);
    const todo = todos.find(t => t.id === id);

    if (todo) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html');
      res.end(`<h1>Todo Item</h1><p><strong>Title:</strong> ${todo.title}</p><p><strong>Status:</strong> ${todo.status}</p>`);
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Todo not found' }));
    }
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

const PORT = 8000;
server.listen(PORT, 'localhost', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
