const { createClient } = require('@clickhouse/client');
require('dotenv').config();

const client = createClient({
  url: `http://${process.env.CH_HOST}:${process.env.CH_PORT}`,
  username: process.env.CH_USER,
  password: process.env.CH_PASSWORD,
  database: process.env.CH_NAME,
});

module.exports = client;