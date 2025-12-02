export const sql_accesos = {
    FIND_ALL: 'SELECT * FROM accesos',
    FIND_BY_ID: 'SELECT * FROM accesos WHERE cod_usuario = $1',
    HOW_MANY: "SELECT COUNT(*) as cantidad FROM accesos WHERE correo_acceso = $1",
    FIND_BY_CORREO: 'SELECT * FROM accesos WHERE correo_acceso = $1',
    ADD: 'INSERT INTO accesos(cod_usuario, correo_acceso, clave_acceso) VALUES($1, $2, $3) RETURNING *',
    UPDATE: 'UPDATE accesos SET correo_acceso = $1, clave_acceso = $2 WHERE cod_usuario = $3 RETURNING *',
    DELETE: 'DELETE FROM accesos WHERE cod_usuario = $1'
};
