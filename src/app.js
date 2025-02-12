import express from 'express';

const port = 2000; 
const app = express();

// discribe routes
app.get('/', (req, res) => {
  res.send('Hey Coni');
})

app.listen(port, () => {
    console.log("Server running on port ${port}");
    });