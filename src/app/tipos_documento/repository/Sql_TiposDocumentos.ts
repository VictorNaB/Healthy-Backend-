export const sql_tipos_documento = {
    FIND_ALL: 'SELECT * FROM tipos_documento',
    FIND_BY_ID: 'SELECT * FROM tipos_documento WHERE cod_tipo_documento = $1',
    HOW_MANY: "SELECT COUNT(*) AS cantidad FROM tipos_documento WHERE nombre = $1",
    ADD: 'INSERT INTO tipos_documento(nombre) VALUES($1) RETURNING *',
    UPDATE: 'UPDATE tipos_documento SET nombre = $1 WHERE cod_tipo_documento = $2 RETURNING *',
    DELETE: 'DELETE FROM tipos_documento WHERE cod_tipo_documento = $1'
};
