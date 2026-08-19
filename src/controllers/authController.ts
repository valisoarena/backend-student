import { Request, Response } from 'express';
import { AuthService } from '../service/authService';

export class AuthController {

  private service = new AuthService();

  public async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({
          message: "Email et mot de passe obligatoires"
        });
        return;
      }

      const user = await this.service.register(email, password);

      res.status(201).json({
        message: "Utilisateur créé avec succès",
        user
      });

    } catch (error) {
      console.error(error);

      if (error instanceof Error && error.message === "Email déjà utilisé") {
        res.status(409).json({
          message: error.message
        });
        return;
      }

      res.status(500).json({
        message: "Erreur serveur"
      });
    }
  }

  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({
          message: "Email et mot de passe obligatoires"
        });
        return;
      }

      const result = await this.service.login(email, password);

      res.status(200).json(result);

    } catch (error) {
      console.error(error);

      if (
        error instanceof Error &&
        error.message === "Email ou mot de passe incorrect"
      ) {
        res.status(401).json({
          message: error.message
        });
        return;
      }

      res.status(500).json({
        message: "Erreur serveur"
      });
    }
  }
}