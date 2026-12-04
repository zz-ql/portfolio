const express = require('express');
const path = require('path');

const app = express();
const hostname = '0.0.0.0';
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const clientController = require('./controllers/get_html/server_html.js');
console.log('clientController type:', typeof clientController);
app.use('/', clientController);

app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});