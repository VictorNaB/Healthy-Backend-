class UsuarioEspecialidad {
  private _CodUsuario: number;
  private _CodEspecialidad: number;

  constructor(codUsuario: number, codEspecialidad: number) {
    this._CodUsuario = codUsuario;
    this._CodEspecialidad = codEspecialidad;
  }

  public get CodUsuario(): number {
    return this._CodUsuario;
  }
  public set CodUsuario(value: number) {
    this._CodUsuario = value;
  }

  public get CodEspecialidad(): number {
    return this._CodEspecialidad;
  }
  public set CodEspecialidad(value: number) {
    this._CodEspecialidad = value;
  }
}
export default UsuarioEspecialidad;