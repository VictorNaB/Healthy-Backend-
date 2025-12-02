class RelRolFuncionalidad {
  private _CodRol: number;
  private _CodFuncionalidad: number;

  constructor(codRol: number, codFuncionalidad: number) {
    this._CodRol = codRol;
    this._CodFuncionalidad = codFuncionalidad;
  }

  public get CodRol(): number {
    return this._CodRol;
  }
  public set CodRol(value: number) {
    this._CodRol = value;
  }

  public get CodFuncionalidad(): number {
    return this._CodFuncionalidad;
  }
  public set CodFuncionalidad(value: number) {
    this._CodFuncionalidad = value;
  }
}
export default RelRolFuncionalidad;
