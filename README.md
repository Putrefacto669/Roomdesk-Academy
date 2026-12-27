# RoomDesk Academy

Cortos verticales 9:16 de 92 s con Three.js y GSAP.

| Episodio | Página | Módulo |
|---|---|---|
| 001 ¡Un día complicado en recepción! | `episodio1.html` | `episodio01.js` |
| 002 ¡Esa habitación no está lista! | `episodio2.html` | `episodio02.js` |
| 003 ¡Hora pico en recepción! | `episodio3.html` | `episodio03.js` |
| 004 ¿Y cuánto era del café? | `episodio4.html` | `episodio04.js` |
| 005 ¿Booking, Airbnb o directo? | `episodio5.html` | `episodio05.js` |
| 006 ¿Dónde quedó ese huésped? | `episodio6.html` | `episodio06.js` |
| 007 ¡El cierre del mes! (final de temporada) | `episodio7.html` | `episodio07.js` |

`motor.js` tiene todo lo compartido: escena, personajes, subtítulos, audio, controles y grabación. `piezas.js` trae la llave, la campanilla y los recuadros de color listos para usar. Para un episodio nuevo copia `episodio07.js` como `episodio08.js`, copia la página, cambia `data-episodio` y agrega la opción al selector `sel-episodio` de cada página. Ese selector pasa de un episodio a otro.

    npx serve

## Página de inicio

`index.html` es la landing de la serie. Cada tarjeta abre el episodio animado. Para usar tus videos, ponlos en una carpeta `videos/` y escribe su ruta en `video` dentro de la lista `CAPITULOS` (al final de `index.html`), o pega ahí el código de YouTube: la tarjeta lo reproducirá ahí mismo.

Los capítulos muestran solo la barra de progreso; se tocan para pausar o seguir. Los botones de producción (escenas, voces, grabar) están ocultos con una línea de `style.css`; bórrala para verlos. Las imágenes están en `assets/web/`.

Abre la dirección que te muestre la terminal (con doble clic no funciona: los módulos necesitan servidor). Three.js y GSAP vienen de jsDelivr, así que hace falta internet.

## Idiomas

El selector **Voces** cambia entre español e inglés. Los subtítulos siempre van en español. Para abrir directo en inglés agrega `#en` a la dirección; con `#es` abre en español. El idioma inicial está en `config.idioma` (episodio 1: español; episodios 2 a 7: inglés). El botón de grabar usa el idioma elegido y lo pone en el nombre del archivo.

## Capturas de RoomDesk

`assets/roomdesk_ui.png` (dashboard) y `assets/roomdesk_form.png` (Nueva Reservación) salen de la demo pública, cuenta Hotel Ejemplo. En la reserva de la habitación 101 se borró el nombre del huésped. El episodio 3 usa `assets/roomdesk_dia.png`, una captura larga (tarjetas, calendario y tabla Movimientos de hoy) unida de tres pantallazos; ahí el huésped de la 101 dice "Huésped de ejemplo". El episodio 4 usa además `assets/roomdesk_consumo.png`, la sección Consumo, con el mismo cambio de nombre en la 101. El episodio 5 reutiliza `roomdesk_dia.png` para la columna CANAL. El episodio 6 usa cuatro pantallas más del mismo tamaño: `roomdesk_buscar.png`, `roomdesk_huespedes.png`, `roomdesk_ficha.png` y `roomdesk_historial.png`; ahí se cambiaron el nombre, el correo y el DPI del huésped de la 101. El episodio 7 usa `roomdesk_reportes.png` y `roomdesk_reporte.png` (vista previa del reporte de ingresos de diciembre, unida de dos pantallazos y con el mismo cambio de nombre). Para usar otra captura reemplaza el archivo con el mismo nombre y:

1. Abre la página con `?calibrar` al final de la dirección.
2. Arrastra un recuadro sobre la reserva que quieres resaltar y copia la línea `reserva`.
3. Toca un día libre y copia la línea `diaLibre`.
4. Pégalas en `config.ui` (en el episodio 2 son `vistas` y `marcas`), al inicio del archivo del episodio. Ahí también se ajustan `zoomReserva` y `zoomClic`.

## Voces y música

