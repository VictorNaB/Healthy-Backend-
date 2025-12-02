export const sql_tipos_cita = {
    FIND_ALL: 'SELECT * FROM tipos_cita',
    FIND_BY_ID: 'SELECT * FROM tipos_cita WHERE cod_tipo_cita = $1',
    HOW_MANY: "SELECT COUNT(*) AS cantidad FROM tipos_cita WHERE nombre = $1",
    ADD: 'INSERT INTO tipos_cita(nombre) VALUES($1) RETURNING *',
    UPDATE: 'UPDATE tipos_cita SET nombre = $2 WHERE cod_tipo_cita = $1 RETURNING *',
    DELETE: 'DELETE FROM tipos_cita WHERE cod_tipo_cita = $1'
};
