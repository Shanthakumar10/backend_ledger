const express = require('express');

const authRouter = require('./routes/auth.routes'); 

const app = express();

APP.use(express.json());
app.use('/api/auth', authRouter);

module.exports = app;