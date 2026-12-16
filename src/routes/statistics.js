const express = require('express');

const statisticsService = require('../service/statisticsService');

const router = express.Router();

router.get('/:id', async (req, res) => {
    const statistic_id = parseInt(req.params.id);
    if (statistic_id <= 0 || !Number.isInteger(statistic_id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const statistics = await statisticsService.readStatisticById(statistic_id)
        if (statistics) {
            res.json(statistics)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.post('/', async (req,res) => {
    const { client_id, book_id, mark } = req.body
    const new_mark = mark || null
    if (client_id <= 0 || book_id <= 0 || !(new_mark !== null && typeof new_mark === 'string')) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const statistic = await statisticsService.postStatistic(client_id, book_id, new_mark.trim() || null)
        if (statistic) {
            res.json(statistic)
        }
    } catch (error) {
        if (error.code === '23505') res.status(409).json({error:'Statistic has already been created'})
        else res.status(500).json({error: 'Server error'})
    }
})

router.put('/', async (req,res) => {
    const { current_status, client_id, book_id, mark } = req.body
    const new_mark = mark || null
    const states = ['Прочитано', 'Брошено', 'В процессе']
    if (!states.includes(current_status) || client_id <= 0 || book_id <= 0 || !(new_mark !== null && typeof new_mark === 'string')) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const statistic = await statisticsService.updateStatistic(client_id,current_status,book_id,new_mark.trim() || null)
        if (statistic) {
            res.json(statistic)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.delete('/', async (req,res) => {
    const statistic_id = parseInt(req.params.id);
    if (statistic_id <= 0 || !Number.isInteger(id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const statistic = await statisticsService.deleteStatistic(statistic_id)
        if (statistic == 1) {
            res.json({data: 'Successfully deleted'})
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

module.exports = router