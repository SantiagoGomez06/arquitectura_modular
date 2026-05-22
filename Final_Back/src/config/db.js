const { Pool } = require('pg');

let instance = null;

const getPool = () => {
  if (!instance) {
    instance = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return instance;
};

module.exports = { getPool };
