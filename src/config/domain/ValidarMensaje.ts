import { body, param } from "express-validator";

export const datosMensajeCrear = [
  body("CodCita", "El código de la cita es obligatorio").not().isEmpty(),
  body("CodCita", "El código de la cita debe ser numérico").isInt(),

  body("CodRemitente", "El código del remitente es obligatorio").not().isEmpty(),
  body("CodRemitente", "El código del remitente debe ser numérico").isInt(),

  body("CodDestinatario", "El código del destinatario es obligatorio").not().isEmpty(),
  body("CodDestinatario", "El código del destinatario debe ser numérico").isInt(),

  body("Contenido", "El contenido del mensaje es obligatorio").not().isEmpty(),
  body("Contenido", "El contenido debe tener entre 1 y 500 caracteres").isLength({ min: 1, max: 500 }),

  body("FechaEnvio", "La fecha de envío es obligatoria").not().isEmpty(),
  body("FechaEnvio", "La fecha de envío debe tener formato válido (YYYY-MM-DD)").isISO8601(),

  body("Estado", "El estado es obligatorio").not().isEmpty(),
  body("Estado", "El estado debe ser numérico (0 o 1)").isInt(),
];

export const datosMensajeActualizar = [
  body("CodMensaje", "El código del mensaje es obligatorio").not().isEmpty(),
  body("CodMensaje", "El código del mensaje debe ser numérico").isInt(),

  body("CodCita", "El código de la cita debe ser numérico").optional().isInt(),
  body("CodRemitente", "El código del remitente debe ser numérico").optional().isInt(),
  body("CodDestinatario", "El código del destinatario debe ser numérico").optional().isInt(),
  body("Contenido", "El contenido debe tener entre 1 y 500 caracteres").optional().isLength({ min: 1, max: 500 }),
  body("FechaEnvio", "La fecha debe tener formato válido (YYYY-MM-DD)").optional().isISO8601(),
  body("Estado", "El estado debe ser numérico (0 o 1)").optional().isInt(),
];

export const datosMensajeBorrar = [
  param("CodMensaje", "El código debe ser numérico").isInt(),
  param("CodMensaje", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
