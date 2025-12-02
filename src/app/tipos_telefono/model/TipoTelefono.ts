class TipoTelefono {
  private _CodTipoTelefono: number;
  private _Nombre: string;

  constructor(codTipoTelefono: number, nombre: string) {
    this._CodTipoTelefono = codTipoTelefono;
    this._Nombre = nombre;
  }

  public get CodTipoTelefono(): number {
    return this._CodTipoTelefono;
  }
  public set CodTipoTelefono(value: number) {
    this._CodTipoTelefono = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }
}
export default TipoTelefono;