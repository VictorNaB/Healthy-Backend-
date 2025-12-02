export const sql_rel_usuario_encuesta = {
    FIND_ALL: 'SELECT * FROM rel_usuario_encuesta',
    FIND_BY_USUARIO: 'SELECT * FROM rel_usuario_encuesta WHERE cod_usuario = $1',
    
  HOW_MANY: `
    SELECT COUNT(*) as cantidad 
    FROM rel_usuario_encuesta 
    WHERE cod_usuario = $1
  `,

  UPDATE: `
    UPDATE rel_usuario_encuesta 
    SET cod_usuario = $1, cod_encuesta = $2
    WHERE cod_usuario = $3 AND cod_encuesta = $4
    RETURNING *
  `,

    ADD: 'INSERT INTO rel_usuario_encuesta(cod_usuario, cod_encuesta) VALUES($1, $2) RETURNING *',
    DELETE: 'DELETE FROM rel_usuario_encuesta WHERE cod_usuario = $1 AND cod_encuesta = $2'
};
