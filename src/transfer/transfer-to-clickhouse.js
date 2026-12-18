require('dotenv').config();

const pool = require('../db/db.js')
const client = require('../db/clickhouse.js')

const unitePGTables = async () => {
    const result = await pool.query(`
  SELECT
    c.client_name,
    b.book_name,
    a.author_name,
    s.current_status,
    s.started_at,
    s.ended_at,
    c.registered_at
  FROM statistics s
  JOIN clients c ON c.client_id = s.client_id
  JOIN books b   ON b.book_id   = s.book_id
  JOIN authors a ON a.author_id = b.author_id
`);
    return result.rows;
}

const transform = (rows) => {
    const transformedData = rows.map(row => ({
        client: row.client_name,
        book: row.book_name,
        author: row.author_name,
        status: row.current_status,
        duration: (row.ended_at !== null ? (row.ended_at - row.started_at) : (Date.now() - row.started_at)) / 86400000,
        registrated_for: (Date.now() - row.registered_at) / 86400000
    }))
    return transformedData
}

const insert = async (data) => {
    await client.command({query: 'TRUNICATE TABLE statistics_analysis'})

    if (data.length === 0) return;

    await client.insert({
        table: 'statistics_analysis',
        values: data,
        format: 'JSONEachRow',
    });
}

const run = async () => {
    try {
        const rows = unitePGTables
        const data = transform(rows)
        await insert(data)
    } catch (error) {
        console.log(error)
    }
}

run()



