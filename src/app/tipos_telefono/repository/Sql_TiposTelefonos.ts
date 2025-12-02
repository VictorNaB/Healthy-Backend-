export const sql_tipos_telefono = {
    FIND_ALL: 'SELECT * FROM tipos_telefono',
    FIND_BY_ID: 'SELECT * FROM tipos_telefono WHERE cod_tipo_telefono = $1',
    HOW_MANY: "SELECT COUNT(*) AS cantidad FROM tipos_telefono WHERE nombre = $1",
    ADD: 'INSERT INTO tipos_telefono(nombre) VALUES($1) RETURNING *',
    UPDATE: 'UPDATE tipos_telefono SET nombre = $2 WHERE cod_tipo_telefono = $1 RETURNING *',
    DELETE: 'DELETE FROM tipos_telefono WHERE cod_tipo_telefono = $1'
};
