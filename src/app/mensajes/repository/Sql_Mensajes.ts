export const sql_mensajes = {
    FIND_ALL: 'SELECT * FROM mensajes',
    FIND_BY_ID: 'SELECT * FROM mensajes WHERE cod_mensaje = $1',
    HOW_MANY: `
    SELECT COUNT(*) AS cantidad FROM mensajes WHERE cod_remitente = $1 AND cod_destinatario = $2`,
    FIND_BY_REMITENTE: 'SELECT * FROM mensajes WHERE cod_remitente = $1',
    FIND_BY_DESTINATARIO: 'SELECT * FROM mensajes WHERE cod_destinatario = $1',
    FIND_BY_CITA: 'SELECT * FROM mensajes WHERE cod_cita = $1',
    ADD: `INSERT INTO mensajes(cod_cita, cod_remitente, cod_destinatario, contenido, fecha_envio, estado)
          VALUES($1, $2, $3, $4, $5, $6) RETURNING *`,
    UPDATE: `UPDATE mensajes 
             SET cod_cita = $2, cod_remitente = $3, cod_destinatario = $4, contenido = $5, fecha_envio = $6, estado = $7 
             WHERE cod_mensaje = $1 RETURNING *`,
    DELETE: 'DELETE FROM mensajes WHERE cod_mensaje = $1'
};
