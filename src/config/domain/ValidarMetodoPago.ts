import { body, param } from "express-validator";

export const datosMetodoPagoCrear = [
  body("Nombre", "El nombre del método de pago es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),
];

export const datosMetodoPagoActualizar = [
  body("CodMetodoPago", "El código del método de pago es obligatorio").not().isEmpty(),
  body("CodMetodoPago", "El código del método de pago debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
];

export const datosMetodoPagoBorrar = [
  param("CodMetodoPago", "El código debe ser numérico").isInt(),
  param("CodMetodoPago", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
