ALDEOFLEET 1.0 | Vehicle Control
Aplicación web progresiva (PWA) estática, sin servidor de datos ni dependencias externas.

INSTALACIÓN EN IPHONE (GRATIS)
1. Descomprime el ZIP en el ordenador.
2. Crea un repositorio nuevo en GitHub. Sube los archivos de la carpeta a la raíz del repositorio.
3. En Settings > Pages, elige Deploy from a branch, rama main y /(root). Guarda y abre la URL HTTPS publicada.
4. En iPhone, abre esa URL en Safari y usa Compartir > Añadir a pantalla de inicio.
No se requiere App Store ni firma de desarrollador. El alojamiento público muestra el código, no tus registros; no subas copias ni PDFs al repositorio público.

USO
- Nuevo registro: selecciona vehículo, identificación, motivo, estado de recogida; toma fotos opcionales ANTES de confirmar recogida. La confirmación registra la hora del dispositivo y bloquea los datos de recogida en la interfaz.
- En devolución, añade cuatro fotos, estado y observaciones, confirma la hora y firma. Finaliza; se genera un PDF profesional en catalán. La app impide finalizar sin cuatro fotos, firma y observaciones.
- Historial: reexporta PDFs y descarga una copia JSON. Guarda la copia en almacenamiento autorizado y seguro. Puedes restaurar copias sin duplicar registros con la misma referencia.
- Tras primera carga por HTTPS, la PWA puede funcionar sin conexión. No hay sincronización automática ni copia remota. Safari y la PWA pueden mantener almacenes separados; usa siempre la misma instalación.
- No se garantiza conservación permanente en el navegador. Si borras datos del sitio o pierdes el móvil, puedes perder registros. Guarda el PDF y la copia fuera de la app.

ALCANCE
Constancia personal de observaciones; no son actas oficiales, ni sustituyen protocolos municipales. Fecha/hora del dispositivo, hora peninsular en el PDF, sin certificación externa. La fecha de incorporación de foto no acredita fecha de captura. Las fotos se redimensionan a un máximo de 1800 píxeles y se convierten a JPEG; conserva originales aparte si son relevantes. Firma dibujada, no firma electrónica cualificada. El bloqueo es solo de la interfaz, no es un sistema inalterable. No se registra GPS ni se envían datos a terceros por la aplicación. Usa dispositivos y almacenamiento autorizados, evita fotografiar datos de terceros innecesarios. No incluye logotipos ni sellos institucionales.

PRUEBA LOCAL EN WINDOWS
Con Python instalado: abre terminal en la carpeta y ejecuta python -m http.server 8000. Abre http://localhost:8000. Para uso en iPhone, emplea HTTPS.
