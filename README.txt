ALDEOFLEET 1.2 | Elegant Report Edition + AutoMail
===================================================
Actualización de la versión 1.1. No modifica Google Cloud, OAuth, la carpeta Drive, Apps Script, los destinatarios ni el activador enviarInformes11. Conserva los nombres de las bases de datos IndexedDB, el esquema de registros, la cola de AutoMail y la clave de configuración local. No requiere instalar el complemento de nuevo.

ACTUALIZACIÓN DESDE IPHONE
1. En la instalación actual, Historial > Copia JSON. Guarda la copia en un destino autorizado. Incluye datos, fotografías y firmas; no incluye la cola AutoMail ni su configuración. Conserva los PDF ya enviados y, si hay subidas pendientes, resuélvelas antes de actualizar.
2. Descarga y descomprime el ZIP. En el repositorio GitHub AldeoFleet existente, sube TODOS los archivos descomprimidos a la raíz, sustituyendo los anteriores. No subas el ZIP ni informes, fotos o copias reales. No crees un nuevo repositorio ni cambies la URL.
3. Commit changes. Cuando Pages publique, cierra y vuelve a abrir la PWA. Comprueba que muestra 1.2. Si sigue en 1.1, recarga y vuelve a abrir; no borres los datos de Safari ni desinstales la aplicación.
4. Comprueba el historial y AutoMail. La configuración permanece en el mismo navegador/origen; el token de Google se guarda solo en memoria y puede ser necesario pulsar Conectar Google de nuevo. No vuelvas a crear la carpeta ni a ejecutar vincularAldeoFleet11 si ya estaba vinculada.
5. Haz una prueba ficticia: nuevo registro, recogida, devolución, cuatro fotos de devolución, firma y cierre. Verifica PDF manual, cola, copia en Drive y correo. Pulsa Sincronizar y comprobar para actualizar el estado de correo. El activador sigue ejecutándose aproximadamente cada cinco minutos.

NOVEDADES 1.2
- Nuevos registros cerrados: PDF A4 con 5 páginas habituales, resumen de duración y distancia, identificación y datos del servicio; tabla de estados; observaciones separadas; anexos fotográficos en cuadrícula 2x2; declaración y firma. Las observaciones extensas pueden añadir páginas. Las fotos de recogida siguen siendo opcionales y se indica si no se incorporaron.
- Compresión adaptativa de las copias fotográficas del PDF: hasta 1600 px en el intento inicial y ajustes progresivos según el tamaño. Se conserva la imagen guardada en el registro, sin alterarla. El tamaño final depende de las imágenes; no se garantiza una cifra exacta. La versión 1.1 ya redimensionaba las imágenes al incorporarlas; conserva las fotos originales aparte si son necesarias.
- El formato 1.2 queda asociado a los registros cerrados a partir de esta actualización. Los registros ya cerrados conservan su generador anterior para evitar cambiar retrospectivamente la presentación de los informes y la cola. Los PDF ya archivados no se sustituyen. No es una garantía de igualdad binaria con un PDF generado anteriormente.
- La referencia de cada registro no cambia. Las diferencias de estado reflejan las selecciones del usuario, no una atribución automática de daños. Los horarios proceden del dispositivo y se muestran en hora peninsular española; la firma es manuscrita digitalizada, no cualificada.

AUTOMAIL Y PRIVACIDAD
- La subida usa OAuth drive.file, con token en memoria, y conserva la configuración y cola de 1.1. No se garantiza ejecución en segundo plano de iOS; si caduca la sesión o no hay red, reconecta Google y sincroniza. Apps Script procesa independientemente los documentos ya subidos a Drive. El máximo de envío sigue siendo 18 MB por PDF. Pueden existir duplicados si el envío se interrumpe antes de escribir la marca de aceptación. Verifica recepción en el buzón.
- El PDF manual y la copia JSON siguen disponibles. AutoMail solo automatiza PDF, no el respaldo integral de la base de datos. No publiques documentos reales ni secretos en GitHub. Usa almacenamiento, cuentas y dispositivos autorizados por el Ayuntamiento para datos laborales.
- Este paquete no modifica tu repositorio ni tus cuentas. La conexión real, permisos y envío desde el iPhone deben comprobarse con una prueba ficticia tras actualizar.
