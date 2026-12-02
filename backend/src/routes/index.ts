import { Router } from 'express';
import { papersRoutes } from './papers.js';
import authRoutes from './auth.js';

export default function routes(): Router {
  const router = Router();
  
  router.use('/auth', authRoutes);
  papersRoutes(router);
  
  return router;
}