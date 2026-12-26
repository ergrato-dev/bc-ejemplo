# Rúbrica de Evaluación — Semana 01: Fundamentos de Node.js (ejemplo)

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 📊 Distribución de Evidencias

| Tipo | Peso | Instrumento |
|------|:----:|-------------|
| Producto 📦 | 100% | Proyecto semanal entregado |

**Nota**: en este repo de ejemplo solo se modela la evidencia de Producto —
es la única que `eval-semanal` evalúa automáticamente (Conocimiento y
Desempeño, en un bootcamp real, se califican aparte, en clase).

---

## 📦 Producto (100%)

### Catálogo con Reporte de Inventario

| Criterio | Descripción | Puntaje |
|----------|-------------|:-------:|
| **Compilación** | El proyecto compila sin errores (`pnpm build`) | 15 |
| **RF-01 — Lectura** | Lee `items.json` con `fs/promises` (no `readFileSync`) | 15 |
| **RF-02 — Resumen** | Calcula total, disponibles/no disponibles y el ítem de menor stock | 20 |
| **RF-03 — Alertas** | Filtra por `--umbral` correctamente, con valor por defecto | 20 |
| **RF-04 — Reporte** | Escribe `output/report.json` con la forma esperada | 15 |
| **RF-05 — Errores** | Maneja el archivo faltante con mensaje descriptivo y `exit(1)` | 10 |
| **Adaptación al dominio** | El recurso, los campos y los datos reflejan el dominio asignado, no el genérico `Item` del starter | 5 |
| **Total** | | **100** |

### Penalizaciones

| Situación | Penalización |
|-----------|:------------:|
| Entrega fuera de plazo (por día) | -10 puntos |
| Implementación no adaptada al dominio asignado (sigue siendo `Item`) | -20 puntos |
| Código copiado de otro aprendiz | Nota 0 en Producto |

---

## 📅 Fecha de Entrega

Según el calendario de la ficha — 2 días calendario antes de la próxima
clase, hasta las 11:59pm. Rama esperada: `week-01`.
