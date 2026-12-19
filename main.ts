// Lantern Ridge — Ring Courier
// Entry program: copies the static game and screenshots into /output when run
// by the make.fun harness; locally it just reports the entry layout.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";

const out = process.argv[2] ?? "/output";
try {
  mkdirSync(out, { recursive: true });
  if (existsSync("game")) cpSync("game", `${out}/game`, { recursive: true });
  if (existsSync("screenshots")) cpSync("screenshots", `${out}/screenshots`, { recursive: true });
  writeFileSync(`${out}/dossier.json`, JSON.stringify({
    title: "Lantern Ridge — Ring Courier",
    summary: "Chase-view ring courier flight over dusk ridges: steer with mouse or arrows, manage throttle, fly through glowing rings toward the runway. HUD shows altitude, speed and heading; artificial horizon and score included.",
    controls: "Mouse/arrows steer, W/S throttle, Shift boost, Space brake",
  }, null, 2));
  console.log("wrote entry to", out);
} catch (e) {
  console.log("local check only:", String(e));
}
