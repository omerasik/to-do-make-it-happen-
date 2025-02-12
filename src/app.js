import express from 'express';
import * as path from 'path';

const port = 2000; 
const app = express();
app.use(express.static('public'));

// discribe routes
app.get('/', (req, res) => {
  //res.send('Hey Coni');
  res.sendFile(path.resolve('src', 'views', 'omer.html'));
});

app.listen(port, () => {
    console.log('Server running on port ${port}');
    });

