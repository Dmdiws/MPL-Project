const pool = require('../db/db.js')

const readBooks = async () => {
    const result = await pool.query('SELECT * FROM books');
    return result.rows;
}

const readBookById = async (id) => {
    const result = await pool.query('SELECT * FROM books WHERE book_id = $1', [id]);
    return result.rows[0]
}

const postBook = async (name, author) => {
    const results = await pool.query(
      'INSERT INTO books (book_name, author_id) VALUES ($1, $2) RETURNING *',
      [name, author]
    )
    return results.rows[0]
}


module.exports = {readBooks, readBookById, postBook};