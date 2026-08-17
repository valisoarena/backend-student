import { StudentRepository } from '../repository/studentRepository'
import { Student } from '../models/studentModel';

export class StudentService {
  private repo = new StudentRepository();

  public async getAllStudent(): Promise<Student[]> {
    return await this.repo.findAll();
  }

  public async getOneStudent(id: number): Promise<Student | null> {
    return await this.repo.findById(id);
  }

  public async addStudent(firstName: string, lastName: string, age: number): Promise<Student | null> {
    if (firstName === "" || lastName === "" || age === null || age === undefined) {
      return null;
    }
    return await this.repo.create(firstName, lastName, age);
  }

  public async modifyStudent(id: number, firstName: string, lastName: string, age: number): Promise<Student | null> {
    if (firstName === "" || lastName === "" || age === null || age === undefined) {
      return null;
    }
    return await this.repo.update(id, firstName, lastName, age);
  }

  public async deleteStudent(id: number): Promise<boolean> {
    return await this.repo.delete(id);
  }
}