import express from 'express';
import * as path from 'path';
 
const port = 3000;
const app = express();
 
app.use(express.static('public'));
 
app.get('/', (req, res) => {
  res.sendFile(path.resolve('src', 'views', 'index.html'));
});
 
app.get('/login', (req, res) => {
  res.sendFile(path.resolve('src', 'views', 'login.html'));
});
 
app.listen(port, () => {
  console.log('Server running on http://localhost:' + port);
});
 