// 1. Import the express library
const express = require('express');
 const path = require('path'); // Node.js 'path' module

// 2. Create an instance of an Express application
const app = express();
 
// 3. Define the port the server will run on
const port = 3000;
 
app.use(express.static(path.join(__dirname, "public")))
// 5. Start the server and have it listen for incoming connections

app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, "/index.html"))
})

app.get('/contact', (req, res) => {
res.sendFile(path.join(__dirname, "/contact.html"))
})


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});