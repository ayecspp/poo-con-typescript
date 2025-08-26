import type { IUsuario } from "../interfaces/IUsuario.js";
import type { Material } from "../interfaces/IBibliotecaItem.js";

export abstract class Usuario implements IUsuario {
  readonly id: number;
  nombre: string;

  constructor(id: number, nombre:string) {
    this.id = id;
    this.nombre = nombre;
  }
  
  prestar(material: Material): void 
  mostrarPrestados(): void;
  mostrarUltimaPrestacion (): void;
 
}