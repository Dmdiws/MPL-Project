const express = require('express');

const bookService = require('../service/bookService');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const books = await bookService.readBooks()
        if (books) {
            res.json(books)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.get('/:id', async (req, res) => {
    const book_id = parseInt(req.params.id);
    if (book_id <= 0 || !Number.isInteger(book_id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const book = await bookService.readBookById(book_id)
        if (book) {
            res.json(book)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.post('/', async (req,res) => {
    const { book_name, author_id } = req.body
    if (!book_name || !Number.isInteger(author_id) || author_id <= 0) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const book = await bookService.postBook(book_name, author_id)
        if (book) {
            res.json(book)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

module.exports = router