---
slug: transferir-archivos-del-celular-a-la-pc-sin-cable
lang: es
group: phone-to-pc
title: Enviar archivos del celular a la computadora | filefinch
description: Cómo pasar fotos, videos y otros archivos de un celular Android o iPhone a una computadora con filefinch, por una conexión directa.
h1: Enviar archivos del celular a la computadora
topic: Celular a computadora
art: phone-to-pc
alt: Fotos y videos volando de un celular directo a una computadora de escritorio
time: PT3M
howto: Cómo pasar archivos del celular a la PC con filefinch
steps:
  - name: Muestra el código de emparejamiento en la computadora
    text: Abre la app de filefinch en un navegador de tu PC o Mac y toca Mostrar código de emparejamiento. Aparecen lado a lado 6 palabras y un QR code.
  - name: Escanea el QR code o escribe las 6 palabras en el celular
    text: Abre filefinch en el celular, luego escanea el QR code con la cámara o escribe las 6 palabras en el cuadro ¿Tienes un código de emparejamiento? El QR code lleva las mismas palabras.
  - name: O conecta sin relays
    text: Si la red bloquea los relays públicos, abre Opciones y elige Conectar sin relays (avanzado). Cada dispositivo muestra un QR code y un botón Copiar código, así que escanea el QR code en cada sentido o copia y pega los códigos.
  - name: Escribe las palabras de confirmación en la computadora
    text: El celular muestra 6 palabras nuevas de confirmación. Escríbelas en la computadora. Si coinciden, los dos dispositivos se están comunicando directamente. En el modo sin relays, compara en cambio la huella de 12 dígitos en las dos pantallas.
  - name: Elige fotos, videos o archivos en el celular
    text: Escoge qué enviar. Los archivos pasan byte por byte y puedes verlos en la computadora antes de guardarlos.
faq:
  - q: ¿Puedo pasar archivos de un iPhone a una PC con Windows sin cable?
    a: Sí. filefinch funciona en Safari en el iPhone y en Chrome, Edge o Firefox en Windows, así que cualquier pareja puede conectarse. Los dos dispositivos solo necesitan un navegador moderno y conexión a una red.
  - q: ¿El celular y la PC tienen que estar en el mismo Wi-Fi?
    a: No, pero ayuda. En el mismo Wi-Fi el tráfico se queda en la red local y suele ser mucho más rápido. Entre redes distintas también funciona, limitado por la conexión más lenta. El emparejamiento con 6 palabras necesita internet en los dos dispositivos, mientras que Conectar sin relays (avanzado) también funciona en una red local sin internet una vez que la app está cargada.
  - q: ¿Tengo que escribir las 6 palabras en el celular?
    a: No. Puedes escanear el QR code que aparece junto a las palabras, porque lleva las mismas 6 palabras. Si las escribes, bastan las primeras cuatro letras de cada una y un solo error de tecleo se corrige solo.
  - q: ¿Mis fotos y videos pierden calidad?
    a: No. filefinch envía los archivos byte por byte, sin recomprimir y con los metadatos tal cual. El archivo en la PC es idéntico al del celular.
  - q: ¿Necesito instalar una app en el celular?
    a: No. filefinch funciona en el navegador del celular. Si lo usas seguido, puedes agregarlo a la pantalla de inicio como app web instalable, pero es opcional.
  - q: ¿Por qué se pausó mi transferencia al cambiar de app en el celular?
    a: Los navegadores móviles pueden pausar las pestañas en segundo plano para ahorrar batería. Mantén filefinch al frente y la pantalla encendida durante transferencias largas, y reconecta para reanudar si se detiene.
related: []
---
Sacar fotos, videos y documentos de un celular y pasarlos a una computadora solía significar buscar el cable correcto y luego esperar un controlador o un aviso para confiar en el dispositivo. Con filefinch te puedes saltar todo eso. Ábrelo en el navegador de los dos dispositivos, escanea un QR code con el celular y envía los archivos directo, sin instalar nada y sin crear una cuenta.

