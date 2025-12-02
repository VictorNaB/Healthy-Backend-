class NotaSesion {
  private _CodNota: number;
  private _CodCita: number;
  private _CodEspecialista: number;
  private _Resumen: string;
  private _Recomendaciones: string;
  private _FechaRegistro: Date;

  constructor(codNota: number,codCita: number,codEspecialista: number,resumen: string,recomendaciones: string,fechaRegistro: Date
  ) {
    this._CodNota = codNota;
    this._CodCita = codCita;
    this._CodEspecialista = codEspecialista;
    this._Resumen = resumen;
    this._Recomendaciones = recomendaciones;
    this._FechaRegistro = fechaRegistro;
  }

  public get CodNota(): number {
    return this._CodNota;
  }
  public set CodNota(value: number) {
    this._CodNota = value;
  }

  public get CodCita(): number {
    return this._CodCita;
  }
  public set CodCita(value: number) {
    this._CodCita = value;
  }

  public get CodEspecialista(): number {
    return this._CodEspecialista;
  }
  public set CodEspecialista(value: number) {
    this._CodEspecialista = value;
  }

  public get Resumen(): string{
    return this._Resumen;
  }
  public set Resumen(value: string) {
    this._Resumen = value;
  }

  public get Recomendaciones(): string{
    return this._Recomendaciones;
  }
  public set Recomendaciones(value: string) {
    this._Recomendaciones = value;
  }

  public get FechaRegistro(): Date{
    return this._FechaRegistro;
  }
  public set FechaRegistro(value: Date) {
    this._FechaRegistro = value;
  }
}
export default NotaSesion;