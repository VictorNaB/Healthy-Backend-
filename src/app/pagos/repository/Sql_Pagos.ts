export const sql_pagos = {
    FIND_ALL: 'SELECT * FROM pagos',
    FIND_BY_ID: 'SELECT * FROM pagos WHERE cod_pago = $1',
    FIND_BY_USUARIO: 'SELECT * FROM pagos WHERE cod_usuario = $1',
    FIND_BY_CITA: 'SELECT * FROM pagos WHERE cod_cita = $1',
    HOW_MANY: 'SELECT COUNT(*) as cantidad FROM pagos WHERE cod_cita = $1',
    ADD: `INSERT INTO pagos(cod_cita, cod_usuario, cod_metodo_pago, monto, fecha_pago, comprobante)
          VALUES($1, $2, $3, $4, $5, $6) RETURNING *`,
    UPDATE: `UPDATE pagos 
             SET cod_cita = $2, cod_usuario = $3, cod_metodo_pago = $4, monto = $5, fecha_pago = $6, comprobante = $7 
             WHERE cod_pago = $1 RETURNING *`,
    DELETE: 'DELETE FROM pagos WHERE cod_pago = $1'
};
