# bc-ejemplo

Ejemplo completo, de punta a punta, del proceso semanal de evaluación
(`eval-semanal`) — no es un bootcamp real con contenido curricular, es el
repo que le muestras a un aprendiz nuevo (o usas tú para probar el flujo)
cuando necesita ver, con un caso concreto, cómo se ve todo el ciclo:
dominio asignado → especificación de la semana → entrega → evaluación.

## Qué hay aquí

Una sola semana (`bootcamp/week-01-fundamentos-nodejs/`), con la misma
estructura que un bootcamp real (`3-proyecto/README.md` +
`rubrica-evaluacion.md`, que es lo que `eval-semanal` lee para evaluar) pero
sin el resto del contenido pedagógico (teoría, prácticas, glosario) — eso es
autoría de curso, un trabajo aparte de este ejemplo de proceso.

## La entrega de ejemplo

La implementación completa y funcional de esta semana (lo que un aprendiz
entregaría) vive en un repo aparte:
**[bc-ejemplo-entrega](https://github.com/ergrato-dev/bc-ejemplo-entrega)**,
rama `week-01` — para que el flujo de `eval-semanal` se pueda ejecutar de
verdad (clonar + evaluar con Claude), no solo describir.

## Dominio usado

**Biblioteca** (`Book`: `title`, `author`, `genre`, `available`) — el mismo
dominio reservado que ya aparece como ejemplo en las plantillas reales de
`3-proyecto/README.md` de los demás bootcamps.
