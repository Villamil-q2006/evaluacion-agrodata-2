# Respuestas del estudiante

## 1. ¿Que funcion cumple cada libreria usada?

PapaParse: Permite parsear y transformar cadenas o archivos de formato CSV a objetos estructurados de JavaScript de forma eficiente.

Chart.js: Facilita la renderización de gráficos estadísticos e interactivos en la interfaz web mediante el elemento canvas de HTML5.

SweetAlert2: Reemplaza las alertas nativas del navegador por ventanas emergentes (modales) estilizadas, animadas y personalizables.

Font Awesome: Proporciona una suite completa de iconos vectoriales escalables mediante clases CSS para enriquecer la interfaz visual.

jsPDF: Permite la generación y exportación dinámica de documentos en formato PDF directamente desde el entorno de ejecución del cliente (JavaScript).

## 2. ¿Que diferencia hay entre CSV y JSON?

Respuesta: CSV (Comma-Separated Values) es un formato plano basado en texto donde cada línea representa una fila y los campos se dividen comúnmente por comas, ideal para estructuras tabulares simples. JSON (JavaScript Object Notation) es un formato jerárquico basado en pares clave-valor que admite anidamiento de datos complejos, arreglos y tipados variados, facilitando el intercambio de información estructural en la web.

## 3. ¿Que significa integridad de informacion?

Respuesta: Hace referencia a la exactitud, consistencia, completitud y validez de los datos a lo largo de su ciclo de vida. Garantiza que la información no haya sido alterada de forma malintencionada o accidental, y que cumpla con las reglas de negocio establecidas antes de ser procesada.

## 4. Menciona tres errores encontrados en los datos

1. Presencia de valores numéricos negativos en campos de cantidades donde solo son válidos enteros positivos.
2. Campos obligatorios vacíos o nulos en filas correspondientes a registros de producción rural.
3. Incoherencia en los tipos de datos, tales como números escritos en formato de texto plano dentro del archivo JSON o CSV.

## 5. ¿Que validacion agregaste en JavaScript y por que?

Respuesta: Se completaron las validaciones en `js/validators.js` para interceptar datos nulos, verificar que los strings no contengan caracteres incompatibles y asegurar que los campos numéricos sean estrictamente mayores o iguales a cero. Esto evita que cálculos estadísticos posteriores en los KPIs o reportes se corrompan.

## 6. ¿Por que no es recomendable guardar datos sin revisarlos?

Respuesta: Guardar datos sin previa sanitización e inspección introduce "ruido" y corrupción en la base de datos, lo que invalida análisis posteriores (KPIs erróneos), puede provocar fallas críticas de ejecución en la aplicación y compromete la toma de decisiones basada en datos.

## 7. ¿Como ayuda la organizacion de carpetas a mantener un proyecto?

Respuesta: La separación clara de responsabilidades (datos en `data/`, lógica en `js/`, estilos en `css/`) incrementa la escalabilidad del software, facilita la localización ágil de fallas, estandariza el trabajo colaborativo y permite que herramientas de automatización localicen dependencias de manera predecible.
