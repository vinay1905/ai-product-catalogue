import { Router } from 'express';
import type { EnquiryController } from '../controllers/enquiryController.js';
export function enquiryRoutes(controller: EnquiryController) {
  const router = Router();
  router.post('/',controller.submit);
  return router;
}
