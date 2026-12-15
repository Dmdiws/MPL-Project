import bcrypt from "bcryptjs";

const pool = require('../db/db.js')

const getClients = async () => {
    const result = await pool.query('SELECT client_id, client_name, client_description  FROM clients');
    return result.rows;
}

const getClientById = async (int) => {
    const result = await pool.query('SELECT client_id, client_name, client_description FROM clients WHERE id = $1', [id]);
    return result.rows[0]
}

const postClient = async (name, password) => {
    const hash_pswd = bcrypt.hashSync(password,10)
    const results = await pool.query(
      'INSERT INTO clients (client_name, client_pswd) VALUES ($1, $2) RETURNING *',
      [name, hash_pswd]
    )
    return results.rows[0]
}

const updateClientName = async (id, new_name) => {
    const result = await pool.query('SELECT client_name FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_name == new_name) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_name = $1 WHERE client_id = $2',[new_name,id])
    return result.rows[0]
}

const updateClientDescription = async (id, new_dscr) => {
    const result = await pool.query('SELECT client_description FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_description == new_dscr) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_description = $1 WHERE client_id = $2',[new_dscr,id])
    return result.rows[0]
}

const updateClientPswd = async (id, new_dscr) => {
    const result = await pool.query('SELECT client_description FROM clients WHERE client_id = $1',[id])
    if (result.rows[0].client_description == new_dscr) {
        return null
    }
    result = await pool.query('UPDATE clients SET client_description = $1 WHERE client_id = $2',[new_dscr,id])
    return result.rows[0]
}


export {getBooks, getBookById, postBook};
