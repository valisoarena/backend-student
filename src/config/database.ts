import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config(); 

export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10),
});


pool.connect((error) => {
  if (error) {
    console.log(" Error of connexion Postgres : " + error.message);
  } else {
    console.log("the connection is effected");
  }
});
