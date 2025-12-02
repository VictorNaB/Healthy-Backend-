class Cita {
  private _CodCita: number;
  private _CodPaciente: number;
  private _CodEspecialista: number;
  private _CodTipoCita: number;
  private _CodTratamiento: number;
  private _FechaInicio: Date;
  private _FechaFin: Date;
  private _Estado: string;
  private _Motivo: string;
  private _EnlaceVideollamada: string;

  constructor(codCita: number,codPaciente: number,codEspecialista: number,codTipoCita: number,fechaInicio: Date,estado: string,codTratamiento: number,
    fechaFin: Date,motivo: string,enlaceVideollamada: string) {
    this._CodCita = codCita;
    this._CodPaciente = codPaciente;
    this._CodEspecialista = codEspecialista;
    this._CodTipoCita = codTipoCita;
    this._FechaInicio = fechaInicio;
    this._Estado = estado;
    this._CodTratamiento= codTratamiento;
    this._FechaFin = fechaFin;
    this._Motivo = motivo;
    this._EnlaceVideollamada = enlaceVideollamada;
  }

  public get CodCita(): number {
    return this._CodCita;
  }
  public set CodCita(value: number) {
    this._CodCita = value;
  }

  public get CodPaciente(): number {
    return this._CodPaciente;
  }
  public set CodPaciente(value: number) {
    this._CodPaciente = value;
  }

  public get CodEspecialista(): number {
    return this._CodEspecialista;
  }
  public set CodEspecialista(value: number) {
    this._CodEspecialista = value;
  }

  public get CodTipoCita(): number {
    return this._CodTipoCita;
  }
  public set CodTipoCita(value: number) {
    this._CodTipoCita = value;
  }

  public get CodTratamiento(): number {
    return this._CodTratamiento;
  }
  public set CodTratamiento(value: number ) {
    this._CodTratamiento = value;
  }

  public get FechaInicio(): Date {
    return this._FechaInicio;
  }
  public set FechaInicio(value: Date) {
    this._FechaInicio = value;
  }

  public get FechaFin(): Date{
    return this._FechaFin;
  }
  public set FechaFin(value: Date) {
    this._FechaFin = value;
  }

  public get Estado(): string {
    return this._Estado;
  }
  public set Estado(value: string) {
    this._Estado = value;
  }

  public get Motivo(): string{
    return this._Motivo;
  }
  public set Motivo(value: string) {
    this._Motivo = value;
  }

  public get EnlaceVideollamada(): string {
    return this._EnlaceVideollamada;
  }
  public set EnlaceVideollamada(value: string) {
    this._EnlaceVideollamada = value;
  }
}
export default Cita;