Las voces en español están en `/audio/` y las de inglés en `/audio/en/`, con los mismos nombres. Se generaron con modelos open source: Kokoro (Apache 2.0) para casi todas y Piper es_MX para los dos huéspedes en español. Para usar otras (ElevenLabs, por ejemplo) reemplaza el mp3 con el mismo nombre. Si borras uno, suena un balbuceo sintético en su lugar.

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_yeti.mp3 | YETI | 00:00.0 | 4.7 s |
| 02_narrador.mp3 | NARRADOR | 00:04.7 | 7.3 s |
| 03_yeti.mp3 | YETI | 00:12.0 | 3.0 s |
| 04_huesped.mp3 | HUÉSPED (Tel.) | 00:15.0 | 4.4 s |
| 05_yeti.mp3 | YETI | 00:19.4 | 2.5 s |
| 06_otro_huesped.mp3 | OTRO HUÉSPED | 00:21.9 | 3.1 s |
| 07_yeti.mp3 | YETI | 00:25.0 | 2.0 s |
| 08_yeti.mp3 | YETI | 00:27.0 | 4.4 s |
| 09_narrador.mp3 | NARRADOR | 00:31.4 | 4.6 s |
| 10_companero.mp3 | COMPAÑERO | 00:36.0 | 3.0 s |
| 11_yeti.mp3 | YETI | 00:39.0 | 3.0 s |
| 12_companero.mp3 | COMPAÑERO | 00:42.0 | 3.2 s |
| 13_narrador.mp3 | NARRADOR | 00:45.2 | 5.8 s |
| 14_companero.mp3 | COMPAÑERO | 00:51.0 | 3.0 s |
| 15_narrador.mp3 | NARRADOR | 00:54.0 | 5.9 s |
| 16_companero.mp3 | COMPAÑERO | 00:59.9 | 6.2 s |
| 17_narrador.mp3 | NARRADOR | 01:06.1 | 5.9 s |
| 18_yeti.mp3 | YETI | 01:12.0 | 4.0 s |
| 19_yeti.mp3 | YETI | 01:16.0 | 3.0 s |
| 20_companero.mp3 | COMPAÑERO | 01:19.0 | 4.0 s |
| 21_narrador.mp3 | NARRADOR | 01:23.0 | 4.0 s |
| 22_narrador.mp3 | NARRADOR | 01:27.0 | 5.0 s |
| musica.mp3 (opcional) | | 00:00 | 92 s |

Esa tabla es del episodio 1. Las del episodio 2 van en `/audio/ep2/es/` y `/audio/ep2/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_huesped.mp3 | HUÉSPED | 00:01.0 | 4.0 s |
| 02_yeti.mp3 | YETI | 00:05.0 | 3.0 s |
| 03_narrador.mp3 | NARRADOR | 00:08.0 | 6.6 s |
| 04_yeti.mp3 | YETI | 00:14.8 | 7.2 s |
| 05_companero.mp3 | COMPAÑERO | 00:26.0 | 3.8 s |
| 06_yeti.mp3 | YETI | 00:29.8 | 2.7 s |
| 07_narrador.mp3 | NARRADOR | 00:32.5 | 5.5 s |
| 08_companero.mp3 | COMPAÑERO | 00:38.0 | 5.0 s |
| 09_yeti.mp3 | YETI | 00:43.0 | 3.0 s |
| 10_companero.mp3 | COMPAÑERO | 00:46.0 | 4.0 s |
| 11_companero.mp3 | COMPAÑERO | 00:50.0 | 6.6 s |
| 12_narrador.mp3 | NARRADOR | 00:56.6 | 9.1 s |
| 13_companero.mp3 | COMPAÑERO | 01:05.7 | 5.3 s |
| 14_yeti.mp3 | YETI | 01:11.0 | 4.0 s |
| 15_yeti.mp3 | YETI | 01:15.0 | 3.8 s |
| 16_companero.mp3 | COMPAÑERO | 01:18.8 | 4.2 s |
| 17_narrador.mp3 | NARRADOR | 01:23.0 | 3.0 s |
| 18_narrador.mp3 | NARRADOR | 01:26.0 | 6.0 s |

Las del episodio 3 van en `/audio/ep3/es/` y `/audio/ep3/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_yeti.mp3 | YETI | 00:00.2 | 3.8 s |
| 02_narrador.mp3 | NARRADOR | 00:04.9 | 6.1 s |
| 03_huesped1.mp3 | HUÉSPED 1 | 00:11.0 | 4.0 s |
| 04_huesped2.mp3 | HUÉSPED 2 | 00:15.0 | 4.0 s |
| 05_yeti.mp3 | YETI | 00:19.0 | 6.1 s |
| 06_yeti.mp3 | YETI | 00:25.1 | 4.1 s |
| 07_companero.mp3 | COMPAÑERO | 00:29.2 | 3.7 s |
| 08_narrador.mp3 | NARRADOR | 00:32.9 | 5.7 s |
| 09_yeti.mp3 | YETI | 00:38.6 | 3.4 s |
| 10_companero.mp3 | COMPAÑERO | 00:42.0 | 5.6 s |
| 11_companero.mp3 | COMPAÑERO | 00:49.0 | 6.5 s |
| 12_narrador.mp3 | NARRADOR | 00:55.5 | 9.7 s |
| 13_companero.mp3 | COMPAÑERO | 01:05.2 | 5.8 s |
| 14_yeti.mp3 | YETI | 01:11.0 | 4.0 s |
| 15_yeti.mp3 | YETI | 01:15.0 | 4.4 s |
| 16_companero.mp3 | COMPAÑERO | 01:19.4 | 3.0 s |
| 17_narrador.mp3 | NARRADOR | 01:22.4 | 3.6 s |
| 18_narrador.mp3 | NARRADOR | 01:26.0 | 6.0 s |

