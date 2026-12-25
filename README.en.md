# ImobDraw63

![ImobDraw63](guia/assets/banner-en.jpg)

[Studio](https://inematds.github.io/imobdraw63/) · [Guide](https://inematds.github.io/imobdraw63/guia/) · [Build from scratch](PLAYBOOK.en.md) · [Português](README.md) · [English](README.en.md) · [Español](README.es.md)

## What it is

Turn a condominium listing into a vertical 3D video. In the studio, edit the fields, select **Aplicar ficha**, and click **Reproduzir**. No sign-up is required. The preview has no sound. Use the local kit to generate the MP4 with music.

🎬 [40-second demo](https://inematds.github.io/imobdraw63/guia/assets/demo.mp4) · [29-second engine overview](https://inematds.github.io/imobdraw63/guia/assets/promo.mp4)

Casa das Araucárias, the price, the neighborhood, and the floor plans are fictional. The architecture is an editable model. The map does not use geolocation. The floor area comes from the listing, and the drawings are not to scale. The rooms illustrate how two different layouts serve different needs. For real listings, adapt the map, architecture, and copy using verified data and authorized images. Keep the label indicating that the images are for illustrative purposes.

## How much it costs

The guide, the studio, and the kit are free, and creating the video on your computer has no usage fees. AI is optional: if you want it to handle installation and export for you, you may need a subscription. Check the price on the official website.

- **🧠 AI:** Optional. With the ready-made prompt from the guide, it checks what's missing on your computer, validates the form, and helps create the video. This uses your plan's limit.
- **⚙️ Software, no AI:** The studio shows the preview in your browser. On your computer, the kit builds the 3D model, records the frames, and adds the music, without using any AI.

## What’s in the kit

This kit helps you turn a condo development’s property sheet into an animated vertical 3D video showing the building exterior, illustrative floor plans, and your closing message. Here’s what you get:

**Main components**

- **[Browser studio](index.html)**: plays the preview without sound and lets you edit the property details and download the completed property sheet.
- **[Property sheet](ficha.json)**: stores the property name, neighborhood, number of floors, wood color, two units, price, contact information, and an optional photo.
- **[3D model](modelo.js)**: assembles a building with two to six floors and furnished one- or two-bedroom apartments. The model is not to scale.
- **[Camera path and scenes](estudio.js)**: takes the camera from the neighborhood to the apartment, showing an illustrative map, the transition from day to night, the floors moving apart, and the property offer.
- **[Video generator](ferramentas/render.mjs)**: creates a 40-second property video or a 29-second kit introduction on your computer, both with music.

**What’s included**

- **[Step-by-step guide](PLAYBOOK.en.md)**: explains in three languages how to install the kit, check the visuals, create the videos, and adapt the property sheet.
- **[Automated tests](testes.test.js)**: verify that the sample property sheet is accepted, invalid data is rejected, and the floors are assembled.
- **[Music, font, and 3D library](vendor/)**: includes the video soundtrack, the title font, and the code that renders the 3D scenes, all in the kit folder.

## The process from start to finish

1. 🧠 Download the project on a Linux computer with Git, Node 24, and FFmpeg with libx264. Open a terminal and run the commands below. Playwright controls the browser during recording.

   ```bash
   git clone https://github.com/inematds/imobdraw63.git
   cd imobdraw63
   npm install --no-save playwright@1.64.0
   npx playwright install chromium
   node --test
   ```

2. 🧠 Make a backup with `cp ficha.json exemplo.json`. Replace `ficha.json` with the listing file you downloaded from the studio. To reproduce the example, keep the original file. The photo option accepts a simple filename such as `fachada.jpg` for a portrait-oriented image in the project root. Leave the option blank to keep the 3D model. The photo fades in and is cropped to fill the screen.
3. ⚙️ Generate stills for review and both videos. These commands overwrite files with the same names in `saida/`.

   ```bash
   node ferramentas/render.mjs demo 6 18 24 28 32 37
   node ferramentas/render.mjs demo
   node ferramentas/render.mjs promo
   ffprobe -hide_banner saida/demo.mp4
   ffprobe -hide_banner saida/promo.mp4
   ```

4. 🧠 Check the development name, both floor plans, the offer, and the audio. The local files are separate from the published examples. Distribution is manual.

## Roadmap

- **Available in this version** — an editable listing, a 2- to 6-story building, a choice of 1 or 2 bedrooms per unit, an illustrative map, lighting, separate floors, entry through a window, an optional photo, and two videos in Portuguese.
- **Proposed next step** — import architectural models and verified routes, with options to disable scenes and change the branding.
- **Later** — integration with a property catalog, unit availability, and versions tailored to individual agents. CRM integration and automatic publishing are still unavailable.

## Credits

The code is MIT-licensed. The local server is adapted from the como-funciona-3d project. [Three.js](vendor/three/LICENSE) and [Sora](vendor/OFL.txt) retain their own licenses. The music, [Tropicorp Advertisement by code_box](https://freesound.org/s/561190/), is licensed under CC0 and has been adjusted for tempo and volume. The guide artwork was created with Codex. The stills and videos show the engine’s output.
