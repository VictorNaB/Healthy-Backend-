class Especialidad {
  private _CodEspecialidad: number;
  private _Nombre: string;

  constructor(codEspecialidad: number, nombre: string) {
    this._CodEspecialidad = codEspecialidad;
    this._Nombre = nombre;
  }

  public get CodEspecialidad(): number {
    return this._CodEspecialidad;
  }
  public set CodEspecialidad(value: number) {
    this._CodEspecialidad = value;
  }

  public get Nombre(): string {
    return this._Nombre;
  }
  public set Nombre(value: string) {
    this._Nombre = value;
  }
}

export default Especialidad;