//2.2 Crea Alumno que herede de Persona y agregue carrera.
import { Persona } from "./personas.js";
export class Alumno extends Persona {
    constructor(
        nombre:string, 
        apellido:string, 
        fechaNacimiento:string, 
        nacionalidad:string, 
        tieneHijos:boolean, 
        profesion: string,
        telefono:number,
        public carrera : string,
    ){
        super(nombre,apellido,fechaNacimiento,nacionalidad,tieneHijos,profesion,telefono)
    }
    presentarse() { //creo que aca deberia decir y estudio la carrera, pero en el pdf dice y estudio la materia
        return ` Soy el alumno ${this.apellido }  ${this.nombre} y estudio la materia ${this.carrera}`;
   
    }
}