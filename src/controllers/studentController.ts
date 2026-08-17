import { Request, Response } from 'express';
import { StudentService } from '../service/studentService';

export class StudentController {
  private service = new StudentService();

  public async takeAll(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.service.getAllStudent();
      res.status(200).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }

  public async takeById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(String(req.params.id));

      if (isNaN(id)) {
        res.status(400).json({ message: "Id invalide" });
        return;
      }

      const studentFind = await this.service.getOneStudent(id);

      if (studentFind === null) {
        res.status(404).json({ message: "Student not found" });
      } else {
        res.status(200).json(studentFind);
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }

  public async createNew(req: Request, res: Response): Promise<void> {
    try {
      const firstName = req.body.firstName;
      const lastName = req.body.lastName;
      const age = req.body.age;

      if (!firstName || !lastName || age === undefined) {
        res.status(400).json({ message: "Erreur : fill in the field" });
        return;
      }

      const create = await this.service.addStudent(firstName, lastName, age);
      res.status(201).json(create);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }

  public async modify(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(String(req.params.id));
      const firstName = req.body.firstName;
      const lastName = req.body.lastName;
      const age = req.body.age;

      if (isNaN(id)) {
        res.status(400).json({ message: "Id invalide" });
        return;
      }

      if (!firstName || !lastName || age === undefined) {
        res.status(400).json({ message: "Error : fill in the field" });
        return;
      }

      const resultat = await this.service.modifyStudent(id, firstName, lastName, age);

      if (resultat === null) {
        res.status(404).json({ message: "Student not found" });
      } else {
        res.status(200).json(resultat);
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }

  public async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(String(req.params.id));

      if (isNaN(id)) {
        res.status(400).json({ message: "Id invalide" });
        return;
      }

      const verify = await this.service.deleteStudent(id);

      if (verify === true) {
        res.status(200).json({ message: "Student is delete" });
      } else {
        res.status(404).json({ message: "Student not found" });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }
}