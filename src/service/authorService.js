const pool = require('../db/db.js')

const readAuthors = async () => {
    const result = await pool.query('SELECT * FROM authors');
    return result.rows;
}

const readAuthorById = async (id) => {
    const result = await pool.query('SELECT * FROM authors WHERE author_id = $1', [id]);
    return result.rows[0]
}

const postAuthor = async (name) => {
    const results = await pool.query(
      'INSERT INTO authors (author_name) VALUES ($1) RETURNING *',
      [name]
    )
    return results.rows[0]
}


module.exports = {readAuthors, readAuthorById, postAuthor};