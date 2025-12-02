class TipoCita {
  private _CodTipoCita: number;
  private _Nombre: string;

  constructor(codTipoCita: number, nombre: string) {
    this._CodTipoCita = codTipoCita;
    this._Nombre = nombre;
  }

  public get CodTipoCita(): number {
    return this._CodTipoCita;
  }
  public set CodTipoCita(value: number) {
    this._CodTipoCita = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }
}
export default TipoCita;