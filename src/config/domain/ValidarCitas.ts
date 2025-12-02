import { body, param } from "express-validator";

export const datosCitaCrear = [
  body("CodPaciente", "El código del paciente es obligatorio").not().isEmpty(),
  body("CodPaciente", "El código del paciente debe ser numérico").isInt(),

  body("CodEspecialista", "El código del especialista es obligatorio").not().isEmpty(),
  body("CodEspecialista", "El código del especialista debe ser numérico").isInt(),

  body("CodTipoCita", "El tipo de cita es obligatorio").not().isEmpty(),
  body("CodTipoCita", "El tipo de cita debe ser numérico").isInt(),

  body("CodTratamiento", "El tratamiento es obligatorio").not().isEmpty(),
  body("CodTratamiento", "El tratamiento debe ser numérico").isInt(),

  body("FechaInicio", "La fecha de inicio es obligatoria").not().isEmpty().isISO8601(),
  body("FechaFin", "La fecha de fin es obligatoria").not().isEmpty().isISO8601(),

  body("Estado", "El estado es obligatorio").not().isEmpty(),
  body("Motivo", "El motivo es obligatorio").not().isEmpty().isLength({ min: 5 }),
  body("EnlaceVideollamada", "El enlace de videollamada debe ser una URL válida").optional().isURL(),
];

export const datosCitaActualizar = [
  body("CodCita", "El código de la cita es obligatorio").not().isEmpty(),
  body("CodCita", "El código de la cita debe ser numérico").isInt(),

  body("CodPaciente", "El código del paciente debe ser numérico").optional().isInt(),
  body("CodEspecialista", "El código del especialista debe ser numérico").optional().isInt(),
  body("CodTipoCita", "El tipo de cita debe ser numérico").optional().isInt(),
  body("CodTratamiento", "El tratamiento debe ser numérico").optional().isInt(),

  body("FechaInicio", "Fecha de inicio inválida").optional().isISO8601(),
  body("FechaFin", "Fecha de fin inválida").optional().isISO8601(),

  body("Estado", "El estado debe ser un texto").optional().isString(),
  body("Motivo", "El motivo debe tener al menos 5 caracteres").optional().isLength({ min: 5 }),
  body("EnlaceVideollamada", "Debe ser una URL válida").optional().isURL(),
];

export const datosCitaBorrar = [
  param("CodCita", "El código de la cita debe ser numérico").isInt(),
  param("CodCita", "El código de la cita no puede superar los 6 caracteres").isLength({ max: 6 }),
];
