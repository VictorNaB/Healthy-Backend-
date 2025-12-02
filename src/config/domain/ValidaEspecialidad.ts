import { body, param } from "express-validator";

export const datosEspecialidadCrear = [
  body("Nombre", "El nombre de la especialidad es obligatorio").not().isEmpty(),
  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),
];

export const datosEspecialidadActualizar = [
  body("CodEspecialidad", "El código de la especialidad es obligatorio").not().isEmpty(),
  body("CodEspecialidad", "El código de la especialidad debe ser numérico").isInt(),

  body("Nombre", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
];

export const datosEspecialidadBorrar = [
  param("CodEspecialidad", "El código debe ser numérico").isInt(),
  param("CodEspecialidad", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
