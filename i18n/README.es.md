<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner-dark.svg">
    <img src="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner.svg" width="820" alt="Banner de filefinch: Finn, el pinzón, llevando archivos directo entre dos dispositivos">
  </picture>
</p>

<h1 align="center">filefinch</h1>

<p align="center">
  <a href="https://github.com/kwy404/filefinch/actions/workflows/ci.yml"><img src="https://github.com/kwy404/filefinch/actions/workflows/ci.yml/badge.svg" alt="Estado del CI"></a>
  <a href="https://github.com/kwy404/filefinch/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-2f6fed" alt="Licencia MIT"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/filefinch/app/"><strong>Abrir la app</strong></a> &middot;
  <a href="https://kwy404.github.io/filefinch/es/">Sitio web</a> &middot;
  <a href="https://kwy404.github.io/filefinch/es/guias/">Guías</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/SECURITY.md">Seguridad</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.pt-BR.md">Português</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.ja.md">日本語</a>
</p>

filefinch es una app gratuita y de código abierto para transferir archivos punto a punto (P2P) desde el navegador, sin cables. Envía archivos, carpetas completas y textos cortos entre tus propios dispositivos por WebRTC, con cifrado de extremo a extremo: del celular a la PC, de PC a PC, de Android a iPhone. Ábrela en los dos dispositivos, vincúlalos con seis palabras o un código QR y suelta tus archivos. Sin cuenta, sin subida a la nube, sin límite de tamaño y sin ningún servidor nuestro de por medio.

## Inicio rápido

