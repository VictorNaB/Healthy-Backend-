class RelUsuarioEncuesta {
  private _CodUsuario: number;
  private _CodEncuesta: number;

  constructor(codUsuario: number, codEncuesta: number) {
    this._CodUsuario = codUsuario;
    this._CodEncuesta = codEncuesta;
  }

  public get CodUsuario(): number {
    return this._CodUsuario;
  }
  public set CodUsuario(value: number) {
    this._CodUsuario = value;
  }

  public get CodEncuesta(): number {
    return this._CodEncuesta;
  }
  public set CodEncuesta(value: number) {
    this._CodEncuesta = value;
  }
}

export default RelUsuarioEncuesta;
