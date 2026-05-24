//2.1 Crea Profesor que herede de Persona y agregue materia. 
import { Persona } from "./personas.js";
export class Profesor extends Persona {
    constructor(
        nombre:string, 
        apellido:string, 
        fechaNacimiento:string, 
        nacionalidad:string, 
        tieneHijos:boolean, 
        profesion: string,
        telefono:number,
        public materia :string,
    ){
        super(nombre,apellido,fechaNacimiento,nacionalidad,tieneHijos,profesion,telefono)
    }
    presentarse() {
       return `Soy el profesor ${this.apellido} y dicto la materia ${this.materia}`; 
    }
}
