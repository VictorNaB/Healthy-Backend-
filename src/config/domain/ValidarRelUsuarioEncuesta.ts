import { body, param } from "express-validator";

export const datosRelUsuarioEncuestaCrear = [
  body("CodUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("CodUsuario", "El código del usuario debe ser numérico").isInt(),

  body("CodEncuesta", "El código de la encuesta es obligatorio").not().isEmpty(),
  body("CodEncuesta", "El código de la encuesta debe ser numérico").isInt(),
];

export const datosRelUsuarioEncuestaActualizar = [
  body("CodUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("CodUsuario", "El código del usuario debe ser numérico").isInt(),

  body("CodEncuesta", "El código de la encuesta es obligatorio").not().isEmpty(),
  body("CodEncuesta", "El código de la encuesta debe ser numérico").isInt(),
];

export const datosRelUsuarioEncuestaBorrar = [
  param("CodUsuario", "El código del usuario debe ser numérico").isInt(),
  param("CodUsuario", "El código del usuario no puede tener más de 6 dígitos").isLength({ max: 6 }),

  param("CodEncuesta", "El código de la encuesta debe ser numérico").isInt(),
  param("CodEncuesta", "El código de la encuesta no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
