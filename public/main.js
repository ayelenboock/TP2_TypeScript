import { Persona } from "./classes/personas.js";
import { Alumno } from "./classes/alumno.js";
import { Profesor } from "./classes/profesor.js";
// 1.5. Crear una Persona y mostrarla en la consola
const personaUno = new Persona('Paquita', 'Rosales', '23/05/1989', 'Argentina', false, 'Ama de casa', 542944567865);
console.log(personaUno);
console.log(personaUno.presentarse());
//2.4. Instanciar cada objeto y mostrarlo en consola. 
const profesora = new Profesor('Luisa', 'Caramelo', '12/01/1967', 'Chilena', true, 'Profesora', 56954469378, 'Revolución Solar');
console.log(profesora);
console.log(profesora.presentarse());
const alumna = new Alumno('Juan', 'Elio', '05/07/2000', 'Argentino', false, 'Estudiante', 5492944678976, 'Astrología');
console.log(alumna);
console.log(alumna.presentarse());
const person = new Persona('Raphael', 'Souza', '05/09/1982', 'brasilero', true, 'kinesiologo', 55999998976);
console.log(person);
console.log(person.presentarse());
//# sourceMappingURL=main.js.map