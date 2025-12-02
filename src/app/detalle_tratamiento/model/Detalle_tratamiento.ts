class DetalleTratamiento {
  private _CodDetalle: number;
  private _CodTratamiento: number;
  private _TipoIntervencion: string;
  private _Descripcion: string;
  private _Frecuencia: string;
  private _Observaciones: string;
  private _FechaRegistro: Date;

  constructor(codDetalle: number,codTratamiento: number,tipoIntervencion: string,frecuencia: string,observaciones: string,descripcion: string,
    fechaRegistro: Date) {
    this._CodDetalle = codDetalle;
    this._CodTratamiento = codTratamiento;
    this._TipoIntervencion = tipoIntervencion;
    this._Descripcion = descripcion;
    this._Frecuencia = frecuencia;
    this._Observaciones = observaciones;
    this._FechaRegistro = fechaRegistro;
  }

  public get CodDetalle(): number {
    return this._CodDetalle;
  }
  public set CodDetalle(value: number) {
    this._CodDetalle = value;
  }

  public get CodTratamiento(): number {
    return this._CodTratamiento;
  }
  public set CodTratamiento(value: number) {
    this._CodTratamiento = value;
  }

  public get TipoIntervencion(): string {
    return this._TipoIntervencion;
  }
  public set TipoIntervencion(value: string) {
    this._TipoIntervencion = value;
  }

  public get Descripcion(): string{
    return this._Descripcion;
  }
  public set Descripcion(value: string) {
    this._Descripcion = value;
  }

  public get Frecuencia(): string {
    return this._Frecuencia;
  }
  public set Frecuencia(value: string) {
    this._Frecuencia = value;
  }

  public get Observaciones(): string {
    return this._Observaciones;
  }
  public set Observaciones(value: string) {
    this._Observaciones = value;
  }

  public get FechaRegistro(): Date{
    return this._FechaRegistro;
  }
  public set FechaRegistro(value: Date) {
    this._FechaRegistro = value;
  }
}
export default DetalleTratamiento;