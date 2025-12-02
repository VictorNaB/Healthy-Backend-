export const sql_disponibilidad = {
    FIND_ALL: 'SELECT * FROM disponibilidad',
    FIND_BY_ID: 'SELECT * FROM disponibilidad WHERE cod_disponibilidad = $1',
     HOW_MANY: `
    SELECT COUNT(*) AS cantidad FROM disponibilidad WHERE cod_especialista= $1 AND dia_semana = $2 AND hora_inicio = $3
    AND hora_fin = $4
  `,
    FIND_BY_ESPECIALISTA: 'SELECT * FROM disponibilidad WHERE cod_especialista = $1',
    ADD: `INSERT INTO disponibilidad(cod_especialista, dia_semana, hora_inicio, hora_fin, fecha_inicio, fecha_fin, recurrente)
          VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    UPDATE: `UPDATE disponibilidad 
             SET cod_especialista = $2, dia_semana = $3, hora_inicio = $4, hora_fin = $5, 
                 fecha_inicio = $6, fecha_fin = $7, recurrente = $8 
             WHERE cod_disponibilidad = $1 RETURNING *`,
    DELETE: 'DELETE FROM disponibilidad WHERE cod_disponibilidad = $1'
};
