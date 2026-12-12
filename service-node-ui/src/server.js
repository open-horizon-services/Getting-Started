const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/api/services', (req, res) => {
  res.json([
    { name: 'node-ui', status: 'running', port: 3000 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Node UI listening on port ${PORT}`);
});

module.exports = app;