Funciona entre cualquier pareja: Android a Windows, iPhone a Mac, iPhone a Windows, Android a Linux. El resto de esta guía explica la configuración, lo que pasa detrás de escena y las pocas cosas que pueden hacerte más lento.

## Qué necesitas

La lista es corta:

- Un celular con un navegador moderno (Chrome, Firefox o Safari sirven)
- Una computadora con un navegador moderno (Chrome, Edge, Firefox o Safari)
- Conexión a una red en los dos, de preferencia el mismo Wi-Fi
- Suficiente espacio libre en la computadora para lo que vas a enviar

Eso es todo. Sin cable, sin emparejar por Bluetooth, sin cuenta en la nube y sin registrarte.

## Paso a paso: del celular a la PC en pocos minutos

1. En la computadora, abre [filefinch](app:) y toca Mostrar código de emparejamiento. La pantalla muestra lado a lado 6 palabras y un QR code.
2. En el celular, abre filefinch y escanea el QR code con la cámara, o escribe las 6 palabras en el cuadro "¿Tienes un código de emparejamiento?". El QR code lleva las mismas palabras, así que sirve cualquiera de las dos rutas.
3. Espera un momento mientras los dos navegadores se encuentran y se conectan. El código funciona una sola vez y caduca a los 10 minutos.
4. El celular muestra 6 palabras nuevas de confirmación. Escríbelas en la computadora. Demuestran que el celular de verdad es tuyo, y no se mueve ningún archivo hasta que coincidan.
5. En el celular, elige las fotos, los videos o los archivos que quieres enviar. Aparecen en la computadora a medida que llegan.

Escribir en un teclado pequeño es más fácil de lo que parece. Las palabras salen de la lista BIP39 en inglés, así que bastan las primeras cuatro letras de cada una, el autocompletado sugiere el resto y un solo error de tecleo se corrige. También puedes pegar la frase completa en cualquier cuadro.

### Avanzado: conectar sin relays

Hay una alternativa que deja fuera a todos los relays de la configuración, útil cuando una red bloquea los relays públicos. En la computadora, abre Opciones y elige Conectar sin relays (avanzado):

1. La computadora muestra un QR code y un botón Copiar código. Escanea el QR code con filefinch en el celular, o pega el código allí.
2. Después el celular muestra su propio QR code y su código. Si la computadora tiene cámara web, acerca el celular y escanea. Si no, toca Copiar código en el celular, haz llegar el texto a la computadora como prefieras, por ejemplo con una nota para ti mismo, y pégalo.
3. Los dos dispositivos se conectan después de ese único intercambio. Compara la huella de conexión de 12 dígitos en las dos pantallas.

El escaneo con cámara en el navegador usa la API BarcodeDetector donde el navegador la admite. Cuando no está disponible, pegar el código siempre funciona, así que nunca te quedas atascado.

> Consejo: si pasas archivos del celular con frecuencia, instala filefinch en la computadora como app. Así abre como cualquier otro programa y funciona sin conexión una vez cargada.

## Por qué funciona sin cable

Un cable le da a los dos dispositivos un camino privado y directo. filefinch construye un camino directo parecido por la red usando WebRTC, la tecnología del navegador detrás de las videollamadas.

Antes de que exista ese camino, los dos navegadores necesitan una breve presentación. Con las 6 palabras, ambos dispositivos convierten la frase en un nombre de tema privado y una clave, y se encuentran en varios brokers MQTT públicos (servidores operados por terceros, no por filefinch) para intercambiar los datos de su conexión. El saludo inicial de las 6 palabras viaja cifrado por relays públicos que no pueden leerlo, y los dos dispositivos se van de los relays en cuanto se abre la conexión. Con Conectar sin relays (avanzado), en cambio, el propio QR code de la computadora lleva sus direcciones de red y los datos de la sesión, comprimidos, y el QR code del celular devuelve los datos del celular, así que ningún relay participa en la configuración.

De cualquier modo, los dos navegadores abren después un canal de datos entre ellos. No hay ningún servidor nuestro en el medio, no se sube nada y tus archivos van de dispositivo a dispositivo.

