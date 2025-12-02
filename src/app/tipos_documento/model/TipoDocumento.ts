class TipoDocumento {
  private _CodTipoDocumento: number;
  private _Nombre: string;

  constructor(codTipoDocumento: number, nombre: string) {
    this._CodTipoDocumento = codTipoDocumento;
    this._Nombre = nombre;
  }

  public get CodTipoDocumento(): number {
    return this._CodTipoDocumento;
  }
  public set CodTipoDocumento(value: number) {
    this._CodTipoDocumento = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }
}
export default TipoDocumento;