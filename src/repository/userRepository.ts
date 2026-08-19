import { pool } from '../config/database';
import { User } from '../models/userModel';

export class UserRepository {

  public async findByEmail(email: string): Promise<User | null> {
    const resultat = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (resultat.rows.length > 0) {
      return resultat.rows[0];
    }

    return null;
  }

  public async create(
    email: string,
    password: string,
    role: string = 'USER'
  ): Promise<User> {

    const requete = `
      INSERT INTO users (email, password, role)
      VALUES ($1, $2, $3)
      RETURNING *
    `;

    const valeurs = [email, password, role];

    const resultat = await pool.query(requete, valeurs);

    return resultat.rows[0];
  }
}