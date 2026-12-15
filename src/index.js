const express = require('express');
require('dotenv').config();

const authorsRouter = require('./routes/author');
const booksRouter = require('./routes/book');
const clientsRouter = require('./routes/client');
const statisticsRouter = require('./routes/statistics');
const app = express()
app.use(express.json())
const port = process.env.PORT

app.use('/authors', authorsRouter);
app.use('/books', booksRouter);
app.use('/clients', clientsRouter);
app.use('/statistics', statisticsRouter);


app.listen(port, () => {
  console.log(`App running on port ${port}.`)
})