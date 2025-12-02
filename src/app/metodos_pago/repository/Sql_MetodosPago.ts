export const sql_metodos_pago = {
    FIND_ALL: 'SELECT * FROM metodos_pago',
    FIND_BY_ID: 'SELECT * FROM metodos_pago WHERE cod_metodo_pago = $1',
    HOW_MANY: `SELECT COUNT(*) AS cantidad FROM metodos_pago WHERE nombre = $1`,
    ADD: 'INSERT INTO metodos_pago(nombre) VALUES($1) RETURNING *',
    UPDATE: 'UPDATE metodos_pago SET nombre = $1 WHERE cod_metodo_pago = $2 RETURNING *',
    DELETE: 'DELETE FROM metodos_pago WHERE cod_metodo_pago = $1'
};
