import { Pool } from 'pg';

export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

pool.connect((error) => {
  if (error) {
    console.log(" Error of connexion Postgres : " + error.message);
  } else {
    console.log("the connection is effected");
  }
});
