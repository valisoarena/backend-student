import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      message: 'Token manquant'
    });
    return;
  }

  const parts = authHeader.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    res.status(401).json({
      message: 'Format du token invalide'
    });
    return;
  }

  const token = parts[1];

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    res.status(500).json({
      message: 'JWT_SECRET non défini'
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (typeof decoded === 'string') {
      res.status(401).json({
        message: 'Token invalide'
      });
      return;
    }

    req.user = {
      id: decoded.id as number,
      email: decoded.email as string,
      role: decoded.role as string
    };

    next();

  } catch (error) {
    res.status(401).json({
      message: 'Token invalide ou expiré'
    });
  }
};