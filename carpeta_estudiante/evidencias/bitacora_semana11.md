# Bitacora Semana 11 - Manejo de archivos y datos simples

## Nombre del estudiante

Juan José Villamil Quintero

## 1. Preparacion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri la carpeta en VS Code | Estructura visible en el explorador de archivos. | evidencias dentro de la carpeta de evidencias. |
| Ejecute `node -v` y `npm -v` | Node v18+ y NPM operativos en la máquina local. |  evidencias dentro de la carpeta de evidencias. |
| Ejecute `npm install` | Descarga exitosa del directorio node_modules. | evidencias dentro de la carpeta de evidencias.  |
| Ejecute `npm run setup:libs` | Generación e inserción de archivos en la carpeta vendor/. | evidencias dentro de la carpeta de evidencias.  |
| Ejecute `npm run start` | Servidor web local inicializado en el puerto 5500. | evidencias dentro de la carpeta de evidencias.  |

## 2. Revision de librerias

| Libreria | ¿Cargo correctamente? | Evidencia o error encontrado |
|---|---|---|
| PapaParse | si | ninguno |
| Chart.js | si | ninguno |
| SweetAlert2 | si | ninguno |
| Font Awesome | si | ninguno |
| jsPDF | si | ninguno |

## 3. Revision del archivo CSV

Archivo revisado: `data/produccion_base.csv`

| Registro | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| Fila con Cantidad Negativa | Valor numérico menor a cero | Integridad de datos | Modificar valor a su contraparte absoluta positiva o descartar el registro. |

## 4. Revision del archivo JSON

Archivo revisado: `data/inventario_base.json`

| Item | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| Item con cantidad string | Número encerrado en comillas ("45") | Tipo de dato incorrecto | Aplicar parseInt() o cambiar el origen del JSON a tipo Number puro. |

## 5. Modificaciones realizadas en codigo

| Archivo | TODO o seccion modificada | Cambio realizado | Resultado obtenido |
|---|---|---|---|
| js/validators.js | TODO-ESTUDIANTE (01 al 06) | Implementación de operadores condicionales y comparaciones estrictas. | Filtrado correcto de registros corruptos en KPIs (7 errores, 3 advertencias). | |  |  |
| js/reports.js | TODO-ESTUDIANTE (07 y 08) | Inicialización del objeto `new window.jspdf.jsPDF()` e inyección de conclusión técnica. | Descarga limpia de los archivos TXT y PDF en el navegador. |

## 6. Conclusiones

Escribe una conclusion de 8 a 12 lineas sobre la importancia de manejar archivos, datos simples e integridad de informacion.

La correcta manipulación de archivos y datos simples, junto con la estricta validación de su integridad, constituye la base fundamental de cualquier sistema de información confiable. En entornos reales, las aplicaciones interactúan de manera constante con fuentes externas de datos que frecuentemente contienen inconsistencias, valores nulos o formatos corruptos debido a fallas humanas o del sistema de origen. Implementar capas lógicas de validación exhaustivas en JavaScript garantiza que la aplicación sea resiliente, evitando la propagación de errores aritméticos en los dashboards de inteligencia de negocios (KPIs) y asegurando reportes corporativos fidedignos. Asimismo, la correcta asimilación y diagnóstico de las dependencias locales mediante herramientas de consola optimiza significativamente la arquitectura de software y el despliegue del proyecto.