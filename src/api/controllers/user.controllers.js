import bcrypt from 'bcrypt';
import userModels from '../models/user.models.js';

export const createUser = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ message: 'Faltan datos obligatorios (nombre, email, password)' });
        }

        // Encriptamos la contraseña con 10 rondas de "salt"
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await userModels.insertUser(nombre, email, hashedPassword);

        res.status(201).json({
            message: 'Administrador creado con éxito',
            userId: result.insertId
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Ese email ya está registrado' });
        }
        console.error('Error al crear usuario:', error);
        res.status(500).json({ message: 'Error interno al crear el usuario' });
    }
};