import { body, param } from "express-validator";

export const datosEncuestaCrear = [
  body("Nombre", "El nombre de la encuesta es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 100 caracteres").isLength({ min: 3, max: 100 }),

  body("LinkEncuesta", "El link de la encuesta es obligatorio").not().isEmpty(),
  body("LinkEncuesta", "Debe ser un enlace válido").isURL(),

  body("Descripcion", "La descripción debe tener máximo 255 caracteres")
    .optional()
    .isLength({ max: 255 }),
];

export const datosEncuestaActualizar = [
  body("CodEncuesta", "El código de la encuesta es obligatorio").not().isEmpty(),
  body("CodEncuesta", "El código de la encuesta debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 100 caracteres").optional().isLength({ min: 3, max: 100 }),
  body("LinkEncuesta", "Debe ser un enlace válido").optional().isURL(),
  body("Descripcion", "La descripción debe tener máximo 255 caracteres").optional().isLength({ max: 255 }),
];

export const datosEncuestaBorrar = [
  param("CodEncuesta", "El código debe ser numérico").isInt(),
  param("CodEncuesta", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
