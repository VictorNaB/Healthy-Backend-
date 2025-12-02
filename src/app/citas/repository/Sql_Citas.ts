export const sql_citas = {
  FIND_ALL: "SELECT * FROM citas",

  FIND_BY_ID: "SELECT * FROM citas WHERE cod_cita = $1",

  HOW_MANY: `
    SELECT COUNT(*) AS cantidad
    FROM citas
    WHERE cod_paciente = $1
      AND cod_especialista = $2
      AND fecha_inicio = $3
  `,

  ADD: `
    INSERT INTO citas(
      cod_paciente,
      cod_especialista,
      cod_tipo_cita,
      cod_tratamiento,
      fecha_inicio,
      fecha_fin,
      estado,
      motivo,
      enlace_videollamada
    )
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
  `,

  DELETE: "DELETE FROM citas WHERE cod_cita = $1",

  UPDATE: `
    UPDATE citas
    SET
      cod_paciente = $2,
      cod_especialista = $3,
      cod_tipo_cita = $4,
      cod_tratamiento = $5,
      fecha_inicio = $6,
      fecha_fin = $7,
      estado = $8,
      motivo = $9,
      enlace_videollamada = $10
    WHERE cod_cita = $1
    RETURNING *
  `,
};
