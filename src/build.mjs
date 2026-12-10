// Genera dist/: copia public/, llegeix data/kids.json i escriu index.html.
// El CSS el compila després Tailwind (vegeu package.json).
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { inici } from "./plantilles.mjs";

const arrel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(arrel, "dist");

const kids = JSON.parse(await readFile(path.join(arrel, "data", "kids.json"), "utf8"));

// Errors que farien la pàgina incoherent: millor aturar la generació que publicar-la
const errors = [];
const hora = (h) => /^\d{2}:\d{2}$/.test(h ?? "");
const enllac = (u) => u == null || /^https?:\/\//.test(u);
if (!kids.nom) errors.push("falta el nom");
if (!/^\d{4}-\d{2}-\d{2}$/.test(kids.dia ?? "") || Number.isNaN(new Date(`${kids.dia}T12:00:00`).getTime())) errors.push(`la data «${kids.dia}» és incorrecta (ha de ser AAAA-MM-DD)`);
if (!hora(kids.hora)) errors.push(`l'hora «${kids.hora}» és incorrecta (ha de ser HH:MM)`);
if (!kids.lloc) errors.push("falta el lloc");
for (const camp of ["mapa", "inscripcions", "webConsell"]) if (!enllac(kids[camp])) errors.push(`${camp}: l'enllaç ha de començar per https://`);
if (kids.coordenades && !(Math.abs(kids.coordenades.lat) <= 90 && Math.abs(kids.coordenades.lon) <= 180)) errors.push("coordenades: cal lat i lon (números, per exemple 42.309269 i 3.153048)");
for (const h of kids.horari ?? []) if (!hora(h.hora) || !h.text) errors.push(`horari: cada línia necessita hora (HH:MM) i text («${h.text ?? ""}»)`);
for (const c of kids.categories ?? []) {
  if (!c.nom || (c.hora && !hora(c.hora))) errors.push(`categories: «${c.nom ?? ""}» necessita nom i, si en té, l'hora en format HH:MM`);
  if (!enllac(c.ruta)) errors.push(`categories: «${c.nom ?? ""}»: l'enllaç de la ruta ha de començar per https://`);
}
for (const g of kids.mesGrans ?? []) if (!g.nom || !enllac(g.url) || !g.url) errors.push(`mesGrans: «${g.nom ?? ""}» necessita nom i un enllaç https://`);
if (errors.length) {
  console.error("No s'ha generat la web. Errors a data/kids.json:\n- " + errors.join("\n- "));
  process.exit(1);
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(arrel, "public"), dist, { recursive: true });

// Els enllaços a altres webs s'obren en una pestanya nova
const pestanyaNova = (html) => html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
await writeFile(path.join(dist, "index.html"), pestanyaNova(inici(kids)), "utf8");
console.log("Generada la pàgina a dist/index.html");
