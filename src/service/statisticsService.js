const pool = require('../db/db.js')

const readStatisticById = async (id) => {
    const result = await pool.query('SELECT * FROM statistics WHERE id = $1', [id]);
    return result.rows[0]
}

const postStatistic = async (client_id,book_id, mark = null) => {
    const result = await pool.query('SELECT * FROM statistics WHERE client_id = $1 AND book_id = $2', [client_id, book_id])
    if (result.rows.length !== 0) {
        return null
    }
    results = await pool.query(
      'INSERT INTO statistics (client_id,book_id,mark) VALUES ($1, $2, $3) RETURNING *',
      [client_id,book_id,mark]
    )
    return results.rows[0]
}

const updateStatisticStatus = async (id, new_status, book_id) => {
    const result = await pool.query('SELECT current_status FROM statistics WHERE client_id = $1 AND book_id = $2',[id,book_id])
    if (result.rows[0].current_status == new_status) {
        return null
    }
    if (result.rows[0].current_status === 'Прочитано') {
        result = await pool.query('UPDATE statistics SET current_status = $1, ended_at = NOW() WHERE client_id = $2 AND book_id = $3 RETURNING *',[new_status,id,book_id])
    } else {
        result = await pool.query('UPDATE statistics SET current_status = $1 WHERE client_id = $2 AND book_id = $3 RETURNING *',[new_status,id, book_id])
    }
    return result.rows[0]
}

const updateStatisticMark = async (id, new_mark) => {
    const result = await pool.query('UPDATE statistics SET mark = $1 WHERE client_id = $2',[new_mark,id])
    return result.rows[0]
}

const deleteStatistic = async (id, book_id) => {
    const result = await pool.query('DELETE FROM statistics WHERE client_id = $1 AND book_id = $2 RETURNING *',[id, book_id])
    return result.rows[0]
}

export {readStatisticById, postStatistic, updateStatisticStatus, updateStatisticMark, deleteStatistic};
