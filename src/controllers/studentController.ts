import { Request, Response } from 'express';
import { StudentService } from '../service/studentService';

export class StudentController {
  private service = new StudentService();

  public takeAll(req: Request, res: Response): void {
    const result = this.service.getAllStudent();
    res.status(200).json(result);
  }

  public takeById(req: Request, res: Response): void {
    const id = parseInt(String(req.params.id));
    const studentFind = this.service.getOneStudent(id);

    if (studentFind === null) {
      res.status(404).json({ message: "Student not found" });
    } else {
      res.status(200).json(studentFind);
    }
  }

  public createNew(req: Request, res: Response): void {
    const id = req.body.id;
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const age = req.body.age;

    const create = this.service.addStudent( firstName, lastName, age);

    if (create === null) {
      res.status(400).json({ message: "Erreur :fill in the field" });
    } else {
      res.status(201).json(create);
    }
  }

  public modify(req: Request, res: Response): void {
    const id = parseInt(String(req.params.id));
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const age = req.body.age;

    const resultat = this.service.modifyStudent(id, firstName, lastName, age);

    if (resultat === null) {
      res.status(400).json({ message: "Error : fill in the field or student not found " });
    } else {
      res.status(200).json(resultat);
    }
  }

  public delete(req: Request, res: Response): void {
    const id = parseInt(String(req.params.id));
    const verify = this.service.deleteStudent(id);

    if (verify === true) {
      res.status(200).json({ message: "Student is delete" });
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  }
}