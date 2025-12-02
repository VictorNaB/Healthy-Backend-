class Usuario {

  private _codUsuario: number;
  private _nombres: string;
  private _apellidos: string;
  private _fechaNacimiento: Date;
  private _genero: string;
  private _direccion: string;
  private _numeroTelefono: string;
  private _codTipoTelefono: number;
  private _codTipoDocumento: number;
  private _numeroDocumento: string;
  private _numeroLicencia: string;
  private _codRol: number;

  constructor(
    codUsuario: number,
    nombres: string,
    apellidos: string,
    fechaNacimiento: Date,
    genero: string,
    direccion: string,
    numeroTelefono: string,
    codTipoTelefono: number,
    codTipoDocumento: number,
    numeroDocumento: string,
    numeroLicencia: string,
    codRol: number
  ) {
    this._codUsuario = codUsuario;
    this._nombres = nombres;
    this._apellidos = apellidos;
    this._fechaNacimiento = fechaNacimiento;
    this._genero = genero;
    this._direccion = direccion;
    this._numeroTelefono = numeroTelefono;
    this._codTipoTelefono = codTipoTelefono;
    this._codTipoDocumento = codTipoDocumento;
    this._numeroDocumento = numeroDocumento;
    this._numeroLicencia = numeroLicencia;
    this._codRol = codRol;
  }

  // Getters y Setters
  public get codUsuario(): number {
    return this._codUsuario;
  }
  public set codUsuario(value: number) {
    this._codUsuario = value;
  }

  public get nombres(): string {
    return this._nombres;
  }
  public set nombres(value: string) {
    this._nombres = value;
  }

  public get apellidos(): string {
    return this._apellidos;
  }
  public set apellidos(value: string) {
    this._apellidos = value;
  }

  public get fechaNacimiento(): Date {
    return this._fechaNacimiento;
  }
  public set fechaNacimiento(value: Date) {
    this._fechaNacimiento = value;
  }

  public get genero(): string {
    return this._genero;
  }
  public set genero(value: string) {
    this._genero = value;
  }

  public get direccion(): string {
    return this._direccion;
  }
  public set direccion(value: string) {
    this._direccion = value;
  }

  public get numeroTelefono(): string {
    return this._numeroTelefono;
  }
  public set numeroTelefono(value: string) {
    this._numeroTelefono = value;
  }

  public get codTipoTelefono(): number {
    return this._codTipoTelefono;
  }
  public set codTipoTelefono(value: number) {
    this._codTipoTelefono = value;
  }

  public get codTipoDocumento(): number {
    return this._codTipoDocumento;
  }
  public set codTipoDocumento(value: number) {
    this._codTipoDocumento = value;
  }

  public get numeroDocumento(): string {
    return this._numeroDocumento;
  }
  public set numeroDocumento(value: string) {
    this._numeroDocumento = value;
  }

  public get numeroLicencia(): string {
    return this._numeroLicencia;
  }
  public set numeroLicencia(value: string) {
    this._numeroLicencia = value;
  }

  public get codRol(): number {
    return this._codRol;
  }
  public set codRol(value: number) {
    this._codRol = value;
  }
}

export default Usuario;
