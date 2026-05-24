export class Persona {
    nombre;
    apellido;
    fechaNacimiento;
    nacionalidad;
    tieneHijos;
    profesion;
    telefono;
    constructor(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos, profesion, telefono) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.nacionalidad = nacionalidad;
        this.tieneHijos = tieneHijos;
        this.profesion = profesion;
        this.telefono = telefono;
    }
    // 1.2. Método presentarse() con nombre y fecha de nacimiento
    presentarse() {
        return `Nombre: ${this.nombre}, Apellido: ${this.apellido}, Nacimiento: ${this.fechaNacimiento}`;
    }
}
//# sourceMappingURL=personas.js.map