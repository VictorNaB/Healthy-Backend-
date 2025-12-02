import { body, param } from "express-validator";

export const datosUsuarioEspecialidadCrear = [
  body("CodUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("CodUsuario", "El código del usuario debe ser numérico").isInt(),

  body("CodEspecialidad", "El código de la especialidad es obligatorio").not().isEmpty(),
  body("CodEspecialidad", "El código de la especialidad debe ser numérico").isInt(),
];

export const datosUsuarioEspecialidadActualizar = [
  body("CodUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("CodUsuario", "El código del usuario debe ser numérico").isInt(),

  body("CodEspecialidad", "El código de la especialidad es obligatorio").not().isEmpty(),
  body("CodEspecialidad", "El código de la especialidad debe ser numérico").isInt(),
];

export const datosUsuarioEspecialidadBorrar = [
  param("CodUsuario", "El código del usuario debe ser numérico").isInt(),
  param("CodUsuario", "El código del usuario no puede tener más de 6 dígitos").isLength({ max: 6 }),

  param("CodEspecialidad", "El código de la especialidad debe ser numérico").isInt(),
  param("CodEspecialidad", "El código de la especialidad no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
