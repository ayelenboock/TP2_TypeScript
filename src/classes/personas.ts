import type { IPersona } from "../interfaces/Ipersona.js";
export class Persona implements IPersona<string>{
   
    constructor(
        public nombre: string, 
        public apellido: string, 
        public fechaNacimiento: string, 
        public nacionalidad: string, 
        public tieneHijos: boolean,
        public profesion: string,
        public telefono:number
    ) {}
    // 1.2. Método presentarse() con nombre y fecha de nacimiento
    presentarse(){
       return `Nombre: ${this.nombre}, Apellido: ${this.apellido}, Nacimiento: ${this.fechaNacimiento}`;
    }
}