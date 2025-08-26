import type { Material } from "../models/Material.js";

export interface IUsuario {
  readonly id: number;
  nombre: string;
  prestar(material: Material): void;
}
