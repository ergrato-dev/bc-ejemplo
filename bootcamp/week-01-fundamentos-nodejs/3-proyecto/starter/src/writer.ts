import type { Report } from "./types.js";

// TODO (RF-04): escribir el reporte en output/report.json con fs/promises.
export async function writeReport(_report: Report, _path: string): Promise<void> {
  throw new Error("writeReport no implementado");
}
