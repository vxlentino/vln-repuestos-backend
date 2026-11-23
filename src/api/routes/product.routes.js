import { Router } from 'express';
import { validateId, validateProductData } from '../middlewares/middlewares.js';
import {
    getAllProducts,
    getProductById,
    createProduct,
    modifyProduct,
    deactivateProduct,
    activateProduct
} from '../controllers/product.controllers.js';

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', validateId, getProductById);
router.post('/', validateProductData, createProduct);
router.put('/:id', validateId, validateProductData, modifyProduct);
router.delete('/:id', validateId, deactivateProduct);
router.patch('/:id/activate', validateId, activateProduct);

export default router;