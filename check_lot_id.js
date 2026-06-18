const mysql = require('mysql2/promise');
require('dotenv').config();

async function run() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'app_aquanova_bd',
  });
  
  try {
    const [lots] = await pool.query("SELECT id, number FROM lots WHERE id = '1957f97a-a080-4142-9c79-986cc555c2a2'");
    console.log("Lot match by exact ID:", lots);
    
    const [anyLots] = await pool.query("SELECT id, number FROM lots LIMIT 5");
    console.log("Sample lots from database:", anyLots);
  } catch(err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

run();
