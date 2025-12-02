class Mensaje {
  private _CodMensaje: number;
  private _CodCita: number;
  private _CodRemitente: number;
  private _CodDestinatario: number;
  private _Contenido: string;
  private _FechaEnvio: Date;
  private _Estado: string;

  constructor(codMensaje: number,codRemitente: number,contenido: string,fechaEnvio: Date,codCita: number,codDestinatario: number,
    estado: string) {
    this._CodMensaje = codMensaje;
    this._CodCita = codCita;
    this._CodRemitente = codRemitente;
    this._CodDestinatario = codDestinatario;
    this._Contenido = contenido;
    this._FechaEnvio = fechaEnvio;
    this._Estado = estado;
  }

  public get CodMensaje(): number {
    return this._CodMensaje;
  }
  public set CodMensaje(value: number) {
    this._CodMensaje = value;
  }

  public get CodCita(): number{
    return this._CodCita;
  }
  public set CodCita(value: number) {
    this._CodCita = value;
  }

  public get CodRemitente(): number {
    return this._CodRemitente;
  }
  public set CodRemitente(value: number) {
    this._CodRemitente = value;
  }

  public get CodDestinatario(): number{
    return this._CodDestinatario;
  }
  public set CodDestinatario(value: number) {
    this._CodDestinatario = value;
  }

  public get Contenido(): string {
    return this._Contenido;
  }
  public set Contenido(value: string) {
    this._Contenido = value;
  }

  public get FechaEnvio(): Date {
    return this._FechaEnvio;
  }
  public set FechaEnvio(value: Date) {
    this._FechaEnvio = value;
  }

  public get Estado(): string{
    return this._Estado;
  }
  public set Estado(value: string) {
    this._Estado = value;
  }
}

export default Mensaje;
