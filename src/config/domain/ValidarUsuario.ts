import { body, param } from "express-validator";

export const datosUsuarioCrear = [
  body("nombres", "El nombre es obligatorio").not().isEmpty(),
  body("nombres", "El nombre debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),

  body("apellidos", "El apellido es obligatorio").not().isEmpty(),
  body("apellidos", "El apellido debe tener entre 3 y 50 caracteres").isLength({ min: 3, max: 50 }),

  body("fechaNacimiento", "La fecha de nacimiento es obligatoria").not().isEmpty(),
  body("fechaNacimiento", "La fecha de nacimiento debe tener formato válido (YYYY-MM-DD)").isISO8601(),

  body("genero", "El género es obligatorio").not().isEmpty(),
  body("genero", "El género debe ser una cadena de máximo 15 caracteres").isLength({ max: 15 }),

  body("direccion", "La dirección es obligatoria").not().isEmpty(),
  body("direccion", "La dirección debe tener entre 5 y 100 caracteres").isLength({ min: 5, max: 100 }),

  body("numeroTelefono", "El número de teléfono es obligatorio").not().isEmpty(),
  body("numeroTelefono", "El número de teléfono debe tener entre 7 y 15 dígitos").isLength({ min: 7, max: 15 }),

  body("codTipoTelefono", "El código del tipo de teléfono es obligatorio").not().isEmpty(),
  body("codTipoTelefono", "El código del tipo de teléfono debe ser numérico").isInt(),

  body("codTipoDocumento", "El código del tipo de documento es obligatorio").not().isEmpty(),
  body("codTipoDocumento", "El código del tipo de documento debe ser numérico").isInt(),

  body("numeroDocumento", "El número de documento es obligatorio").not().isEmpty(),
  body("numeroDocumento", "El número de documento debe tener entre 5 y 20 caracteres").isLength({ min: 5, max: 20 }),

  body("numeroLicencia", "El número de licencia debe tener máximo 20 caracteres").optional().isLength({ max: 20 }),

  body("codRol", "El código del rol es obligatorio").not().isEmpty(),
  body("codRol", "El código del rol debe ser numérico").isInt(),
];

export const datosUsuarioActualizar = [
  body("codUsuario", "El código del usuario es obligatorio").not().isEmpty(),
  body("codUsuario", "El código del usuario debe ser numérico").isInt(),

  body("nombres", "El nombre debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
  body("apellidos", "El apellido debe tener entre 3 y 50 caracteres").optional().isLength({ min: 3, max: 50 }),
  body("fechaNacimiento", "La fecha de nacimiento debe tener formato válido (YYYY-MM-DD)").optional().isISO8601(),
  body("genero", "El género debe tener máximo 15 caracteres").optional().isLength({ max: 15 }),
  body("direccion", "La dirección debe tener entre 5 y 100 caracteres").optional().isLength({ min: 5, max: 100 }),
  body("numeroTelefono", "El número de teléfono debe tener entre 7 y 15 dígitos").optional().isLength({ min: 7, max: 15 }),
  body("codTipoTelefono", "El código del tipo de teléfono debe ser numérico").optional().isInt(),
  body("codTipoDocumento", "El código del tipo de documento debe ser numérico").optional().isInt(),
  body("numeroDocumento", "El número de documento debe tener entre 5 y 20 caracteres").optional().isLength({ min: 5, max: 20 }),
  body("numeroLicencia", "El número de licencia debe tener máximo 20 caracteres").optional().isLength({ max: 20 }),
  body("codRol", "El código del rol debe ser numérico").optional().isInt(),
];

export const datosUsuarioBorrar = [
  param("codUsuario", "El código debe ser numérico").isInt(),
  param("codUsuario", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
