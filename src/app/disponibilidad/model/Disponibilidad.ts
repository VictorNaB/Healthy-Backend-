class Disponibilidad {
  private _CodDisponibilidad: number;
  private _CodEspecialista: number;
  private _DiaSemana: number;
  private _HoraInicio: string;
  private _HoraFin: string;
  private _FechaInicio: Date;
  private _FechaFin: Date;
  private _Recurrente: boolean;

  constructor(codDisponibilidad: number,codEspecialista: number,diaSemana: number,horaInicio: string,horaFin: string,
    fechaInicio: Date,fechaFin: Date,recurrente: boolean) {
    this._CodDisponibilidad = codDisponibilidad;
    this._CodEspecialista = codEspecialista;
    this._DiaSemana = diaSemana;
    this._HoraInicio = horaInicio;
    this._HoraFin = horaFin;
    this._FechaInicio = fechaInicio;
    this._FechaFin = fechaFin;
    this._Recurrente = recurrente;
  }

  public get CodDisponibilidad(): number {
    return this._CodDisponibilidad;
  }
  public set CodDisponibilidad(value: number) {
    this._CodDisponibilidad = value;
  }

  public get CodEspecialista(): number {
    return this._CodEspecialista;
  }
  public set CodEspecialista(value: number) {
    this._CodEspecialista = value;
  }

  public get DiaSemana(): number{
    return this._DiaSemana;
  }
  public set DiaSemana(value: number) {
    this._DiaSemana = value;
  }

  public get HoraInicio(): string{
    return this._HoraInicio;
  }
  public set HoraInicio(value: string) {
    this._HoraInicio = value;
  }

  public get HoraFin(): string{
    return this._HoraFin;
  }
  public set HoraFin(value: string) {
    this._HoraFin = value;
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

  public get Recurrente(): boolean{
    return this._Recurrente;
  }
  public set Recurrente(value: boolean) {
    this._Recurrente = value;
  }
}
export default Disponibilidad;