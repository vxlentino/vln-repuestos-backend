import { Router } from 'express';
import { createSale, getAllSales } from '../controllers/sale.controllers.js';

const router = Router();

router.get('/', getAllSales);
router.post('/', createSale);

export default router;