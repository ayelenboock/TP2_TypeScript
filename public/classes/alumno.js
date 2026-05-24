//2.2 Crea Alumno que herede de Persona y agregue carrera.
import { Persona } from "./personas.js";
export class Alumno extends Persona {
    carrera;
    constructor(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos, profesion, telefono, carrera) {
        super(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos, profesion, telefono);
        this.carrera = carrera;
    }
    presentarse() {
        return ` Soy el alumno ${this.apellido}  ${this.nombre} y estudio la materia ${this.carrera}`;
    }
}
//# sourceMappingURL=alumno.js.map