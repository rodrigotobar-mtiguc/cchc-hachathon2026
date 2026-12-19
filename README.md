# Avance – Investigación, mentoría y base normativa para RAG

## Resumen

En este avance trabajamos en la base de conocimiento del proyecto. Recibimos
mentoría sobre los formatos BIM, revisamos proyectos similares y reunimos la
normativa chilena de las especialidades que el sistema va a coordinar. Esa
documentación se está preparando para cargarla en el módulo RAG (Retrieval
Augmented Generation), que usarán los agentes para responder y fundamentar sus
decisiones.

## 1. Mentoría

### Formatos IFC para BIM
La mentoría nos explicó el formato IFC (Industry Foundation Classes), el
estándar abierto para intercambiar modelos BIM entre software distintos
(Revit, ArchiCAD, Tekla, etc.). Conclusiones para el proyecto:

- Usar IFC como formato de entrada principal de los modelos BIM, porque no
  depende de un software propietario.
- Leer de cada elemento su información (tipo, nivel, especialidad,
  propiedades) además de la geometría, para detectar choques e
  incumplimientos.
- Mantener el soporte para DXF en los proyectos que todavía trabajan en 2D.

### Proyectos similares y diferenciación
La mentoría también nos mostró proyectos similares que ya existen en el
mercado y nos recomendó diferenciarnos. Las líneas que definimos son:

- Normativa chilena integrada: las decisiones se validan contra la
  normativa local vigente, no solo contra reglas geométricas.
- Coordinación agéntica por especialidad: cada especialidad tiene un
  agente que entrega su veredicto con fundamento normativo.
- Trazabilidad: cada decisión queda registrada con la norma o cláusula
  que la respalda.

## 2. Búsqueda de documentación normativa

Recopilamos la normativa aplicable a tres especialidades:

### Estructura
- LGUC y OGUC
- DS 60 y DS 61 (MINVU)
- NCh433 (diseño sísmico, nueva versión 2026)
- NCh3171, NCh1537, NCh432 (viento), NCh2369, NCh1198

### Climatización
- OGUC 4.1.10 (reglamentación térmica)
- OGUC 4.3.x (incendio en ductos)
- NCh3308 y NCh3309
- DS 594, DS 10, DS 66, DS 38
- Planes de descontaminación (PDA)

### Eléctrico
- Normativa SEC para instalaciones eléctricas (en recopilación)

## 3. Implementación de la documentación para RAG

Empezamos a preparar los documentos normativos para cargarlos en el RAG:

1. Recopilación: descarga de las normas y decretos en PDF desde sus
   fuentes oficiales.
2. Clasificación: cada documento se etiqueta por especialidad
   (Estructura, Climatización, Eléctrico) y por tipo (ley, ordenanza,
   decreto, norma NCh).
3. Segmentación (chunking): los documentos se dividen en fragmentos por
   artículo o cláusula, para que el agente pueda citar la parte exacta.
4. Indexación: los fragmentos se cargan en la base de conocimiento de
   cada especialidad, para que su agente los consulte al evaluar un cambio.

## Equipo

- Claudio Tapia
- Max Cantero
- Cristobal Walters
- Claudia Pinto
- Luis Rodrigo Tobar

## Próximos pasos

- Terminar la recopilación de la normativa eléctrica.
- Completar la carga de los documentos en el RAG y probar consultas por
  especialidad.
- Integrar la lectura de modelos IFC con la validación normativa.
