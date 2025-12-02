import { body, param } from "express-validator";

export const datosRolFuncionalidadCrear = [
  body("CodRol", "El código del rol es obligatorio").not().isEmpty(),
  body("CodRol", "El código del rol debe ser numérico").isInt(),

  body("CodFuncionalidad", "El código de la funcionalidad es obligatorio").not().isEmpty(),
  body("CodFuncionalidad", "El código de la funcionalidad debe ser numérico").isInt(),
];

export const datosRolFuncionalidadActualizar = [
  body("CodRol", "El código del rol es obligatorio").not().isEmpty(),
  body("CodRol", "El código del rol debe ser numérico").isInt(),

  body("CodFuncionalidad", "El código de la funcionalidad es obligatorio").not().isEmpty(),
  body("CodFuncionalidad", "El código de la funcionalidad debe ser numérico").isInt(),
];

export const datosRolFuncionalidadBorrar = [
  param("CodRol", "El código del rol debe ser numérico").isInt(),
  param("CodRol", "El código del rol no puede tener más de 6 dígitos").isLength({ max: 6 }),

  param("CodFuncionalidad", "El código de la funcionalidad debe ser numérico").isInt(),
  param("CodFuncionalidad", "El código de la funcionalidad no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
