import { body, param } from "express-validator";

export const datosTipoTelefonoCrear = [
  body("Nombre", "El nombre del tipo de teléfono es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),
];

export const datosTipoTelefonoActualizar = [
  body("CodTipoTelefono", "El código del tipo de teléfono es obligatorio").not().isEmpty(),
  body("CodTipoTelefono", "El código del tipo de teléfono debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
];

export const datosTipoTelefonoBorrar = [
  param("CodTipoTelefono", "El código debe ser numérico").isInt(),
  param("CodTipoTelefono", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
