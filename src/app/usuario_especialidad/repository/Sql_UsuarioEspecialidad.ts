export const sql_usuario_especialidad = {
    FIND_ALL: 'SELECT * FROM usuario_especialidad',
    FIND_BY_USUARIO: 'SELECT * FROM usuario_especialidad WHERE cod_usuario = $1',
     HOW_MANY:
    "SELECT COUNT(*) AS cantidad FROM usuario_especialidad WHERE cod_usuario = $1 AND cod_especialidad = $2",
    UPDATE: `
    UPDATE usuario_especialidad
    SET cod_especialidad = $1
    WHERE cod_usuario = $2 AND cod_especialidad = $3
    RETURNING *;
  `,
    ADD: 'INSERT INTO usuario_especialidad(cod_usuario, cod_especialidad) VALUES($1, $2) RETURNING *',
    DELETE: 'DELETE FROM usuario_especialidad WHERE cod_usuario = $1 AND cod_especialidad = $2'
};
