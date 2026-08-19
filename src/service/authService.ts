import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repository/userRepository';

export class AuthService {
  private repo = new UserRepository();

  public async register(email: string, password: string) {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.repo.findByEmail(email);

    if (existingUser) {
      return null;
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const user = await this.repo.create(
      email,
      hashedPassword,
      'USER'
    );

    return {
      id: user.id,
      email: user.email,
      role: user.role
    };
  }

  public async login(email: string, password: string) {
    // Chercher l'utilisateur
    const user = await this.repo.findByEmail(email);

    if (!user) {
      return null;
    }

    // Vérifier le mot de passe
    const passwordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordCorrect) {
      return null;
    }

    // Récupérer la clé secrète
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET non défini');
    }

    // Générer le JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      secret,
      {
        expiresIn: '1h'
      }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    };
  }
}