# Set up ImobDraw63 on your computer

You’ll recreate two videos on Linux and customize a data sheet without changing the original model.

```text
ficha.json → validation → building and apartments → camera → frames → MP4 with music
```

## Before you start

Tested in December 2026 on Linux ARM64 with Node 24, Playwright 1.64 and Chromium, FFmpeg 6 with libx264, Git, and npm. The browser needs WebGL 2 support. Set aside disk space for the browser and the output files. The kit is free, and local production requires no paid services. You’ll need an internet connection during installation. Optional tools such as coding assistants may have their own costs.

## 1. 🧠 Prepare a working directory

In an empty directory, check that the tools are available and download the code.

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

Check the versions and confirm that all five tests pass. If Linux reports missing system libraries, ask your administrator to install the Chromium dependencies.

## 2. 🧠 Get to know the files

- `index.html` opens the studio. `estudio.js` controls the text and camera throughout the video.
- `modelo.js` validates the data sheet and creates the 3D components. The `predio` function puts each floor in its own group so it can be separated from the other floors.
- `ficha.json` contains the name, location, number of floors, wood details, two units, price, contact information, and a photo.
- `ferramentas/nav.mjs` starts a temporary server that’s accessible only on your computer. `ferramentas/render.mjs` captures each frame and assembles the audio with FFmpeg.
- `vendor/` contains the Three.js library, the font, the licenses, and the soundtrack. `guia/` contains the published material.
- `package.json` configures Node. `testes.test.js` checks the data and components. `saida/` is created when you generate the videos.

```bash
cat ficha.json
cp ficha.json exemplo.json
cmp exemplo.json ficha.json
```

Confirm that the comparison reports no differences. For a custom test, change `andares` from 4 to 3 in the data sheet or use the **Baixar ficha** option in the studio. For a local photo, use a simple filename with no directory path. The main text fields allow up to 28 characters, and unit names allow up to 16.

## 3. ⚙️ Check the frames before rendering

```bash
node ferramentas/render.mjs demo 6 18 24 28 32 37
ls saida/*.jpg
```

Check the six images. The first shows the building, the second separates the floors, the third and fourth compare the spaces, the fifth returns to the facade, and the last shows the offer. To test another color with an assistant, use this prompt.

> Make a copy of the data sheet. Change only the wood color to #884020 and generate the frames at 6 and 18 seconds. Show both images and wait before rendering the video.

## 4. ⚙️ Export and verify

```bash
node ferramentas/render.mjs demo
node ferramentas/render.mjs promo
for filme in saida/demo.mp4 saida/promo.mp4; do
  ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv "$filme"
done
```

Expect vertical H.264 video at 1080 × 1920 with AAC audio, 1,200 frames in the first video, and 870 in the second. Open both and check the transition through the window. The second video promotes the rendering engine itself. Do not use the model as a technical drawing.

## Operation and troubleshooting

There’s no scheduling. The terminal displays progress every five seconds of video. To stop a render, press Ctrl+C, then rerun the command to regenerate the interrupted file. If the browser fails to initialize graphics, rerun the command with `SEM_GPU=1` before `node` to use software rendering. If validation rejects the data sheet, compare it with your original copy. When changing the camera, check the frames where it returns after the floor plan and verify that the line advances on the map, as described in [observed failures](FALHAS.md).

## Next adaptation

To create a different facade, edit the component groups in `modelo.js`. To change the camera movement, edit its path in `estudio.js`. Rerun the tests and check the preview on a phone before sharing.