El canal de datos se cifra con DTLS, y las claves se crean dentro de los dos navegadores para esa única conexión. Las palabras de confirmación que coinciden, o en el modo sin relays una huella de 12 dígitos igual en las dos pantallas, confirman que nadie se coló en el medio mientras se presentaban los dispositivos. Para verlo con más detalle, consulta la guía de seguridad de filefinch.

## Mismo Wi-Fi o no

No tienes que estar en la misma red, pero hace una gran diferencia.

| Situación | Qué esperar |
|---|---|
| Celular y PC en el mismo Wi-Fi | El tráfico se queda dentro de la red de tu casa u oficina y suele ser mucho más rápido que subir a internet. |
| Misma red, sin internet | Funciona con Conectar sin relays (avanzado) una vez que filefinch se cargó, porque sus QR codes incluyen direcciones locales. Las 6 palabras necesitan internet. |
| Celular con datos móviles, PC en casa | Funciona en la mayoría de los casos, limitado por la velocidad de subida del celular. |
| Operador móvil estricto o firewall corporativo | Puede que un camino directo sea imposible. filefinch lo explica y te deja agregar un relay TURN en Ajustes. |

Si estás sentado junto a tu computadora, conectarte primero al mismo Wi-Fi es la forma más fácil de ganar velocidad.

## Las fotos y los videos conservan su calidad original

Muchos métodos inalámbricos reducen las fotos sin avisar o recodifican el video para ahorrar ancho de banda. filefinch no toca el contenido. Los archivos se envían byte por byte, así que la resolución, la tasa de cuadros y los metadatos (como la fecha y la ubicación, si tu cámara los guardó) llegan exactamente como salieron del celular.

Al final, cada archivo se verifica con un hash SHA-256, así sabes que la copia en la computadora coincide con el original. Antes de guardar, puedes ver imágenes, videos, audio y texto directo en el navegador de la computadora, lo cual es útil para elegir las tomas que de verdad quieres.

## Consejos para transferencias largas desde un celular

Los celulares están hechos para ahorrar batería, y eso puede jugar en contra de una transferencia larga:

- **Mantén la pantalla encendida.** Los navegadores móviles pueden pausar las pestañas que están en segundo plano. Deja filefinch al frente hasta que termine.
- **Conecta el celular a la corriente** si vas a enviar un lote grande de videos.
- **No bloquees el celular a mitad de la transferencia.** Si pasa, reconecta y la transferencia continúa desde el último punto confirmado en vez de empezar de nuevo.
- **Envía por tandas** si tienes miles de fotos, para poder revisar cada grupo en la computadora.

También funciona al revés. Una vez conectados, cualquiera de los dos dispositivos puede enviar, así que puedes mandar un documento de la PC al celular por la misma conexión.

## Dónde terminan los archivos en la computadora

En los navegadores Chromium de escritorio, como Chrome y Edge, puedes elegir una carpeta y filefinch escribe los archivos directo en ella. En otros navegadores los archivos se guardan mediante una descarga en flujo, así que caen en tu carpeta de descargas de siempre. Los archivos recibidos también se conservan en una biblioteca local dentro del navegador de esa computadora, para que puedas verlos, guardarlos o borrarlos después. No se guarda nada en línea.

## Cuándo filefinch no es la herramienta indicada

Una transferencia directa no siempre es lo más conveniente:

- **Quieres un respaldo automático y continuo del carrete de tu cámara.** filefinch mueve archivos cuando tú lo pides. Una app de respaldo dedicada es mejor para copias sin intervención.
- **La computadora está apagada o lejos.** Los dos dispositivos deben estar en línea con filefinch abierto al mismo tiempo.
- **Solo tienes un archivo pequeñito.** Si ya está en un chat contigo mismo, puede ser más rápido.
- **Hay un cable USB a la mano y tu red es muy lenta.** Un cable todavía puede ganar con una conexión débil.

Para todo lo demás, sobre todo video en calidad completa y lotes grandes de fotos, escanear un solo QR code y enviar directo suele ser la forma más sencilla. Abre [filefinch](app:) en tu computadora y pruébalo.
