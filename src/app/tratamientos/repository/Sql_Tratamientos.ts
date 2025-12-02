export const sql_tratamientos = {
    FIND_ALL: 'SELECT * FROM tratamientos',
    FIND_BY_ID: 'SELECT * FROM tratamientos WHERE cod_tratamiento = $1',
    FIND_BY_PACIENTE: 'SELECT * FROM tratamientos WHERE cod_paciente = $1',
    FIND_BY_ESPECIALISTA: 'SELECT * FROM tratamientos WHERE cod_especialista = $1',
    HOW_MANY: "SELECT COUNT(*) AS cantidad FROM tratamientos WHERE cod_paciente = $1 AND cod_especialista = $2 AND diagnostico_asociado = $3 AND fecha_inicio = $4",
    ADD: `INSERT INTO tratamientos(cod_paciente, cod_especialista, cod_historial, diagnostico_asociado, objetivos, estado, fecha_inicio, fecha_fin)
          VALUES($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    UPDATE: `UPDATE tratamientos 
             SET cod_paciente = $2, cod_especialista = $3, cod_historial = $4, diagnostico_asociado = $5, 
                 objetivos = $6, estado = $7, fecha_inicio = $8, fecha_fin = $9 
             WHERE cod_tratamiento = $1 RETURNING *`,
    DELETE: 'DELETE FROM tratamientos WHERE cod_tratamiento = $1'
};
