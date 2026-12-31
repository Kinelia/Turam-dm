TURÁM · CUADERNO DEL DIRECTOR · V0.1
===================================
Este paquete contiene exclusivamente la interfaz, sin guion, secretos,
imágenes de la campaña ni progreso.

Para probar localmente: abre index.html en un navegador de escritorio.
Para instalar en iPad: aloja el contenido de este paquete en una página
estática HTTPS, por ejemplo un repositorio dedicado. Abre esa dirección
en Safari y usa Añadir a pantalla de inicio. Importa el archivo JSON
privado desde Configuración. El modo sin conexión requiere que el
service worker haya terminado de instalar la aplicación.

NO subas el JSON privado, la copia HTML privada ni las copias de seguridad
al repositorio público. La aplicación no tiene autenticación. La interfaz
es pública; los datos se conservan en IndexedDB de ese navegador y origen.

Exporta una copia de seguridad después de cada sesión. El almacenamiento
local puede borrarse o perderse, y no sincroniza entre dispositivos.