1. Abre [la app](https://kwy404.github.io/filefinch/app/) en el primer dispositivo y pulsa **Show pairing code**, o simplemente suelta los archivos que quieres enviar: el código aparece al instante.
2. En el segundo dispositivo, escribe las seis palabras (bastan las primeras cuatro letras de cada una) o escanea el código QR.
3. Listo: los dos dispositivos quedan conectados y los archivos se envían. No hay nada más que escribir ni confirmar.

Los dispositivos que ya vinculaste se recuerdan: la próxima vez se tocan uno al otro en la lista de dispositivos y se conectan, sin palabras. Si se corta la conexión, un dispositivo recordado se vuelve a conectar solo.

## Características

- **Vinculación con seis palabras o código QR.** El código sirve una sola vez y caduca en 10 minutos.
- **Tu código es la llave.** El saludo va sellado con una clave derivada de las seis palabras, así que solo un dispositivo que las tiene puede conectarse. La pantalla muestra el nombre del dispositivo que se unió.
- **Dispositivos conocidos.** Reconéctate a un dispositivo ya vinculado sin palabras nuevas. Olvídalo cuando quieras.
- **Textos y enlaces.** Envía una nota o un enlace entre tus dispositivos, como un portapapeles compartido.
- **Cualquier tamaño y carpetas completas.** Los archivos viajan en bloques de 64 KiB directo al disco, las carpetas conservan su estructura y cada archivo se verifica con SHA-256.
- **Reanudación.** Si se corta la conexión, la transferencia continúa desde el último bloque confirmado.
- **Sincronización de carpetas.** En ambos sentidos, solo enviar o solo recibir, con un plan de cambios que apruebas antes.
- **Vistas previas y biblioteca local.** Mira fotos, video, audio, PDF y texto antes de guardar.
- **Contraseña opcional.** Una segunda capa AES-GCM sobre el cifrado del navegador.
- **Instalable.** Una vez cargada, la app abre sin internet.

## Cómo funciona

Dos navegadores necesitan intercambiar una pequeña oferta y respuesta WebRTC antes de hablar directamente.

- **Seis palabras (predeterminado).** Ambos dispositivos convierten las palabras en un tema y una clave, se encuentran en algunos relays MQTT públicos e intercambian la oferta y la respuesta selladas con esa clave. Los relays solo ven nombres aleatorios y texto cifrado, y los dispositivos los dejan en cuanto se conectan.
- **Sin relays (avanzado).** Para redes que bloquean los relays, cada dispositivo muestra un código QR con su parte del protocolo de enlace. Escanea uno en cada sentido, o copia y pega los códigos. No se usa ningún relay.

Después, los archivos van de dispositivo a dispositivo por un canal de datos WebRTC cifrado con DTLS. Para encontrar una ruta, los navegadores le preguntan su dirección pública a un servidor STUN público. Si las dos redes bloquean las rutas directas, puedes agregar tu propio relay TURN en Configuración; solo reenvía paquetes cifrados.

## Límites

- Los dos dispositivos deben estar en línea con filefinch abierto mientras se envían los archivos.
- Las redes muy estrictas pueden bloquear la ruta directa. filefinch lo avisa y ofrece la opción de TURN.
- La velocidad sigue a la más lenta de las dos conexiones.
- Los celulares pueden pausar las pestañas en segundo plano, así que mantén la pantalla encendida en envíos largos.

Consulta [SECURITY.md](https://github.com/kwy404/filefinch/blob/main/SECURITY.md) para el modelo de amenazas y cómo reportar un problema.

## Guías

- [Transferir archivos del celular a la PC sin cable](https://kwy404.github.io/filefinch/es/guias/transferir-archivos-del-celular-a-la-pc-sin-cable/)
- [Enviar archivos del celular a una computadora](https://kwy404.github.io/filefinch/guides/transfer-files-from-phone-to-pc-without-cable/)
- [Enviar una carpeta completa](https://kwy404.github.io/filefinch/guides/send-a-whole-folder/)
- [Mantener una carpeta sincronizada entre dos computadoras](https://kwy404.github.io/filefinch/guides/sync-folders-between-computers-without-cloud/)
- [Qué protege una transferencia de filefinch](https://kwy404.github.io/filefinch/guides/is-webrtc-file-sharing-safe/)

Las guías en español están en [Español](https://kwy404.github.io/filefinch/es/guias/). También en [English](https://kwy404.github.io/filefinch/guides/), [Português](https://kwy404.github.io/filefinch/pt/guias/) y [日本語](https://kwy404.github.io/filefinch/ja/guides/).

## Sitio web

El [sitio web](https://kwy404.github.io/filefinch/es/) está en inglés, portugués, español y japonés, con un tema claro y uno oscuro. Es HTML simple generado por `scripts/site/`, hecho con [Monsoon](https://github.com/kwy404/monsoon) (estilos), [Voodoo.js](https://github.com/kwy404/Voodoo.js) (las partes interactivas) y [glyphfox](https://github.com/kwy404/glyphfox) (íconos), cada uno fijado a una versión exacta. La app en sí habla inglés y portugués.

## Ejecutarlo localmente

filefinch son archivos estáticos. Con Node 18 o más reciente:

```bash
git clone https://github.com/kwy404/filefinch.git
cd filefinch
npm ci
npm run build:app     # copia src/ a docs/app/lib/
npm run build:site    # genera el sitio web en docs/
npm run serve         # sirve docs/ localmente
npm test              # pruebas unitarias y del sitio
npm run check:i18n    # cada texto del sitio existe en los cuatro idiomas
npm run test:e2e      # dos navegadores se conectan y transfieren de verdad
```

WebRTC y el service worker necesitan `localhost` o HTTPS.

| Ruta | Qué contiene |
|---|---|
| `src/` | Módulos compartidos: vinculación, codificador QR, criptografía, protocolo, división en bloques, SHA-256 |
| `docs/app/` | La app, con su manifiesto y service worker |
| `docs/` | Sitio web, guías, sitemap y la página 404 |
| `scripts/site/` | Generador del sitio, fuentes de las guías y generadores de arte |
| `test/` | Pruebas unitarias, pruebas del sitio y pruebas de conexión en navegador |

## Más de kwy404

[Monsoon](https://kwy404.github.io/monsoon/), [Voodoo.js](https://kwy404.github.io/Voodoo.js/), [howlden](https://kwy404.github.io/howlden/), [breakhound](https://kwy404.github.io/breakhound/), [vueleap](https://kwy404.github.io/vueleap/), [graphemely](https://kwy404.github.io/graphemely/), [numberparrot](https://kwy404.github.io/numberparrot/), [edgegoat](https://kwy404.github.io/edgegoat/), [cookieowl](https://kwy404.github.io/cookieowl/), [installkite](https://kwy404.github.io/installkite/), [a11ymedic](https://kwy404.github.io/a11ymedic/), [fontsketch](https://kwy404.github.io/fontsketch/) y [kastor](https://kwy404.github.io/kastor/).

## Autor y licencia

Hecho por **Alexandre Kohler** ([GitHub](https://github.com/kwy404) y [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)). Publicado bajo la [licencia MIT](https://github.com/kwy404/filefinch/blob/main/LICENSE).
