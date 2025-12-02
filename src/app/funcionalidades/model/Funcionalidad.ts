class Funcionalidad {
  private _codFuncionalidad: number;
  private _nombreFuncionalidad: string;
  private _urlFuncionalidad: string;


  constructor(codFuncionalidad: number, nombreFuncionalidad: string, urlFuncionalidad: string) {
    this._codFuncionalidad = codFuncionalidad;
    this._nombreFuncionalidad = nombreFuncionalidad;
    this._urlFuncionalidad = urlFuncionalidad;
  }

  public get codFuncionalidad(): number {
    return this._codFuncionalidad;
  }

  public set codFuncionalidad(codFuncionalidad: number) {
    this._codFuncionalidad = codFuncionalidad;
  }

  public get nombreFuncionalidad(): string {
    return this._nombreFuncionalidad;
  }

  public set nombreFuncionalidad(nombreFuncionalidad: string) {
    this._nombreFuncionalidad = nombreFuncionalidad;
  }
  public get urlFuncionalidad(): string {
    return this._urlFuncionalidad;
  }
  public set urlFuncionalidad(value: string) {
    this._urlFuncionalidad = value;
  }

}

export default Funcionalidad;