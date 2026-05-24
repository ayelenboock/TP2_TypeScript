import type { IPersona } from "../interfaces/Ipersona.js";
export declare class Persona implements IPersona<string> {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    nacionalidad: string;
    tieneHijos: boolean;
    profesion: string;
    telefono: number;
    constructor(nombre: string, apellido: string, fechaNacimiento: string, nacionalidad: string, tieneHijos: boolean, profesion: string, telefono: number);
    presentarse(): string;
}
//# sourceMappingURL=personas.d.ts.map