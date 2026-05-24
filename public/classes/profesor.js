//2.1 Crea Profesor que herede de Persona y agregue materia. 
import { Persona } from "./personas.js";
export class Profesor extends Persona {
    materia;
    constructor(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos, profesion, telefono, materia) {
        super(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos, profesion, telefono);
        this.materia = materia;
    }
    presentarse() {
        return `Soy el profesor ${this.apellido} y dicto la materia ${this.materia}`;
    }
}
//# sourceMappingURL=profesor.js.map