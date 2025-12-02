export const sql_especialidad = {
    FIND_ALL: 'SELECT * FROM especialidades',
    FIND_BY_ID: 'SELECT * FROM especialidades WHERE cod_especialidad = $1',
    HOW_MANY: `SELECT COUNT(*) AS cantidad FROM especialidades WHERE nombre = $1`,
    ADD: 'INSERT INTO especialidades(nombre) VALUES($1) RETURNING *',
    UPDATE: 'UPDATE especialidades SET nombre = $1 WHERE cod_especialidad = $2 RETURNING *',
    DELETE: 'DELETE FROM especialidades WHERE cod_especialidad = $1'
};
