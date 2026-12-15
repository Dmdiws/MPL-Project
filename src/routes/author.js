import express, { json } from 'express';
require('dotenv').config();
const authorService = require('../service/authorService');

const router = express.Router();

router.get('/authors', async (req, res) => {
    try {
        const author = await authorService.readAuthors()
    } catch (error) {
        res.status(500).send(error)
    }
})

router.get('/authors/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (id <= 0) {
        return res.status(400).send('Данные некорректны')
    }
    try {
        const author = await authorService.readAuthorById(id)
        if (author) {
            res.json(author)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).send(error)
    }
})

router.post('/authors', async (req,res) => {
    const { name } = req.body
    if (!name ) {
        return res.status(400).send('Данные некорректны')
    }
    try {
        const author = await authorService.postAuthor(name)
        if (author) {
            res.json(author)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).send(error)
    }
})