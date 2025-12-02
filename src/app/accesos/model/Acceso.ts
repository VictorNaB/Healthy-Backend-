class Acceso{
    private _CodUsuario: number;
    private _CorreoAcceso: string;
    private _ContrasenaAcceso: string;


    constructor(codUsuario:number, correoAcceso:string, contraseñaAcceso:string){
        this._CodUsuario=codUsuario;
        this._CorreoAcceso=correoAcceso;
        this._ContrasenaAcceso= contraseñaAcceso;
    }
    public get ContrasenaAcceso(): string {
        return this._ContrasenaAcceso;
    }
    public set ContrasenaAcceso(value: string) {
        this._ContrasenaAcceso = value;
    }
    public get CorreoAcceso(): string {
        return this._CorreoAcceso;
    }
    public set CorreoAcceso(value: string) {
        this._CorreoAcceso = value;
    }
    public get CodUsuario(): number {
        return this._CodUsuario;
    }
    public set CodUsuario(value: number) {
        this._CodUsuario = value;
    }

}

export default Acceso;