export const sql_detalle_tratamiento = {
    FIND_ALL: 'SELECT * FROM detalle_tratamiento',
    FIND_BY_ID: 'SELECT * FROM detalle_tratamiento WHERE cod_detalle = $1',
    HOW_MANY: `
    SELECT COUNT(*) AS cantidad FROM detalle_tratamiento WHERE cod_tratamiento = $1 AND tipo_intervencion = $2 AND frecuencia = $3
  `,
    FIND_BY_TRATAMIENTO: 'SELECT * FROM detalle_tratamiento WHERE cod_tratamiento = $1',
    ADD: `INSERT INTO detalle_tratamiento(cod_tratamiento, tipo_intervencion, descripcion, frecuencia, observaciones, fecha_registro)
          VALUES($1, $2, $3, $4, $5, $6) RETURNING *`,
    UPDATE: `UPDATE detalle_tratamiento 
             SET cod_tratamiento = $1, tipo_intervencion = $2, descripcion = $3, 
                 frecuencia = $4, observaciones = $5, fecha_registro = $6 
             WHERE cod_detalle = $7 RETURNING *`,
    DELETE: 'DELETE FROM detalle_tratamiento WHERE cod_detalle = $1'
};
