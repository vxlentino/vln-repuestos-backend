import saleModels from '../models/sale.models.js';

export const createSale = async (req, res) => {
    try {
        const { nombre_usuario, precio_total, productos } = req.body;

        if (!nombre_usuario || !precio_total || !Array.isArray(productos) || productos.length === 0) {
            return res.status(400).json({ message: 'Datos de venta incompletos o carrito vacío' });
        }

        // 1. Guardamos la venta principal
        const [saleResult] = await saleModels.insertSale(nombre_usuario, precio_total);
        const ventaId = saleResult.insertId;

        // 2. Guardamos cada producto en ventas_productos
        for (const item of productos) {
            await saleModels.insertSaleProduct(ventaId, item.id_producto, item.cantidad);
        }

        res.status(201).json({
            message: 'Venta registrada con éxito',
            ventaId
        });
    } catch (error) {
        console.error('Error al registrar venta:', error);
        res.status(500).json({ message: 'Error interno al registrar la venta' });
    }
};

export const getAllSales = async (req, res) => {
    try {
        const [rows] = await saleModels.selectAllSales();
        res.status(200).json({ payload: rows });
    } catch (error) {
        console.error('Error al obtener ventas:', error);
        res.status(500).json({ message: 'Error interno al obtener ventas' });
    }
};