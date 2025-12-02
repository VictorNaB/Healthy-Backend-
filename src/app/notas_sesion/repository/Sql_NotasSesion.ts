export const sql_notas_sesion = {
    FIND_ALL: 'SELECT * FROM notas_sesion',
    FIND_BY_ID: 'SELECT * FROM notas_sesion WHERE cod_nota = $1',
    FIND_BY_CITA: 'SELECT * FROM notas_sesion WHERE cod_cita = $1',
    FIND_BY_ESPECIALISTA: 'SELECT * FROM notas_sesion WHERE cod_especialista = $1',
    HOW_MANY: `SELECT COUNT(*) AS cantidad FROM notas_sesion WHERE cod_cita = $1`,
    ADD: `INSERT INTO notas_sesion(cod_cita, cod_especialista, resumen, recomendaciones, fecha_registro)
          VALUES($1, $2, $3, $4, $5) RETURNING *`,
    UPDATE: `UPDATE notas_sesion 
             SET cod_cita = $2, cod_especialista = $3, resumen = $4, recomendaciones = $5, fecha_registro = $6 
             WHERE cod_nota = $1 RETURNING *`,
    DELETE: 'DELETE FROM notas_sesion WHERE cod_nota = $1'
};
