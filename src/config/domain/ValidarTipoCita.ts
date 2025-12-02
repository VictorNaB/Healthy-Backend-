import { body, param } from "express-validator";

export const datosTipoCitaCrear = [
  body("Nombre", "El nombre del tipo de cita es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),
];

export const datosTipoCitaActualizar = [
  body("CodTipoCita", "El código del tipo de cita es obligatorio").not().isEmpty(),
  body("CodTipoCita", "El código del tipo de cita debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
];

export const datosTipoCitaBorrar = [
  param("CodTipoCita", "El código debe ser numérico").isInt(),
  param("CodTipoCita", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
