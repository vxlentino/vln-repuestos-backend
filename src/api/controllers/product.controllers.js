import productModels from '../models/product.models.js';

export const getAllProducts = async (req, res) => {
    try {
        // Si la URL trae ?activos=true (como va a hacer el tótem), filtramos
        const soloActivos = req.query.activos === 'true';
        const [rows] = await productModels.selectAllProducts(soloActivos);

        res.status(200).json({
            payload: rows,
            message: rows.length === 0 ? 'No se encontraron productos' : 'Productos encontrados'
        });
    } catch (error) {
        console.error('Error al obtener productos:', error);
        res.status(500).json({ message: 'Error interno al obtener productos' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const [rows] = await productModels.selectProductById(req.id);

        if (rows.length === 0) {
            return res.status(404).json({ message: `No se encontró producto con ID ${req.id}` });
        }

        res.status(200).json({ payload: rows[0] });
    } catch (error) {
        console.error('Error al obtener producto:', error);
        res.status(500).json({ message: 'Error interno al obtener el producto' });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { nombre, imagen, categoria, precio } = req.body;
        const [result] = await productModels.insertProduct(nombre, imagen, categoria.toLowerCase(), precio);

        res.status(201).json({
            message: 'Producto creado con éxito',
            productId: result.insertId
        });
    } catch (error) {
        console.error('Error al crear producto:', error);
        res.status(500).json({ message: 'Error interno al crear el producto' });
    }
};

export const modifyProduct = async (req, res) => {
    try {
        const { nombre, imagen, categoria, precio } = req.body;
        const [result] = await productModels.updateProduct(nombre, imagen, categoria.toLowerCase(), precio, req.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No se encontró producto con ID ${req.id}` });
        }

        res.status(200).json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
        console.error('Error al actualizar producto:', error);
        res.status(500).json({ message: 'Error interno al actualizar el producto' });
    }
};

// Baja lógica (activo = 0)
export const deactivateProduct = async (req, res) => {
    try {
        const [result] = await productModels.updateProductStatus(0, req.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No se encontró producto con ID ${req.id}` });
        }

        res.status(200).json({ message: 'Producto desactivado (baja lógica)' });
    } catch (error) {
        console.error('Error al desactivar producto:', error);
        res.status(500).json({ message: 'Error interno al desactivar el producto' });
    }
};

// Reactivar producto (activo = 1)
export const activateProduct = async (req, res) => {
    try {
        const [result] = await productModels.updateProductStatus(1, req.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No se encontró producto con ID ${req.id}` });
        }

        res.status(200).json({ message: 'Producto reactivado correctamente' });
    } catch (error) {
        console.error('Error al reactivar producto:', error);
        res.status(500).json({ message: 'Error interno al reactivar el producto' });
    }
};