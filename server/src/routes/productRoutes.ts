import { Router } from 'express';
import type { ProductController } from '../controllers/productController.js';
export function productRoutes(controller: ProductController) {
  const router = Router();
  router.get('/featured',controller.featured);
  router.get('/categories',controller.categories);
  router.get('/categories/:category',controller.byCategory);
  router.get('/',controller.list);
  router.get('/:id',controller.byId);
  return router;
}
