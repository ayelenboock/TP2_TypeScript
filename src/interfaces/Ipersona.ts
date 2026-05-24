export interface IPersona<T> {
    nombre: string;
    apellido: string; 
    fechaNacimiento: string; 
    nacionalidad: string; 
    tieneHijos: boolean; 
    presentarse(): string; // Obligar a crear el método
}
