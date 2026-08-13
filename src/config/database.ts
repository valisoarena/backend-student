import { Pool } from 'pg';

// On configure la passerelle vers votre PostgreSQL
export const pool = new Pool({
  user: 'valisoa',
  host: 'localhost',
  database: 'student_endpoint',
  password: 'Rakotomalala10',
  port: 5432,
});

pool.connect((error) => {
  if (error) {
    console.log("❌ Error of connexion Postgres : " + error.message);
  } else {
    console.log("✅ the connection is effected");
  }
});
