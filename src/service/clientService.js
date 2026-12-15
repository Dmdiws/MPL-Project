import bcrypt from "bcryptjs";

const pool = require('../db/db.js')

const readClients = async () => {
    const result = await pool.query('SELECT client_id, client_name, client_description  FROM clients');
    return result.rows;
}

const readClientById = async (id) => {
    const result = await pool.query('SELECT client_id, client_name, client_description FROM clients WHERE id = $1', [id]);
    return result.rows[0]
}

const postClient = async (name, password, descr = null) => {
    const result = await pool.query('SELECT * FROM clients WHERE client_name = $1', [client_name])
    if (result.rows.length !== 0) {
        return null
    }
    const hash_pswd = bcrypt.hashSync(password,10)
    const results = await pool.query(
      'INSERT INTO clients (client_name, client_pswd,client_description) VALUES ($1, $2, $3) RETURNING *',
      [name, hash_pswd, descr]
    )
    return results.rows[0]
}

const updateClientName = async (id, new_name) => {
    const result = await pool.query('SELECT client_name FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_name == new_name) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_name = $1 WHERE client_id = $2 RETURNING *',[new_name,id])
    return result.rows[0]
}

const updateClientDescription = async (id, new_dscr) => {
    const result = await pool.query('SELECT client_description FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_description == new_dscr) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_description = $1 WHERE client_id = $2 RETURNING *',[new_dscr,id])
    return result.rows[0]
}

const updateClientPassword = async (id, new_pswd) => {
    const result = await pool.query('SELECT client_pswd FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_pswd == new_pswd) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_pswd = $1 WHERE client_id = $2 RETURNING *',[new_pswd,id])
    return result.rows[0]
}

const deleteClient = async (id) => {
    const result = await pool.query('DELETE FROM clients WHERE client_id = $1 RETURNING *',[id])
    return result.rows[0]
}

export {readClients, readClientById, postClient, updateClientName, updateClientDescription, updateClientPassword, deleteClient};
