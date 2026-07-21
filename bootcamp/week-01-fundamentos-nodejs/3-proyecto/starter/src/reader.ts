import type { Item } from "./types.js";

// TODO (RF-01): leer el archivo con fs/promises (no fs.readFileSync).
// TODO (RF-05): si el archivo no existe, mostrar un error descriptivo y
// terminar con process.exit(1) — sin dejar pasar el stack trace crudo.
export async function readCatalog(_path: string): Promise<Item[]> {
  throw new Error("readCatalog no implementado");
}
