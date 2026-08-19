import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware';

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {

  if (req.user?.role !== 'ADMIN') {
    res.status(403).json({
      message: 'Accès refusé : ADMIN uniquement'
    });
    return;
  }

  next();
};