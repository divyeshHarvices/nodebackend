const express = require('express');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 2000;


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Twitter endpoint')
})

app.get('/login', (req, res) => {
    res.send(`<h1>Please login at login page</h1>`)
})

app.get('/youtube', (req, res) => {
    res.send('<h2>Youtube endpoint</h2>')
})

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)    
})
