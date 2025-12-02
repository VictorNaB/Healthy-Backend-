class MetodoPago {
  private _CodMetodoPago: number;
  private _Nombre: string;

  constructor(codMetodoPago: number, nombre: string) {
    this._CodMetodoPago = codMetodoPago;
    this._Nombre = nombre;
  }

  public get CodMetodoPago(): number {
    return this._CodMetodoPago;
  }
  public set CodMetodoPago(value: number) {
    this._CodMetodoPago = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }
}
export default MetodoPago;
