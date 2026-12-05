CENSO ESCOLAR 2026-2027 - PAQUETE DE TRABAJO

ESTRUCTURA

index.html
catalogos/
  sexo.js
  educacion.js
  escuelas.js
  discapacidad.js
  situacion.js
datos/
  base_referencia_2023-24.json   (para el período 2024-2025)
  base_referencia_2024-25.json   (para el período 2025-2026)
  base_referencia_2025-26.json   (para el período 2026-2027)

IMPORTANTE
1. Copiar los archivos JSON de referencia correspondientes dentro de la carpeta datos/.
2. Mantener exactamente los nombres indicados, incluida la extensión .json.
3. Abrir el sistema desde un servidor web o desde GitHub Pages. La carga automática usa fetch() y no funciona de forma confiable abriendo index.html directamente con file://.
4. La referencia se lee desde datos/ y no se modifica. El sistema crea/recupera una copia de trabajo independiente en el almacenamiento local del navegador.
5. Los cambios guardados en localStorage pertenecen a ese navegador y equipo. Para trasladarlos a otra computadora, usar las opciones de exportación.
6. Los catálogos editables están en catalogos/. Las escuelas se agregan automáticamente desde la base de referencia; también se pueden incorporar denominaciones en escuelas.js.

FLUJO
Período -> carga automática de la referencia -> Radio -> Equipo -> Trabajo de campo.
Los domicilios se asignan a un equipo mediante equipoOrigen, equiposOrigen o manzanasAsignadasPorEquipo. No se usa manzana individual para inferir el equipo.
