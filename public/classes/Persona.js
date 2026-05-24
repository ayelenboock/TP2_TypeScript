export class Persona {
    nombre;
    apellido;
    fechaNacimiento;
    nacionalidad;
    tieneHijos;
    constructor(nombre, apellido, fechaNacimiento, nacionalidad, tieneHijos) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
        this.nacionalidad = nacionalidad;
        this.tieneHijos = tieneHijos;
    }
    // 1.2. Método presentarse() con nombre y fecha de nacimiento
    presentarse() {
        return `Nombre: ${this.nombre}, Apellido: ${this.apellido}, Nacimiento: ${this.fechaNacimiento}`;
    }
}
//# sourceMappingURL=Persona.js.map