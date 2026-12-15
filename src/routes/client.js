const express = require('express');

const clientService = require('../service/clientService');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const clients = await clientService.readClients()
        if (clients) {
            res.json(clients)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.get('/:id', async (req, res) => {
    const client_id = parseInt(req.params.id);
    if (id <= 0 || !Number.isInteger(id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const client = await clientService.readClientById(client_id)
        if (client) {
            res.json(client)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.post('/', async (req,res) => {
    const { cliend_name, client_pswd, client_description } = req.body
    const description = client_description || null;
    if (!name ) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const client = await clientService.postClient(cliend_name,client_pswd,description)
        if (client) {
            res.json(client)
        } else {
            res.status(409).json({error: 'Conflict'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.put('/:id', async (req,res) => {
    const client_id = parseInt(req.params.id);
    const { client_name, client_description} = req.body
    const description = client_description || null;
    if (!client_name || client_id <= 0 || !Number.isInteger(client_id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const client = await clientService.updateClientNameDescr(client_id, client_name.trim(), description)
        if (client) {
            res.json(client)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.put('/:id/password', async (req,res) => {
    const client_id = parseInt(req.params.id);
    const { client_pswd } = req.body
    if (id <= 0 || !Number.isInteger(client_id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const client = await clientService.updateClientPassword(client_id, client_pswd)
        if (client) {
            res.json(client)
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

router.delete('/', async (req,res) => {
    const client_id = parseInt(req.params.id);
    if (client_id <= 0 || !Number.isInteger(client_id)) {
        return res.status(400).json({error: 'Invalid data'})
    }
    try {
        const client = await clientService.deleteClient(client_id)
        if (client == 1) {
            res.json({data: 'Successfully deleted'})
        } else {
            res.status(404).json({data: 'Not found'})
        }
    } catch (error) {
        res.status(500).json({error: 'Server error'})
    }
})

module.exports = router