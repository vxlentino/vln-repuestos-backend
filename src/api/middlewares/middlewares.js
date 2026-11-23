// Valida que el :id de la URL sea un número válido
export const validateId = (req, res, next) => {
    const { id } = req.params;
    if (!id || isNaN(Number(id))) {
        return res.status(400).json({ message: 'El ID debe ser un número válido' });
    }
    req.id = parseInt(id, 10);
    next(); // Todo OK, pasa al controlador
};

// Valida los datos al crear o modificar un producto
export const validateProductData = (req, res, next) => {
    const { nombre, imagen, categoria, precio } = req.body;
    const categoriasValidas = ['repuestos', 'accesorios'];

    if (!nombre || !imagen || !categoria || precio === undefined) {
        return res.status(400).json({ message: 'Faltan campos obligatorios (nombre, imagen, categoria, precio)' });
    }

    if (!categoriasValidas.includes(categoria.toLowerCase())) {
        return res.status(400).json({ message: 'Categoría inválida. Debe ser "repuestos" o "accesorios"' });
    }

    if (isNaN(Number(precio)) || Number(precio) <= 0) {
        return res.status(400).json({ message: 'El precio debe ser un número mayor a 0' });
    }

    next();
};

// Protege las vistas del backoffice: si no hay sesión activa, manda al login
export const requireLogin = (req, res, next) => {
    if (!req.session || !req.session.user) {
        return res.redirect('/login');
    }
    next();
};