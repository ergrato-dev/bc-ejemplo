# 🚀 Proyecto Semanal — Catálogo con Reporte de Inventario

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## 🎯 Objetivo

Construir una herramienta de línea de comandos (CLI) que lea un catálogo
desde un archivo JSON, calcule un resumen y una lista de alertas de
inventario bajo, y escriba un reporte — todo con **Node.js + TypeScript +
async/await**.

---

## 📋 Tu Dominio Asignado

**El instructor te asigna un dominio específico.** El código `starter/`
trabaja con un recurso genérico llamado `Item`.

Cuando recibas tu dominio, renombra:
- `Item` → el recurso principal de tu dominio (ej. `Book`, `Medicine`)
- `items.json` → el archivo de datos de tu dominio (ej. `books.json`)
- Los campos de `Item` → atributos propios de tu recurso

### 💡 Ejemplos de Adaptación por Dominio

| Dominio | Recurso | Campos |
|---------|---------|--------|
| Biblioteca | `Book` | `title`, `author`, `genre`, `available`, `stock` |
| Farmacia | `Medicine` | `name`, `category`, `price`, `stock`, `requiresPrescription` |
| Gimnasio | `Member` | `name`, `plan`, `active`, `monthlyFee` |

---

## ✅ Requisitos Funcionales

### RF-01 — Leer el catálogo

Leer `data/items.json` con `fs/promises`.

### RF-02 — Resumen del catálogo

Calcular y mostrar: total de ítems, disponibles vs no disponibles, y el
ítem con menor `stock`.

### RF-03 — Alertas de inventario bajo

Listar los ítems con `stock` menor o igual a un umbral recibido por
argumento (`--umbral 3`, default `5`).

### RF-04 — Reporte de salida

Escribir el resumen + las alertas en `output/report.json`.

### RF-05 — Manejo de errores

Si `items.json` no existe, mostrar un error descriptivo y terminar con
`process.exit(1)` — sin stack trace crudo.

---

## 🛠️ Entregables

1. Código funcional — `pnpm build` sin errores de TypeScript.
2. `data/items.json` adaptado a tu dominio (mínimo 8 registros).
3. `output/report.json` generado por una corrida real.
4. README del `starter/` actualizado con tu dominio.

## ⏱️ Tiempo estimado: 2 horas

---

## 🧪 Cómo correr el proyecto

```bash
cd 3-proyecto/starter
pnpm install
pnpm dev                  # resumen + alertas con umbral por defecto
pnpm dev -- --umbral 3    # con umbral propio
```

---

## 📊 Criterios de Evaluación

| Criterio | Peso |
|----------|------|
| Lee y parsea `items.json` correctamente | 25% |
| Calcula el resumen del catálogo | 20% |
| Alertas de inventario bajo con `--umbral` | 25% |
| Escribe `output/report.json` correctamente | 20% |
| Manejo de errores | 10% |
