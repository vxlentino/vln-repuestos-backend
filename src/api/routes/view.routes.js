import { Router } from 'express';
import { requireLogin } from '../middlewares/middlewares.js';
import {
    renderLogin,
    handleLogin,
    handleLogout,
    renderDashboard,
    renderAlta,
    renderEditar
} from '../controllers/view.controllers.js';

const router = Router();

router.get('/', (req, res) => res.redirect('/login'));
router.get('/login', renderLogin);
router.post('/login', handleLogin);
router.get('/logout', handleLogout);
router.get('/dashboard', requireLogin, renderDashboard);
router.get('/alta', requireLogin, renderAlta);
router.get('/editar/:id', requireLogin, renderEditar);

export default router;