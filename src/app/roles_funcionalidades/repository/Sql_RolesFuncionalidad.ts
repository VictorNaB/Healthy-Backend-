export const sql_roles_funcionalidades = {
    FIND_ALL: 'SELECT * FROM roles_funcionalidades',
    FIND_BY_ROL: 'SELECT * FROM roles_funcionalidades WHERE cod_rol = $1',
     HOW_MANY: `
    SELECT COUNT(*) as cantidad 
    FROM roles_funcionalidades 
    WHERE cod_rol = $1 AND cod_funcionalidad = $2
  `,

    ADD: 'INSERT INTO roles_funcionalidades(cod_rol, cod_funcionalidad) VALUES($1, $2) RETURNING *',
     UPDATE: `
    UPDATE roles_funcionalidades
    SET cod_rol = $1, cod_funcionalidad = $2
    WHERE cod_rol = $3 AND cod_funcionalidad = $4
    RETURNING *
  `,
    DELETE: 'DELETE FROM roles_funcionalidades WHERE cod_rol = $1 AND cod_funcionalidad = $2'
};
