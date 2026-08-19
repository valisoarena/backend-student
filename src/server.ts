import express from 'express';
import { StudentController } from './controllers/studentController';
import { AuthController } from './controllers/authController';
import { authMiddleware } from './middleware/authMiddleware';
import { adminMiddleware } from './middleware/roleMiddleware';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

const myController = new StudentController();
const authController = new AuthController();

app.post('/register', (req, res) => authController.register(req, res));
app.post('/login', (req, res) => authController.login(req, res));

app.get(
  '/studentList',
  authMiddleware,
  (req, res) => myController.takeAll(req, res)
);

app.post(
  '/studentList',
  authMiddleware,
  adminMiddleware,
  (req, res) => myController.createNew(req, res)
);

app.put(
  '/studentList/:id',
  authMiddleware,
  adminMiddleware,
  (req, res) => myController.modify(req, res)
);

app.delete(
  '/studentList/:id',
  authMiddleware,
  adminMiddleware,
  (req, res) => myController.delete(req, res)
);

app.get(
  '/studentList/:id',
  authMiddleware,
  (req, res) => myController.takeAll(req, res)
)

app.post('/studentList', (req, res) => myController.createNew(req, res));
app.put('/studentList/:id', (req, res) => myController.modify(req, res));
app.delete('/studentList/:id', (req, res) => myController.delete(req, res));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});