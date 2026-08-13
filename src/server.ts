import express from 'express';
import { StudentController } from './controllers/studentController';

const app = express();
app.use(express.json());

const myControleur = new StudentController();
app.get('/studentList', (req, res) => myControleur.takeAll(req, res));
app.get('/studentList/:id', (req, res) => myControleur.takeById(req, res));
app.post('/studentList', (req, res) => myControleur.createNew(req, res));
app.put('/studentList/:id', (req, res) => myControleur.modify(req, res));
app.delete('/studentList/:id', (req, res) => myControleur.delete(req, res));

app.listen(3000, () => {
  console.log(' start up with: http://localhost:3000/studentList');
});