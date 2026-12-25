// Genera dist/: copia public/, llegeix data/kids.json (i els GPX de data/rutes/) i escriu index.html i recorreguts.html.
// Si hi ha data/feec.json (amb els GPX de data/feec/), també feec.html: les propostes per al circuit de la FEEC;
// i si té «proposta», proposta-feec.html, la mateixa informació per passar-la a mà, sense enllaços i sense que res hi enllaci.
// El CSS el compila després Tailwind (vegeu package.json).
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { existsSync } from "node:fs";
import { inici, recorreguts, feec, propostaFeec, noTrobada } from "./plantilles.mjs";
import { llegirGpx, analitzar } from "./rutes.mjs";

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
const voltes = [];
for (const r of kids.recorreguts ?? []) {
  const fitxer = path.join(arrel, "data", r.gpx ?? "");
  if (!r.nom || !/^rutes\/[^/]+\.gpx$/.test(r.gpx ?? "") || !existsSync(fitxer)) { errors.push(`recorreguts: «${r.nom ?? ""}» necessita nom i un GPX que existeixi a data/rutes/ («${r.gpx ?? ""}»)`); continue; }
  const dades = analitzar(llegirGpx(await readFile(fitxer, "utf8")));
  if (dades.traçat.length < 2) { errors.push(`recorreguts: el GPX «${r.gpx}» no té cap traçat`); continue; }
  if (r.ruta && !enllac(r.ruta)) errors.push(`recorreguts: «${r.nom}»: l'enllaç de Wikiloc ha de començar per https://`);
  voltes.push({ ...r, ...dades, pujada: r.desnivell ?? dades.pujada });
}
// Propostes per a la FEEC (opcional)
const fitxerFeec = path.join(arrel, "data", "feec.json");
const propostes = existsSync(fitxerFeec) ? JSON.parse(await readFile(fitxerFeec, "utf8")) : null;
const rutesFeec = [];
if (propostes) {
  if (!propostes.titol) errors.push("feec.json: falta el títol");
  for (const r of propostes.rutes ?? []) {
    const fitxer = path.join(arrel, "data", r.gpx ?? "");
    if (!/^Sub-\d+$/.test(r.categoria ?? "") || !/^feec\/[^/]+\.gpx$/.test(r.gpx ?? "") || !existsSync(fitxer)) { errors.push(`feec.json: «${r.categoria ?? ""}» necessita una categoria com «Sub-10» i un GPX que existeixi a data/feec/ («${r.gpx ?? ""}»)`); continue; }
    const dades = analitzar(llegirGpx(await readFile(fitxer, "utf8")));
    if (dades.traçat.length < 2 || !dades.perfil.length) { errors.push(`feec.json: el GPX «${r.gpx}» no té traçat o no té altituds`); continue; }
    rutesFeec.push({ ...r, ...dades });
  }
  if (!rutesFeec.length) errors.push("feec.json: no hi ha cap ruta");
  for (const o of propostes.proposta?.organitzadors ?? [])
    if (!/^img\/[^/]+$/.test(o.logo ?? "") || !existsSync(path.join(arrel, "public", o.logo))) errors.push(`feec.json: el logo «${o.logo ?? ""}» de «${o.nom ?? ""}» no és a public/img/`);
}
for (const g of kids.mesGrans ?? []) if (!g.nom || !enllac(g.url) || !g.url) errors.push(`mesGrans: «${g.nom ?? ""}» necessita nom i un enllaç https://`);
if (errors.length) {
  console.error("No s'ha generat la web. Errors a data/kids.json:\n- " + errors.join("\n- "));
  process.exit(1);
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(arrel, "public"), dist, { recursive: true });
// Els GPX també es publiquen, perquè les famílies els puguin baixar
if (voltes.length) await cp(path.join(arrel, "data", "rutes"), path.join(dist, "rutes"), { recursive: true });
if (rutesFeec.length) await cp(path.join(arrel, "data", "feec"), path.join(dist, "feec"), { recursive: true });

// Els enllaços a altres webs s'obren en una pestanya nova
const pestanyaNova = (html) => html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
const ambFeec = rutesFeec.length > 0;
const feecAlMenu = ambFeec && propostes.alMenu === true; // si no, feec.html es fa però no s'hi enllaça
await writeFile(path.join(dist, "index.html"), pestanyaNova(inici(kids, voltes, feecAlMenu)), "utf8");
if (voltes.length) await writeFile(path.join(dist, "recorreguts.html"), pestanyaNova(recorreguts(kids, voltes, feecAlMenu)), "utf8");
if (ambFeec) await writeFile(path.join(dist, "feec.html"), pestanyaNova(feec(kids, propostes, rutesFeec)), "utf8");
// Sense pestanyaNova: no té cap enllaç
if (ambFeec && propostes.proposta) await writeFile(path.join(dist, "proposta-feec.html"), propostaFeec(kids, propostes, rutesFeec), "utf8");

// GitHub Pages ensenya 404.html a qualsevol adreça que no existeix, també dins de carpetes (/una/altra): cal que els enllaços i les imatges surtin de l'arrel
const desDeLArrel = (html) => html.replace(/ (href|src)="(?!https?:|mailto:|#|\/)/g, ' $1="/');
await writeFile(path.join(dist, "404.html"), pestanyaNova(desDeLArrel(noTrobada(kids, voltes, feecAlMenu))), "utf8");

// Per als cercadors: sitemap.xml amb les pàgines públiques i robots.txt, que diu on és
// Les propostes per a la FEEC no hi surten mentre no siguin al menú, i proposta-feec.html no hi surt mai
const web = "https://kids.balcoemporda.cat/";
const mapa = ["index.html", voltes.length && "recorreguts.html", feecAlMenu && "feec.html"].filter(Boolean).map((p) => `  <url><loc>${web}${p === "index.html" ? "" : p}</loc></url>`).join("\n");
await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${mapa}\n</urlset>\n`, "utf8");
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${web}sitemap.xml\n`, "utf8");

console.log(`Generades les pàgines a dist/ (${["inici", voltes.length && "recorreguts", ambFeec && "propostes FEEC", ambFeec && propostes.proposta && "proposta FEEC sense enllaços"].filter(Boolean).join(", ")})`);