Las del episodio 4 van en `/audio/ep4/es/` y `/audio/ep4/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_huesped.mp3 | HUÉSPED | 00:01.0 | 6.4 s |
| 02_yeti.mp3 | YETI | 00:07.4 | 2.4 s |
| 03_narrador.mp3 | NARRADOR | 00:09.8 | 6.2 s |
| 04_yeti.mp3 | YETI | 00:16.0 | 6.9 s |
| 05_yeti.mp3 | YETI | 00:22.9 | 3.1 s |
| 06_companero.mp3 | COMPAÑERO | 00:26.0 | 3.4 s |
| 07_yeti.mp3 | YETI | 00:29.4 | 2.4 s |
| 08_narrador.mp3 | NARRADOR | 00:31.8 | 7.8 s |
| 09_companero.mp3 | COMPAÑERO | 00:39.6 | 4.6 s |
| 10_yeti.mp3 | YETI | 00:44.2 | 2.2 s |
| 11_companero.mp3 | COMPAÑERO | 00:46.4 | 2.6 s |
| 12_companero.mp3 | COMPAÑERO | 00:49.0 | 8.3 s |
| 13_narrador.mp3 | NARRADOR | 00:57.3 | 8.4 s |
| 14_companero.mp3 | COMPAÑERO | 01:05.7 | 5.3 s |
| 15_yeti.mp3 | YETI | 01:11.0 | 4.0 s |
| 16_yeti.mp3 | YETI | 01:15.0 | 4.5 s |
| 17_companero.mp3 | COMPAÑERO | 01:19.5 | 2.9 s |
| 18_narrador.mp3 | NARRADOR | 01:22.4 | 3.6 s |
| 19_narrador.mp3 | NARRADOR | 01:26.0 | 6.0 s |

Las del episodio 5 van en `/audio/ep5/es/` y `/audio/ep5/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_yeti.mp3 | YETI | 00:02.9 | 2.3 s |
| 02_narrador.mp3 | NARRADOR | 00:05.2 | 7.2 s |
| 03_yeti.mp3 | YETI | 00:12.4 | 6.2 s |
| 04_yeti.mp3 | YETI | 00:18.6 | 6.4 s |
| 05_companero.mp3 | COMPAÑERO | 00:26.4 | 3.3 s |
| 06_yeti.mp3 | YETI | 00:29.7 | 3.9 s |
| 07_narrador.mp3 | NARRADOR | 00:33.6 | 6.2 s |
| 08_companero.mp3 | COMPAÑERO | 00:39.8 | 3.9 s |
| 09_yeti.mp3 | YETI | 00:43.7 | 3.3 s |
| 10_companero.mp3 | COMPAÑERO | 00:47.0 | 3.1 s |
| 11_companero.mp3 | COMPAÑERO | 00:50.1 | 4.8 s |
| 12_narrador.mp3 | NARRADOR | 00:54.9 | 10.1 s |
| 13_companero.mp3 | COMPAÑERO | 01:05.0 | 6.0 s |
| 14_yeti.mp3 | YETI | 01:11.0 | 4.0 s |
| 15_yeti.mp3 | YETI | 01:15.0 | 3.7 s |
| 16_companero.mp3 | COMPAÑERO | 01:18.7 | 3.6 s |
| 17_narrador.mp3 | NARRADOR | 01:22.3 | 4.6 s |
| 18_narrador.mp3 | NARRADOR | 01:26.9 | 5.1 s |

