class Tratamiento {
  private _CodTratamiento: number;
  private _CodPaciente: number;
  private _CodEspecialista: number;
  private _CodHistorial: number;
  private _DiagnosticoAsociado: string;
  private _Objetivos: string;
  private _Estado: string;
  private _FechaInicio: Date;
  private _FechaFin: Date;

  constructor(codTratamiento: number,codPaciente: number,codEspecialista: number,codHistorial: number,objetivos: string,
    diagnosticoAsociado: string,estado: string,fechaInicio: Date,fechaFin: Date) {
    this._CodTratamiento = codTratamiento;
    this._CodPaciente = codPaciente;
    this._CodEspecialista = codEspecialista;
    this._CodHistorial = codHistorial;
    this._DiagnosticoAsociado = diagnosticoAsociado;
    this._Objetivos = objetivos;
    this._Estado = estado;
    this._FechaInicio = fechaInicio;
    this._FechaFin = fechaFin;
  }

  public get CodTratamiento(): number {
    return this._CodTratamiento;
  }
  public set CodTratamiento(value: number) {
    this._CodTratamiento = value;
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

  public get CodHistorial(): number {
    return this._CodHistorial;
  }
  public set CodHistorial(value: number) {
    this._CodHistorial = value;
  }

  public get DiagnosticoAsociado(): string{
    return this._DiagnosticoAsociado;
  }
  public set DiagnosticoAsociado(value: string) {
    this._DiagnosticoAsociado = value;
  }

  public get Objetivos(): string {
    return this._Objetivos;
  }
  public set Objetivos(value: string) {
    this._Objetivos = value;
  }

  public get Estado(): string{
    return this._Estado;
  }
  public set Estado(value: string) {
    this._Estado = value;
  }

  public get FechaInicio(): Date{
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
}
export default Tratamiento;