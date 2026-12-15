import express, { json } from 'express';
require('dotenv').config();
const bookService = require('../service/bookService');

const router = express.Router();

router.get('/books', async (req, res) => {
    try {
        const book = await bookService.getBooks()
    } catch (error) {
        res.status(500).send(error)
    }
})

router.get('/books/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (id <= 0) {
        return res.status(400).send('Данные некорректны')
    }
    try {
        const book = await bookService.getBookById(id)
        if (book) {
            res.json(book)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).send(error)
    }
})

router.post('/books', async (req,res) => {
    const { name, authorID } = req.body
    if (!name || authorID <= 0) {
        return res.status(400).send('Данные некорректны')
    }
    try {
        const book = await bookService.postBook(name, authorID)
        if (book) {
            res.json(book)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).send(error)
    }


})