Las del episodio 6 van en `/audio/ep6/es/` y `/audio/ep6/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_yeti.mp3 | YETI | 00:01.3 | 3.0 s |
| 02_huesped.mp3 | HUÉSPED (Tel.) | 00:04.3 | 7.0 s |
| 03_yeti.mp3 | YETI | 00:11.3 | 3.0 s |
| 04_narrador.mp3 | NARRADOR | 00:14.3 | 5.3 s |
| 05_yeti.mp3 | YETI | 00:19.6 | 5.7 s |
| 06_huesped.mp3 | HUÉSPED (Tel.) | 00:25.3 | 1.4 s |
| 07_yeti.mp3 | YETI | 00:26.7 | 2.4 s |
| 08_companero.mp3 | COMPAÑERO | 00:29.5 | 3.8 s |
| 09_yeti.mp3 | YETI | 00:33.3 | 2.7 s |
| 10_narrador.mp3 | NARRADOR | 00:36.0 | 6.2 s |
| 11_companero.mp3 | COMPAÑERO | 00:42.2 | 2.5 s |
| 12_yeti.mp3 | YETI | 00:44.7 | 2.5 s |
| 13_companero.mp3 | COMPAÑERO | 00:47.2 | 3.8 s |
| 14_companero.mp3 | COMPAÑERO | 00:51.0 | 6.8 s |
| 15_narrador.mp3 | NARRADOR | 00:57.8 | 8.7 s |
| 16_companero.mp3 | COMPAÑERO | 01:06.5 | 4.5 s |
| 17_yeti.mp3 | YETI | 01:11.0 | 4.0 s |
| 18_yeti.mp3 | YETI | 01:15.0 | 5.4 s |
| 19_companero.mp3 | COMPAÑERO | 01:20.4 | 2.4 s |
| 20_narrador.mp3 | NARRADOR | 01:22.8 | 3.8 s |
| 21_narrador.mp3 | NARRADOR | 01:26.6 | 5.4 s |

Las del episodio 7 van en `/audio/ep7/es/` y `/audio/ep7/en/`:

| Archivo | Personaje | Entra | Espacio |
|---|---|---|---|
| 01_gerente.mp3 | GERENTE (Tel.) | 00:01.2 | 6.8 s |
| 02_yeti.mp3 | YETI | 00:08.0 | 2.9 s |
| 03_narrador.mp3 | NARRADOR | 00:10.9 | 6.2 s |
| 04_yeti.mp3 | YETI | 00:17.1 | 4.3 s |
| 05_yeti.mp3 | YETI | 00:21.8 | 3.4 s |
| 06_companero.mp3 | COMPAÑERO | 00:26.0 | 3.8 s |
| 07_yeti.mp3 | YETI | 00:29.8 | 2.6 s |
| 08_narrador.mp3 | NARRADOR | 00:32.4 | 6.2 s |
| 09_yeti.mp3 | YETI | 00:38.6 | 4.6 s |
| 10_companero.mp3 | COMPAÑERO | 00:43.2 | 3.6 s |
| 11_yeti.mp3 | YETI | 00:47.8 | 8.5 s |
| 12_narrador.mp3 | NARRADOR | 00:56.3 | 8.7 s |
| 13_companero.mp3 | COMPAÑERO | 01:05.0 | 4.6 s |
| 14_yeti.mp3 | YETI | 01:10.0 | 3.8 s |
| 15_companero.mp3 | COMPAÑERO | 01:14.3 | 3.9 s |
| 16_yeti.mp3 | YETI | 01:18.6 | 3.2 s |
| 17_narrador.mp3 | NARRADOR | 01:22.0 | 4.0 s |
| 18_narrador.mp3 | NARRADOR | 01:26.2 | 5.8 s |

Si una voz dura más que su espacio, la página avisa y la consola dice cuál y por cuánto. Mueve los tiempos en `dialogos`; si cambias el inicio de una escena, mueve también `poses` y `coreografia()`.

## Dónde se cambia cada cosa (archivo de cada episodio)

| Quiero cambiar | Sección |
|---|---|
| Zoom del calendario, volúmenes, calidad de grabación | `config` |
| Textos y tiempos de los diálogos | `dialogos` |
| Qué cara pone el Yeti y cuándo | `poses` |
| Cámara, saltos, entradas | `coreografia()` |

En la consola, `episodio.ir(43.5)` salta a ese segundo.

## Assets

- `yeti/`: las 12 poses recortadas de tu lámina. `yeti.png` es la de respaldo.
- `companero.png`: el pingüino. `companero_cuerpo.png` y `companero_brazo.png` son sus partes para que mueva la aleta. Si cambias `companero.png`, pon `companeroPorPartes: false`.
- `lobby_bg.png` y `props/`: dibujados para este episodio. Si tu fondo no tiene los vidrios transparentes, ajusta `config.ventanal` para que la nieve caiga solo ahí.

## Grabar

El botón graba en tiempo real (92 s). Usa Chrome o Edge en computadora y deja la pestaña visible. Instagram suele pedir MP4:

    ffmpeg -i roomdesk-academy-001-en.webm -r 30 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k roomdesk-academy-001-en.mp4
