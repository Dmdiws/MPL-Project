const express = require('express');

const authorService = require('../service/authorService');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const authors = await authorService.readAuthors()
        if (authors) {
            res.json(authors)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.get('/:id', async (req, res) => {
    const author_id = parseInt(req.params.id);
    if (author_id < 0) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const author = await authorService.readAuthorById(author_id)
        if (author) {
            res.json(author)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.post('/', async (req,res) => {
    const { author_name } = req.body
    if (!author_name ) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const author = await authorService.postAuthor(author_name)
        if (author) {
            res.json(author)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({error: 'Server error'})
    }
})

module.exports = router