const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const { info } = require('./controllers/info.controller');
const contactsRouter = require('./routes/contacts.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/').get(info).all(methodNotAllowed(['GET']));
app.use('/api/contacts', contactsRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;