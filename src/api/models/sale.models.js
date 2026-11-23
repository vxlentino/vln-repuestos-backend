import connection from '../database/db.js';

// Inserta la cabecera de la venta
const insertSale = (nombre_usuario, precio_total) => {
    const sql = 'INSERT INTO ventas (nombre_usuario, precio_total) VALUES (?, ?)';
    return connection.query(sql, [nombre_usuario, precio_total]);
};

// Inserta cada producto asociado en la tabla intermedia
const insertSaleProduct = (id_venta, id_producto, cantidad) => {
    const sql = 'INSERT INTO ventas_productos (id_venta, id_producto, cantidad) VALUES (?, ?, ?)';
    return connection.query(sql, [id_venta, id_producto, cantidad]);
};

// Trae todas las ventas junto con sus productos asociados (usando JOIN)
const selectAllSales = () => {
    const sql = `
        SELECT 
            v.id AS venta_id,
            v.nombre_usuario,
            v.fecha,
            v.precio_total,
            vp.cantidad,
            p.id AS producto_id,
            p.nombre AS producto_nombre,
            p.precio AS producto_precio
        FROM ventas v
        LEFT JOIN ventas_productos vp ON v.id = vp.id_venta
        LEFT JOIN productos p ON vp.id_producto = p.id
        ORDER BY v.fecha DESC
    `;
    return connection.query(sql);
};

export default { insertSale, insertSaleProduct, selectAllSales };