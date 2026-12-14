# Monta ImobDraw63 en tu ordenador

Vas a reproducir dos películas en Linux y a adaptar una ficha sin modificar el modelo de origen.

```text
ficha.json → validación → edificio y apartamentos → cámara → fotogramas → MP4 con música
```

## Antes de empezar

Prueba realizada en diciembre de 2026 en Linux ARM64 con Node 24, Playwright 1.64 y Chromium, FFmpeg 6 con libx264, Git y npm. El navegador necesita compatibilidad con WebGL 2. Reserva espacio para el navegador y los archivos de salida. El kit es gratuito y la producción local no requiere servicios de pago. Necesitas conexión a Internet durante la instalación. Las herramientas opcionales, como los asistentes de programación, pueden tener su propio coste.

## 1. 🧠 Prepara una carpeta de trabajo

En un directorio vacío, comprueba que las herramientas estén disponibles y descarga el código.

```bash
git --version
node -v
ffmpeg -version
git clone https://github.com/linnoff88-dev/arckhe-imobdraw63.git
cd imobdraw63
npm install --no-save playwright@1.64.0
npx playwright install chromium
node --test
```

Comprueba las versiones y que se superen las cinco pruebas. Si Linux indica que faltan bibliotecas del sistema, pide al administrador que instale las dependencias de Chromium.

## 2. 🧠 Conoce los archivos

- `index.html` abre el estudio. `estudio.js` controla los textos y la cámara en cada momento.
- `modelo.js` valida la ficha y crea las piezas 3D. La función predio monta cada planta en un grupo para poder separarla de las demás.
- `ficha.json` contiene el nombre, la ubicación, las plantas, la madera, dos unidades, el precio, el contacto y la foto.
- `ferramentas/nav.mjs` abre un servidor temporal accesible solo desde el propio ordenador. `ferramentas/render.mjs` captura cada fotograma y monta el audio con FFmpeg.
- `vendor/` guarda la biblioteca Three.js, la fuente tipográfica, las licencias y la pista musical. `guia/` contiene el material publicado.
- `package.json` configura Node. `testes.test.js` comprueba los datos y las piezas. `saida/` aparece al generar las películas.

```bash
cat ficha.json
cp ficha.json exemplo.json
cmp exemplo.json ficha.json
```

Comprueba que la comparación termine sin diferencias. Para una prueba personalizada, cambia el valor de `andares` de 4 a 3 en la ficha o usa la opción **Baixar ficha** en el estudio. Para la foto local, usa un nombre de archivo simple, sin ruta de carpeta. Los textos principales admiten hasta 28 caracteres y los nombres de las unidades, hasta 16.

## 3. ⚙️ Comprueba antes de grabar

```bash
node ferramentas/render.mjs demo 6 18 24 28 32 37
ls saida/*.jpg
```

Comprueba las seis imágenes. La primera muestra el edificio, la segunda separa las plantas, la tercera y la cuarta comparan los espacios, la quinta vuelve a la fachada y la última muestra la oferta. Para probar otro color con un asistente, usa esta petición.

> Haz una copia de la ficha. Cambia solo el color de la madera a #884020 y genera los fotogramas de los segundos 6 y 18. Muestra las dos imágenes y espera antes de grabar el vídeo.

## 4. ⚙️ Exporta y comprueba

```bash
node ferramentas/render.mjs demo
node ferramentas/render.mjs promo
for filme in saida/demo.mp4 saida/promo.mp4; do
  ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv "$filme"
done
```

El resultado esperado es vídeo vertical H.264 de 1080 × 1920, audio AAC, 1.200 fotogramas en el primero y 870 en el segundo. Abre los dos y comprueba la transición a través de la ventana. El segundo promociona el propio motor. No uses la maqueta como plano técnico.

## Funcionamiento y fallos

No hay ejecución programada. El terminal muestra el progreso cada cinco segundos de película. Para interrumpir el proceso, pulsa Ctrl+C y vuelve a generar el archivo que quedó incompleto. Si falla la inicialización gráfica del navegador, repite el comando con `SEM_GPU=1` antes de `node` para usar renderizado por software. Si se rechaza la ficha, compárala con la copia inicial. Al cambiar la cámara, comprueba los fotogramas de regreso tras mostrar el plano y el avance de la línea en el mapa, según los [fallos observados](FALHAS.md).

## Próxima adaptación

Para crear otra fachada, modifica los grupos de piezas en modelo.js. Para cambiar el movimiento, modifica la trayectoria en estudio.js. Repite las pruebas y revisa la vista previa en un móvil antes de distribuir el vídeo.