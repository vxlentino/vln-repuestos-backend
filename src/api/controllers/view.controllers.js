import bcrypt from 'bcrypt';
import userModels from '../models/user.models.js';
import productModels from '../models/product.models.js';

export const renderLogin = (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    res.render('login', { title: 'Login Admin - VLNRepuestos', error: null });
};

export const handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render('login', {
                title: 'Login Admin - VLNRepuestos',
                error: 'Completá correo y contraseña.'
            });
        }

        const [rows] = await userModels.selectUserByEmail(email);
        if (rows.length === 0) {
            return res.render('login', {
                title: 'Login Admin - VLNRepuestos',
                error: 'Credenciales incorrectas.'
            });
        }

        const user = rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.render('login', {
                title: 'Login Admin - VLNRepuestos',
                error: 'Credenciales incorrectas.'
            });
        }

        // Guardamos los datos básicos en la sesión (nunca la contraseña)
        req.session.user = {
            id: user.id,
            nombre: user.nombre,
            email: user.email
        };

        res.redirect('/dashboard');
    } catch (error) {
        console.error('Error en login:', error);
        res.render('login', {
            title: 'Login Admin - VLNRepuestos',
            error: 'Error interno al iniciar sesión.'
        });
    }
};

export const handleLogout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};

export const renderDashboard = async (req, res) => {
    try {
        const [productos] = await productModels.selectAllProducts(false);
        const repuestos = productos.filter(p => p.categoria === 'repuestos');
        const accesorios = productos.filter(p => p.categoria === 'accesorios');

        res.render('dashboard', {
            title: 'Dashboard - VLNRepuestos',
            user: req.session.user,
            repuestos,
            accesorios
        });
    } catch (error) {
        console.error('Error al cargar dashboard:', error);
        res.status(500).send('Error al cargar el panel de administración');
    }
};

export const renderAlta = (req, res) => {
    res.render('alta', {
        title: 'Agregar Producto - VLNRepuestos',
        user: req.session.user
    });
};

export const renderEditar = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await productModels.selectProductById(id);

        if (rows.length === 0) {
            return res.redirect('/dashboard');
        }

        res.render('editar', {
            title: 'Modificar Producto - VLNRepuestos',
            user: req.session.user,
            producto: rows[0]
        });
    } catch (error) {
        console.error('Error al cargar producto para editar:', error);
        res.redirect('/dashboard');
    }
};