export const sql_usuarios = {
  FIND_ALL: 'SELECT * FROM usuarios',
  FIND_BY_ID: 'SELECT * FROM usuarios WHERE cod_usuario = $1',
  FIND_BY_DOCUMENTO: 'SELECT * FROM usuarios WHERE numero_documento = $1',
  HOW_MANY: 'SELECT COUNT(*) AS cantidad FROM usuarios WHERE numero_documento = $1',

  ADD: `
    INSERT INTO usuarios (
      nombres,
      apellidos,
      fecha_nacimiento,
      genero,
      direccion,
      numero_telefono,
      cod_tipo_telefono,
      cod_tipo_documento,
      numero_documento,
      numero_licencia,
      cod_rol
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *;
  `,

  UPDATE: `
    UPDATE usuarios
    SET
      nombres = $2,
      apellidos = $3,
      fecha_nacimiento = $4,
      genero = $5,
      direccion = $6,
      numero_telefono = $7,
      cod_tipo_telefono = $8,
      cod_tipo_documento = $9,
      numero_documento = $10,
      numero_licencia = $11,
      cod_rol = $12
    WHERE cod_usuario = $1
    RETURNING *;
  `,

  DELETE: 'DELETE FROM usuarios WHERE cod_usuario = $1'
};
