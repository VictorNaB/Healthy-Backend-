class Pago {
  private _CodPago: number;
  private _CodCita: number;
  private _CodUsuario: number;
  private _CodMetodoPago: number;
  private _Monto: number;
  private _FechaPago: Date;
  private _Comprobante: string;

  constructor(codPago: number,codCita: number,codUsuario: number,codMetodoPago: number,monto: number,fechaPago: Date,
    comprobante: string) {
    this._CodPago = codPago;
    this._CodCita = codCita;
    this._CodUsuario = codUsuario;
    this._CodMetodoPago = codMetodoPago;
    this._Monto = monto;
    this._FechaPago = fechaPago;
    this._Comprobante = comprobante;
  }

  public get CodPago(): number {
    return this._CodPago;
  }
  public set CodPago(value: number) {
    this._CodPago = value;
  }

  public get CodCita(): number{
    return this._CodCita;
  }
  public set CodCita(value: number) {
    this._CodCita = value;
  }

  public get CodUsuario(): number{
    return this._CodUsuario;
  }
  public set CodUsuario(value: number) {
    this._CodUsuario = value;
  }

  public get CodMetodoPago(): number{
    return this._CodMetodoPago;
  }
  public set CodMetodoPago(value: number) {
    this._CodMetodoPago = value;
  }

  public get Monto(): number{
    return this._Monto;
  }
  public set Monto(value: number) {
    this._Monto = value;
  }

  public get FechaPago(): Date{
    return this._FechaPago;
  }
  public set FechaPago(value: Date) {
    this._FechaPago = value;
  }

  public get Comprobante(): string{
    return this._Comprobante;
  }
  public set Comprobante(value: string) {
    this._Comprobante = value;
  }
}
export default Pago;