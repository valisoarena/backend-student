import { pool } from '../config/database';
import { Student } from "../models/studentModel";

export class StudentRepository {

  public async findAll(): Promise<Student[]> {
    const resultat = await pool.query('SELECT * FROM students ORDER BY id ASC');
    return resultat.rows;
  }

  // 2. Chercher un étudiant par son ID
  public async findById(id: number): Promise<Student | null> {
    const resultat = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    if (resultat.rows.length > 0) {
      return resultat.rows[0];
    }
    return null;
  }

  public async create(firstName: string, lastName: string, age: number): Promise<Student> {
    const requete = 'INSERT INTO students ("firstName", "lastName", age) VALUES ($1, $2, $3) RETURNING *';
    const valeurs = [firstName, lastName, age];

    const resultat = await pool.query(requete, valeurs);
    return resultat.rows[0];
  }

  public async update(id: number, firstName: string, lastName: string, age: number): Promise<Student | null> {
    const requete = 'UPDATE students SET "firstName" = $1, "lastName" = $2, age = $3 WHERE id = $4 RETURNING *';
    const valeurs = [firstName, lastName, age, id];

    const resultat = await pool.query(requete, valeurs);
    if (resultat.rows.length > 0) {
      return resultat.rows[0];
    }
    return null;
  }

  // 5. Supprimer un étudiant
  public async delete(idDelete: number): Promise<boolean> {
    const resultat = await pool.query('DELETE FROM students WHERE id = $1', [idDelete]);
    if (resultat.rowCount !== null && resultat.rowCount > 0) {
      return true;
    }
    return false;
  }
}
