import { body, param } from "express-validator";

export const datosDisponibilidadCrear = [
  body("CodEspecialista", "El código del especialista es obligatorio").not().isEmpty(),
  body("CodEspecialista", "El código del especialista debe ser numérico").isInt(),

  body("DiaSemana", "El día de la semana es obligatorio").not().isEmpty(),
    body("DiaSemana", "El dia de la semana debe ser numérico").isInt(),

  body("HoraInicio", "La hora de inicio es obligatoria").not().isEmpty(),
  body("HoraInicio", "Formato de hora inválido (HH:MM)").matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/),

  body("HoraFin", "La hora de fin es obligatoria").not().isEmpty(),
  body("HoraFin", "Formato de hora inválido (HH:MM)").matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/),

  body("FechaInicio", "Fecha de inicio inválida").optional().isISO8601(),
  body("FechaFin", "Fecha de fin inválida").optional().isISO8601(),

  body("Recurrente", "El valor de recurrente debe ser booleano").isBoolean(),
];

export const datosDisponibilidadActualizar = [
  body("CodDisponibilidad", "El código de disponibilidad es obligatorio").not().isEmpty(),
  body("CodDisponibilidad", "El código de disponibilidad debe ser numérico").isInt(),

  body("CodEspecialista", "El código del especialista debe ser numérico").optional().isInt(),
  body("DiaSemana", "El día de la semana debe tener entre 3 y 15 caracteres").optional().isLength({ min: 3, max: 15 }),
  body("HoraInicio", "Formato de hora inválido").optional().matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/),
  body("HoraFin", "Formato de hora inválido").optional().matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/),
  body("FechaInicio", "Fecha inválida").optional().isISO8601(),
  body("FechaFin", "Fecha inválida").optional().isISO8601(),
  body("Recurrente", "El valor de recurrente debe ser booleano").optional().isBoolean(),
];

export const datosDisponibilidadBorrar = [
  param("CodDisponibilidad", "El código debe ser numérico").isInt(),
  param("CodDisponibilidad", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
