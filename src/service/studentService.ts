import { StudentRepository } from '../repository/studentRepository'
import { Student } from '../models/studentModel';

export class StudentService {
  private repo = new StudentRepository();

  public getAllStudent(): Student[] {
    return this.repo.findAll();
  }

  public getOneStudent(id: number): Student | null {
    return this.repo.findById(id);
  }

  public addStudent(firstName: string, lastName: string, age: number): Student | null {
    if (firstName === "" || lastName === "" || age === null) {
      return null;
    }
    return this.repo.create(firstName, lastName, age);
  }

  public modifyStudent(id: number, firstName: string, lastName: string, age: number): Student | null {
    if (firstName === "" || lastName === "" || age === null) {
      return null;
    }

    return this.repo.update(id, firstName, lastName, age);
  }

  public deleteStudent(id: number): boolean {
    return this.repo.delete(id);
  }
}
