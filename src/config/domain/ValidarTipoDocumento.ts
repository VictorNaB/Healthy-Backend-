import { body, param } from "express-validator";

export const datosTipoDocumentoCrear = [
  body("Nombre", "El nombre del tipo de documento es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),
];

export const datosTipoDocumentoActualizar = [
  body("CodTipoDocumento", "El código del tipo de documento es obligatorio").not().isEmpty(),
  body("CodTipoDocumento", "El código del tipo de documento debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
];

export const datosTipoDocumentoBorrar = [
  param("CodTipoDocumento", "El código debe ser numérico").isInt(),
  param("CodTipoDocumento", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
