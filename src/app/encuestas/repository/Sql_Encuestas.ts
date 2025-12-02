export const sql_encuestas = {
    FIND_ALL: 'SELECT * FROM encuestas',
    FIND_BY_ID: 'SELECT * FROM encuestas WHERE cod_encuesta = $1',
     HOW_MANY: `SELECT COUNT(*) AS cantidad FROM encuestas WHERE descripcion = $1`,
    ADD: 'INSERT INTO encuestas(nombre, link_encuesta, descripcion) VALUES($1, $2, $3) RETURNING *',
    UPDATE: 'UPDATE encuestas SET nombre = $1, link_encuesta = $2, descripcion = $3 WHERE cod_encuesta = $4 RETURNING *',
    DELETE: 'DELETE FROM encuestas WHERE cod_encuesta = $1'
};
