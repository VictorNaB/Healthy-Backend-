export const sql_historial_clinico = {
    FIND_ALL: 'SELECT * FROM historial_clinico',
    FIND_BY_ID: 'SELECT * FROM historial_clinico WHERE cod_historial = $1',
    FIND_BY_PACIENTE: 'SELECT * FROM historial_clinico WHERE cod_paciente = $1',
      HOW_MANY: `SELECT COUNT(*) AS cantidad FROM historial_clinico WHERE cod_paciente = $1 `,

    ADD: `INSERT INTO historial_clinico(cod_paciente, idtratamiento, diagnostico, fecha_registro)
          VALUES($1, $2, $3, $4) RETURNING *`,
    UPDATE: `UPDATE historial_clinico 
             SET cod_paciente = $2, idtratamiento = $3, diagnostico = $4, fecha_registro = $5 
             WHERE cod_historial = $1 RETURNING *`,
    DELETE: 'DELETE FROM historial_clinico WHERE cod_historial = $1'
};
