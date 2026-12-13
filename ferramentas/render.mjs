import { servir, abrir, RAIZ } from "./nav.mjs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import { validar } from "../modelo.js";
process.chdir(RAIZ);
validar(JSON.parse(fs.readFileSync("ficha.json")));
let [modo = "demo", ...tempos] = process.argv.slice(2);
if (!["demo", "promo"].includes(modo)) throw Error("Use demo ou promo");
let ad = modo === "promo",
  dur = ad ? 29 : 40;
fs.mkdirSync("saida", { recursive: true });
const { s, base } = await servir();
const { p, b, erros } = await abrir(base + "/index.html");
const frame = async (t) =>
  Buffer.from(
    await p.evaluate(([t, a]) => window.frame(t, a), [t, ad]),
    "base64",
  );
try {
  if (tempos.length) {
    for (let t of tempos)
      fs.writeFileSync("saida/" + modo + "-" + t + ".jpg", await frame(+t));
  } else {
    const alvo = "saida/" + modo + ".mp4";
    const ff = spawn(
      "ffmpeg",
      [
        "-v",
        "error",
        "-y",
        "-framerate",
        "30",
        "-f",
        "image2pipe",
        "-c:v",
        "mjpeg",
        "-i",
        "-",
        "-i",
        "vendor/trilha.mp3",
        "-af",
        "atempo=" +
          (ad ? 1.03 : 0.93) +
          ",afade=t=in:d=0.35,afade=t=out:st=" +
          (dur - 1.4) +
          ":d=1.4,loudnorm=I=-14:TP=-1.5:LRA=9",
        "-t",
        String(dur),
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-ar",
        "48000",
        "-c:v",
        "libx264",
        "-threads",
        "6",
        "-preset",
        "fast",
        "-crf",
        "17",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        alvo,
      ],
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    const end = once(ff, "close");
    for (let i = 0; i < dur * 30; i++) {
      if (!ff.stdin.write(await frame(i / 30))) await once(ff.stdin, "drain");
      if (i % 150 === 0) console.log(modo, i / 30);
    }
    ff.stdin.end();
    if ((await end)[0]) throw Error("FFmpeg falhou");
    console.log(alvo);
  }
  if (erros.length) console.log(erros.slice(0, 3));
} finally {
  await b.close();
  s.close();
}
