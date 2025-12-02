import Express from "express";
import cors from "cors";
import morgan from "morgan";
import rutalRolApi from "../../app/rol/route/RutaRol";
import rutaAccesoApi from "../../app/accesos/route/RutaAcceso";
import rutaTipoCitaApi from "../../app/tipos_cita/route/RutaTipoCita";
import rutaTipoDocumentoApi from "../../app/tipos_documento/route/RutaTipoDocumento";
import rutaTipoTelefonoApi from "../../app/tipos_telefono/route/RutaTipoTelefono";
import rutaTratamientoApi from "../../app/tratamientos/route/RutaTratamiento";
import rutaUsuarioApi from "../../app/Usuarios/route/RutaUsuario";
import rutaUsuarioEspecialidadApi from "../../app/usuario_especialidad/route/RutaUsuarioEspecialidad";
import rutaCitaApi from "../../app/citas/route/RutaCitas";
import rutaDisponibilidadApi from "../../app/disponibilidad/route/RutaDisponibilidad";
import rutaEncuestaApi from "../../app/encuestas/route/RutaEncuesta";
import rutaEspecialidadApi from "../../app/especialidades/route/RutaEspecialidad";
import rutaFuncionalidadApi from "../../app/funcionalidades/route/RutaFuncionalidad";
import rutaHistorialClinicoApi from "../../app/historial_clinico/route/RutaHistorialClinico";
import rutaMensajeApi from "../../app/mensajes/route/RutaMensaje";
import rutaMetodoPagoApi from "../../app/metodos_pago/route/RutaMetodoPago";
import rutaNotaSesionApi from "../../app/notas_sesion/route/RutaNotaSesion";
import rutaPagosApi from "../../app/pagos/route/RutaPagos";
import rutaRelUsuarioEncuestaApi from "../../app/rel_usuario_encuesta/route/RutaRelUsuarioEncuesta";
import rutaRolFuncionalidadApi from "../../app/roles_funcionalidades/route/RutaRelRolFuncionalidad";
import rutaDetalleTratamientoApi from "../../app/detalle_tratamiento/route/RutaDetalleTratamiento";
class Servidor{

    public app: Express.Application

    constructor(){
        this.app= Express();
        
        this.app.set("PORT", 3123); //Solo se usa el set para el puerto
        this.app.use(cors());
        this.app.use(morgan("dev"));
        this.app.use(Express.json({limit:"100Mb"}));
        this.app.use(Express.urlencoded({extended:true}));

        this.app.use("/api/rol",rutalRolApi);
        this.app.use("/api/Accesos",rutaAccesoApi);
        this.app.use("/api/citas",rutaCitaApi);
        this.app.use("/api/disponibilidad",rutaDisponibilidadApi);
        this.app.use("/api/encuestas",rutaEncuestaApi);
        this.app.use("/api/especialidades",rutaEspecialidadApi);
        this.app.use("/api/funcionalidades",rutaFuncionalidadApi);
        this.app.use("/api/historialclinico",rutaHistorialClinicoApi);
        this.app.use("/api/mensajes",rutaMensajeApi);
        this.app.use("/api/metodospago",rutaMetodoPagoApi);
        this.app.use("/api/notasesion",rutaNotaSesionApi);
        this.app.use("/api/pagos",rutaPagosApi);
        this.app.use("/api/RelUsuarioEncuesta",rutaRelUsuarioEncuestaApi);
        this.app.use("/api/RolFuncionalidad",rutaRolFuncionalidadApi);
        this.app.use("/api/TiposCita",rutaTipoCitaApi);
        this.app.use("/api/TiposDocumento",rutaTipoDocumentoApi);
        this.app.use("/api/TiposTelefono",rutaTipoTelefonoApi);
        this.app.use("/api/Tratamientos",rutaTratamientoApi);
        this.app.use("/api/Usuarios",rutaUsuarioApi);
        this.app.use("/api/DetalleTratamiento",rutaDetalleTratamientoApi);
        this.app.use("/api/UsuariosEspecialidad",rutaUsuarioEspecialidadApi);
    }


    public arranquelo():void{
        this.app.listen(this.app.get("PORT"), ()=>{
            console.log("Listo el backend en el puerto", this.app.get("PORT"))
        });
    }



}

//Siempre que este programando en api tienes que exportar algo

export default Servidor;