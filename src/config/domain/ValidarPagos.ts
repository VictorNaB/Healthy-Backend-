import { body, param } from "express-validator";

export const datosPagosCrear = [
  body("CodCita", "El código de la cita es obligatorio").not().isEmpty(),
  body("CodCita", "El código de la cita debe ser numérico").isInt(),

  body("CodUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("CodUsuario", "El código del usuario debe ser numérico").isInt(),

  body("CodMetodoPago", "El código del método de pago es obligatorio").not().isEmpty(),
  body("CodMetodoPago", "El código del método de pago debe ser numérico").isInt(),

  body("Monto", "El monto es obligatorio").not().isEmpty(),
  body("Monto", "El monto debe ser numérico").isFloat(),

  body("FechaPago", "La fecha de pago es obligatoria").not().isEmpty(),
  body("FechaPago", "La fecha de pago debe tener formato válido (YYYY-MM-DD)").isISO8601(),

  body("Comprobante", "El comprobante debe tener máximo 255 caracteres")
    .optional()
    .isLength({ max: 255 }),
];

export const datosPagosActualizar = [
  body("CodPago", "El código del pago es obligatorio").not().isEmpty(),
  body("CodPago", "El código del pago debe ser numérico").isInt(),

  body("CodCita", "El código de la cita debe ser numérico").optional().isInt(),
  body("CodUsuario", "El código del usuario debe ser numérico").optional().isInt(),
  body("CodMetodoPago", "El código del método de pago debe ser numérico").optional().isInt(),
  body("Monto", "El monto debe ser numérico").optional().isFloat(),
  body("FechaPago", "La fecha de pago debe tener formato válido (YYYY-MM-DD)").optional().isISO8601(),
  body("Comprobante", "El comprobante debe tener máximo 255 caracteres").optional().isLength({ max: 255 }),
];

export const datosPagosBorrar = [
  param("CodPago", "El código debe ser numérico").isInt(),
  param("CodPago", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
