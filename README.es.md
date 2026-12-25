# ImobDraw63

![ImobDraw63](guia/assets/banner-es.jpg)

[Estudio](https://inematds.github.io/imobdraw63/) · [Guía](https://inematds.github.io/imobdraw63/guia/) · [Construir desde cero](PLAYBOOK.es.md) · [Português](README.md) · [English](README.en.md) · [Español](README.es.md)

## Qué es

Convierte la ficha de un complejo residencial en un video 3D vertical. En el estudio, edita los campos, selecciona **Aplicar ficha** y haz clic en **Reproduzir**. No hace falta registrarse. La vista previa no tiene sonido. Para generar el MP4 con música, usa el kit local.

🎬 [Demostración de 40 s](https://inematds.github.io/imobdraw63/guia/assets/demo.mp4) · [Presentación del motor de 29 s](https://inematds.github.io/imobdraw63/guia/assets/promo.mp4)

La Casa das Araucárias, el precio, el barrio y los planos son ficticios. La arquitectura es un modelo editable. El mapa no utiliza geolocalización. La superficie indicada proviene de la ficha y no corresponde a un dibujo a escala. Las habitaciones ilustran la diferencia entre dos distribuciones de la vivienda. Para anuncios reales, adapta el mapa, la arquitectura y los textos con datos verificados e imágenes autorizadas. Mantén la indicación de que la imagen es ilustrativa.

## Cuánto cuesta

La guía, el estudio y el kit son gratuitos, y generar el video en tu computadora no tiene cobro por uso. La IA es opcional: si quieres que instale y exporte por ti, puede que necesites una suscripción. Revisa el precio en el sitio oficial.

- **🧠 IA:** Opcional. Con la solicitud lista de la guía, revisa lo que falta en la computadora, valida la ficha y ayuda a generar el video. Esto consume el límite de tu plan.
- **⚙️ Programa, sin IA:** El estudio muestra la vista previa en el navegador. En la computadora, el kit arma la maqueta 3D, graba los cuadros y agrega la música, sin gastar IA.

## Qué incluye el kit

Este kit te ayuda a convertir la ficha de un conjunto residencial en un video vertical animado en 3D, con fachada, planos ilustrativos y tu mensaje final. Para eso, recibes lo siguiente:

**Las piezas principales**

- **[Estudio en el navegador](index.html)**: muestra la vista previa del video en silencio y te permite editar los campos del inmueble y descargar la ficha lista.
- **[Ficha del inmueble](ficha.json)**: guarda el nombre, el barrio, la cantidad de pisos, el color de la madera, los datos de dos departamentos, el precio, el contacto y una foto opcional.
- **[Maqueta 3D](modelo.js)**: arma un edificio de 2 a 6 pisos con departamentos amueblados de 1 o 2 dormitorios, sin escala real.
- **[Recorrido de cámara y escenas](estudio.js)**: lleva la cámara del barrio al departamento, con un mapa ilustrativo, una transición al anochecer, los pisos separados y la oferta.
- **[Generador de video](ferramentas/render.mjs)**: genera en tu computadora el video de 40 segundos del inmueble o el de 29 segundos que presenta el kit, ambos con música.

**Qué incluye**

- **[Manual paso a paso](PLAYBOOK.es.md)**: explica en tres idiomas cómo instalar el kit, revisar las imágenes, generar los videos y adaptar la ficha.
- **[Pruebas automáticas](testes.test.js)**: verifican que se acepte la ficha de ejemplo, se rechacen los datos inválidos y se armen los pisos.
- **[Música, tipografía y biblioteca 3D](vendor/)**: reúne en la carpeta del kit la música del video, la tipografía de los títulos y el código que dibuja en 3D.

## El proceso, de principio a fin

1. 🧠 Descarga el proyecto en una computadora con Linux, Git, Node 24 y FFmpeg con libx264. Abre la terminal y ejecuta los siguientes comandos. Playwright controla el navegador durante la grabación.

```bash
git clone https://github.com/inematds/imobdraw63.git
cd imobdraw63
npm install --no-save playwright@1.64.0
npx playwright install chromium
node --test
```

2. 🧠 Haz una copia de seguridad con `cp ficha.json exemplo.json`. Sustituye `ficha.json` por la ficha descargada del estudio. Para reproducir el ejemplo, basta con conservar la original. La opción de foto acepta un nombre de archivo simple, como `fachada.jpg`. La foto debe estar en la raíz del proyecto y tener orientación vertical. Deja la opción vacía para conservar la maqueta. La foto aparece mediante un fundido y se recorta para llenar la pantalla.
3. ⚙️ Genera las imágenes de revisión y los dos videos. Los comandos sobrescriben los archivos con el mismo nombre en `saida/`.

```bash
node ferramentas/render.mjs demo 6 18 24 28 32 37
node ferramentas/render.mjs demo
node ferramentas/render.mjs promo
ffprobe -hide_banner saida/demo.mp4
ffprobe -hide_banner saida/promo.mp4
```

4. 🧠 Revisa el nombre del complejo residencial, los dos planos, la oferta y el sonido. Los archivos locales son independientes de los ejemplos publicados. La distribución es manual.

## Hoja de ruta

- Disponible en esta versión — ficha editable, edificio de 2 a 6 pisos, opción de 1 o 2 dormitorios por vivienda, mapa ilustrativo, iluminación, pisos separados, entrada por la ventana, foto opcional y dos videos en portugués.
- Próxima etapa propuesta — importar modelos arquitectónicos y recorridos verificados, permitir que se desactiven escenas y que se cambie la identidad visual.
- Más adelante — integración con un catálogo inmobiliario, información de disponibilidad y variantes por agente inmobiliario. Aún no hay integración con un CRM ni publicación automática.

## Créditos

Código bajo licencia MIT, con un servidor local adaptado del proyecto como-funciona-3d. [Three.js](vendor/three/LICENSE) y [Sora](vendor/OFL.txt) conservan sus propias licencias. La música [Tropicorp Advertisement, code_box](https://freesound.org/s/561190/) se usa bajo CC0, con ajustes de tempo y volumen. Las ilustraciones de la guía se crearon con Codex. Los fotogramas y los videos muestran lo que genera el motor.
