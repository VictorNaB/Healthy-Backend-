import { body, param } from "express-validator";

export const datosFuncionalidadCrear = [
  body("nombreFuncionalidad", "El nombre de la funcionalidad es obligatorio").not().isEmpty(),
  body("nombreFuncionalidad", "El nombre debe tener entre 3 y 100 caracteres").isLength({ min: 3, max: 100 }),

  body("urlFuncionalidad", "La URL de la funcionalidad es obligatoria").not().isEmpty(),
  body("urlFuncionalidad", "La URL de la funcionalidad debe tener entre 5 y 255 caracteres").isLength({ min: 5, max: 255 }),
];

export const datosFuncionalidadActualizar = [
  body("codFuncionalidad", "El código de la funcionalidad es obligatorio").not().isEmpty(),
  body("codFuncionalidad", "El código de la funcionalidad debe ser numérico").isInt(),

  body("nombreFuncionalidad", "El nombre debe tener entre 3 y 100 caracteres").optional().isLength({ min: 3, max: 100 }),
  body("urlFuncionalidad", "La URL de la funcionalidad debe tener entre 5 y 255 caracteres").optional().isLength({ min: 5, max: 255 }),
];

export const datosFuncionalidadBorrar = [
  param("CodFuncionalidad", "El código debe ser numérico").isInt(),
  param("CodFuncionalidad", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
