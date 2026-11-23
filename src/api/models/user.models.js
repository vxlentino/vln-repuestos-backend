import connection from '../database/db.js';

const insertUser = (nombre, email, hashedPassword) => {
    const sql = 'INSERT INTO usuarios (nombre, email, password, es_admin) VALUES (?, ?, ?, 1)';
    return connection.query(sql, [nombre, email, hashedPassword]);
};

const selectUserByEmail = (email) => {
    const sql = 'SELECT * FROM usuarios WHERE email = ?';
    return connection.query(sql, [email]);
};

export default { insertUser, selectUserByEmail };