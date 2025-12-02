class Encuesta {
  private _CodEncuesta: number;
  private _Nombre: string;
  private _LinkEncuesta: string;
  private _Descripcion: string;

  constructor(codEncuesta: number, nombre: string, linkEncuesta: string, descripcion: string) {
    this._CodEncuesta = codEncuesta;
    this._Nombre = nombre;
    this._LinkEncuesta = linkEncuesta;
    this._Descripcion = descripcion;
  }

  public get CodEncuesta(): number {
    return this._CodEncuesta;
  }
  public set CodEncuesta(value: number) {
    this._CodEncuesta = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }

  public get LinkEncuesta(): string{
    return this._LinkEncuesta;
  }
  public set LinkEncuesta(value: string) {
    this._LinkEncuesta = value;
  }

  public get Descripcion(): string{
    return this._Descripcion;
  }
  public set Descripcion(value: string) {
    this._Descripcion = value;
  }
}
export default Encuesta;