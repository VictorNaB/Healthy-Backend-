class HistorialClinico {
  private _CodHistorial: number;
  private _CodPaciente: number;
  private _IdTratamiento: number;
  private _Diagnostico: string;
  private _FechaRegistro: Date;

  constructor(codHistorial: number,codPaciente: number,diagnostico: string,idTratamiento: number,fechaRegistro: Date) {
    this._CodHistorial = codHistorial;
    this._CodPaciente = codPaciente;
    this._IdTratamiento = idTratamiento;
    this._Diagnostico = diagnostico;
    this._FechaRegistro = fechaRegistro;
  }

  public get CodHistorial(): number {
    return this._CodHistorial;
  }
  public set CodHistorial(value: number) {
    this._CodHistorial = value;
  }

  public get CodPaciente(): number {
    return this._CodPaciente;
  }
  public set CodPaciente(value: number) {
    this._CodPaciente = value;
  }

  public get IdTratamiento(): number{
    return this._IdTratamiento;
  }
  public set IdTratamiento(value: number) {
    this._IdTratamiento = value;
  }

  public get Diagnostico(): string {
    return this._Diagnostico;
  }
  public set Diagnostico(value: string) {
    this._Diagnostico = value;
  }

  public get FechaRegistro(): Date{
    return this._FechaRegistro;
  }
  public set FechaRegistro(value: Date) {
    this._FechaRegistro = value;
  }
}
export default HistorialClinico;