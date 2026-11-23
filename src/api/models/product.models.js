import connection from '../database/db.js';

// Trae todos los productos (para el admin) o solo los activos (para el tótem)
const selectAllProducts = (soloActivos = false) => {
    let sql = 'SELECT * FROM productos';
    if (soloActivos) {
        sql += ' WHERE activo = 1';
    }
    return connection.query(sql);
};

// Trae un producto por ID
const selectProductById = (id) => {
    const sql = 'SELECT * FROM productos WHERE id = ?';
    return connection.query(sql, [id]);
};

// Crea un producto nuevo (activo por defecto en 1)
const insertProduct = (nombre, imagen, categoria, precio) => {
    const sql = 'INSERT INTO productos (nombre, imagen, categoria, precio, activo) VALUES (?, ?, ?, ?, 1)';
    return connection.query(sql, [nombre, imagen, categoria, precio]);
};

// Modifica los datos de un producto existente
const updateProduct = (nombre, imagen, categoria, precio, id) => {
    const sql = 'UPDATE productos SET nombre = ?, imagen = ?, categoria = ?, precio = ? WHERE id = ?';
    return connection.query(sql, [nombre, imagen, categoria, precio, id]);
};

// Baja lógica (activo = 0) o reactivación (activo = 1)
const updateProductStatus = (activo, id) => {
    const sql = 'UPDATE productos SET activo = ? WHERE id = ?';
    return connection.query(sql, [activo, id]);
};

export default {
    selectAllProducts,
    selectProductById,
    insertProduct,
    updateProduct,
    updateProductStatus
};