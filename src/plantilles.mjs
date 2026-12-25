// L'HTML de la web de les curses infantils: la pàgina d'inici, amb tota la informació, la dels recorreguts
// i la de les propostes per al circuit de la FEEC.

// Comptador de visites (balcoemporda.goatcounter.com), compartit per les tres webs: per això el camí inclou el domini.
// No fa servir galetes i no compta les visites a localhost.
const comptador = `<script>window.goatcounter = { path: () => location.host + location.pathname.replace(/index\\.html$/, "") };</script>
<script data-goatcounter="https://balcoemporda.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`;

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// A migdia, perquè el fus horari no canviï el dia
const data = (iso, opcions) => new Date(`${iso}T12:00:00`).toLocaleDateString("ca", { ...opcions, timeZone: "Europe/Madrid" });

// Colors que es van alternant a les targetes, perquè la pàgina sigui alegre
const colors = [
  "bg-sol-100 border-sol-300",
  "bg-mar-50 border-mar-200",
  "bg-gerd-100 border-gerd-400/40",
];

const titolSeccio = (id, emoji, text) =>
  `<h2 id="${id}" class="scroll-mt-24 font-display text-3xl font-extrabold text-mar-700 sm:text-4xl"><span aria-hidden="true">${emoji}</span> ${esc(text)}</h2>`;

// Distàncies com les de Wikiloc: «3,65 km»
const km = (metres) => `${(metres / 1000).toLocaleString("ca", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} km`;

// Muntanyes de colors per a la capçalera (dibuix senzill, sense imatges)
const muntanyes = `<svg class="absolute inset-x-0 bottom-0 h-40 w-full sm:h-56" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 220 L0 140 L180 60 L330 150 L520 30 L720 160 L900 70 L1080 150 L1260 50 L1440 130 L1440 220 Z" fill="#91fee8" />
  <path d="M0 220 L0 170 L240 100 L420 180 L640 90 L860 190 L1060 110 L1280 180 L1440 120 L1440 220 Z" fill="#0fb8a6" />
  <path d="M0 220 L0 200 C 240 160, 480 230, 720 190 S 1200 160, 1440 200 L1440 220 Z" fill="#fffbf0" />
</svg>`;

export function inici(k, voltes = [], ambFeec = false) {
  const diaSetmana = data(k.dia, { weekday: "long" });
  const diaMes = data(k.dia, { day: "numeric", month: "long" });
  const titol = `${k.nom} ${k.dia.slice(0, 4)}`;
  const descripcio = `${k.lema ? k.lema + ". " : ""}${diaSetmana} ${diaMes} a les ${k.hora}, ${k.lloc}${k.poble ? ` (${k.poble})` : ""}.`;

  // Mapa: l'enllaç de Google Maps si n'hi ha; si no, un fet a partir de les coordenades
  const c = k.coordenades;
  const enllacMapa = k.mapa ?? (c ? `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lon}` : null);
  const mapaIncrustat = c
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${c.lon - 0.006},${c.lat - 0.003},${c.lon + 0.006},${c.lat + 0.003}&layer=mapnik&marker=${c.lat},${c.lon}`
    : null;

  // «Veure la ruta» de cada categoria porta a la seva volta de la pàgina de recorreguts (la que té el mateix enllaç de Wikiloc).
  // Si no n'hi ha cap, va a Wikiloc.
  const enllacRuta = (c) => {
    const volta = c.ruta && voltes.find((v) => v.ruta === c.ruta);
    return volta ? `recorreguts.html#${slug(volta.nom)}` : c.ruta;
  };

  const boto = (href, text, estil) => `<a href="${esc(href)}" class="inline-flex items-center gap-2 rounded-full px-6 py-3 text-lg font-bold shadow-md transition hover:-translate-y-0.5 ${estil}">${text}</a>`;
  const botoInscripcions = k.inscripcions
    ? boto(k.inscripcions, "✏️ Inscripcions", "bg-gerd-500 text-white hover:bg-gerd-600")
    : `<span class="inline-flex items-center gap-2 rounded-full bg-white/70 px-6 py-3 text-lg font-bold text-verdera-700">✏️ Inscripcions aviat</span>`;

  const cos = `
<section class="relative overflow-hidden bg-sol-300 pb-48 pt-12 sm:pb-64 sm:pt-16">
  <div class="relative z-10 mx-auto max-w-5xl px-4 text-center">
    <p class="inline-block -rotate-2 rounded-full bg-white px-4 py-1 text-sm font-bold uppercase tracking-wide text-gerd-600 shadow">Curses de muntanya infantils</p>
    <h1 class="mt-5 font-display text-5xl font-extrabold leading-none text-verdera-900 sm:text-7xl">${esc(k.nom)}</h1>
    ${k.lema ? `<p class="mx-auto mt-4 max-w-2xl text-xl font-semibold text-verdera-800 sm:text-2xl">${esc(k.lema)}</p>` : ""}
    <div class="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-white p-5 shadow-xl sm:gap-6 sm:px-8">
      <div class="flex size-24 rotate-3 flex-col items-center justify-center rounded-2xl bg-gerd-500 text-white shadow-md">
        <span class="font-display text-4xl font-extrabold leading-none">${esc(data(k.dia, { day: "numeric" }))}</span>
        <span class="mt-1 text-sm font-bold uppercase">${esc(data(k.dia, { month: "short" }).replace(".", ""))}</span>
      </div>
      <div class="text-left">
        <p class="font-display text-2xl font-extrabold text-verdera-900">${esc(diaSetmana[0].toUpperCase() + diaSetmana.slice(1))}, ${esc(diaMes)}</p>
        <p class="mt-1 text-lg text-verdera-700">🕙 A les <strong>${esc(k.hora)}</strong></p>
        <p class="text-lg text-verdera-700">📍 ${esc(k.lloc)}${k.poble ? `, ${esc(k.poble)}` : ""}</p>
      </div>
    </div>
    <p id="compte" data-dia="${esc(k.dia)}" class="mt-5 font-display text-2xl font-extrabold text-gerd-600" hidden></p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      ${botoInscripcions}
      ${enllacMapa ? boto(enllacMapa, "🗺️ Com arribar-hi", "bg-mar-600 text-white hover:bg-mar-700") : ""}
    </div>
  </div>
  ${muntanyes}
</section>

<div class="mx-auto max-w-5xl space-y-20 px-4">
  ${
    k.presentacio?.length || k.webConsell
      ? `<section>
    ${titolSeccio("com-funciona", "🏃", "Com funciona")}
    <div class="mt-6 space-y-4 text-lg text-verdera-800">
      ${(k.presentacio ?? []).map((p) => `<p>${esc(p)}</p>`).join("\n      ")}
    </div>
    ${
      k.webConsell
        ? `<a href="${esc(k.webConsell)}" class="mt-6 flex items-center gap-4 rounded-3xl border-2 border-mar-200 bg-mar-50 p-5 hover:border-mar-500">
      <span class="text-4xl" aria-hidden="true">📋</span>
      <span><span class="block font-display text-xl font-extrabold text-mar-700">Categories, recorreguts i inscripcions</span><span class="text-verdera-700">A la web del circuit del Consell Esportiu de l'Alt Empordà →</span></span>
    </a>`
        : ""
    }
  </section>`
      : ""
  }

  ${
    k.horari?.length
      ? `<section>
    ${titolSeccio("horari", "⏰", "Horari")}
    <ol class="mt-6 space-y-3">
      ${k.horari
        .map(
          (h, i) => `<li class="flex items-center gap-4 rounded-2xl border-2 p-4 ${colors[i % colors.length]}">
        <span class="w-20 shrink-0 font-display text-2xl font-extrabold tabular-nums text-verdera-900">${esc(h.hora)}</span>
        <span class="text-lg font-semibold text-verdera-800">${esc(h.text)}</span>
      </li>`
        )
        .join("\n      ")}
    </ol>
  </section>`
      : ""
  }

  ${
    k.categories?.length
      ? `<section>
    ${titolSeccio("categories", "🎽", "Categories")}
    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      ${k.categories
        .map(
          (c, i) => `<div class="rounded-3xl border-2 p-5 ${colors[i % colors.length]}">
        <p class="font-display text-2xl font-extrabold text-verdera-900">${esc(c.nom)}</p>
        ${c.edats ? `<p class="mt-1 text-verdera-700">${esc(c.edats)}</p>` : ""}
        ${c.recorregut ? `<p class="mt-2 text-lg font-semibold text-verdera-800">${esc(c.recorregut)}</p>` : ""}
        <p class="mt-2 flex flex-wrap gap-x-4 font-semibold text-verdera-800">${c.distancia ? `<span>📏 ${esc(c.distancia)}</span>` : ""}${c.desnivell ? `<span>⛰️ ${esc(c.desnivell)}</span>` : ""}${c.hora ? `<span>🕙 ${esc(c.hora)}</span>` : ""}</p>
        ${enllacRuta(c) ? `<a href="${esc(enllacRuta(c))}" class="mt-3 inline-block font-bold text-mar-700 hover:underline">🗺️ Veure la ruta →</a>` : ""}
      </div>`
        )
        .join("\n      ")}
    </div>
  </section>`
      : ""
  }

  ${
    voltes.length
      ? `<section>
    ${titolSeccio("recorreguts", "🗺️", "Recorreguts")}
    <a href="recorreguts.html" class="group mt-6 block rounded-3xl border-2 border-mar-200 bg-mar-50 p-6 transition hover:-translate-y-0.5 hover:border-mar-500">
      <p class="text-lg text-verdera-800">Mira el mapa i el perfil de cada volta, i baixa't el GPX.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        ${voltes.map((v, i) => `<span class="rounded-full border-2 px-4 py-2 font-bold text-verdera-900 ${colors[i % colors.length]}">${esc(v.nom)} · ${esc(km(v.metres))}</span>`).join("\n        ")}
      </div>
      <p class="mt-4 font-display text-xl font-extrabold text-mar-700">Veure els recorreguts <span class="inline-block transition group-hover:translate-x-1">→</span></p>
    </a>
  </section>`
      : ""
  }

  ${
    ambFeec
      ? `<section>
    <a href="feec.html" class="group flex items-center gap-4 rounded-3xl border-2 border-gerd-400/40 bg-gerd-100 p-6 transition hover:-translate-y-0.5 hover:border-gerd-500">
      <span class="text-4xl" aria-hidden="true">🏔️</span>
      <span><span class="block font-display text-2xl font-extrabold text-verdera-900">Propostes per a la FEEC</span><span class="text-lg text-verdera-800">Els recorreguts que proposem per entrar al circuit de curses de muntanya de la FEEC, un per categoria <span class="inline-block transition group-hover:translate-x-1">→</span></span></span>
    </a>
  </section>`
      : ""
  }

  ${
    mapaIncrustat
      ? `<section>
    ${titolSeccio("on-es", "📍", "On és")}
    <p class="mt-4 text-lg text-verdera-800">${esc(k.lloc)}${k.poble ? `, ${esc(k.poble)}` : ""}.</p>
    <div class="mt-6 overflow-hidden rounded-3xl border-4 border-mar-200 shadow-md">
      <iframe src="${esc(mapaIncrustat)}" title="Mapa: ${esc(k.lloc)}" class="block h-80 w-full sm:h-96" loading="lazy"></iframe>
    </div>
    <div class="mt-4 flex flex-wrap gap-3">
      ${boto(enllacMapa, "🗺️ Obre-ho a Google Maps", "bg-mar-600 text-white hover:bg-mar-700")}
    </div>
  </section>`
      : ""
  }

  ${
    k.consells?.length
      ? `<section>
    ${titolSeccio("consells", "🎒", "Per a les famílies")}
    <ul class="mt-6 grid gap-3 sm:grid-cols-2">
      ${k.consells.map((c) => `<li class="flex gap-3 rounded-2xl bg-white p-4 text-lg text-verdera-800 shadow-sm"><span aria-hidden="true">✅</span><span>${esc(c)}</span></li>`).join("\n      ")}
    </ul>
  </section>`
      : ""
  }

  ${
    k.mesGrans?.length
      ? `<section>
    ${titolSeccio("mes-grans", "⛰️", "I quan siguis més gran…")}
    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      ${k.mesGrans
        .map(
          (g) => `<a href="${esc(g.url)}" class="group rounded-3xl bg-verdera-900 p-6 text-white shadow-md transition hover:-translate-y-0.5">
        <p class="font-display text-2xl font-extrabold">${esc(g.nom)} <span class="text-sol-300 transition group-hover:translate-x-1">→</span></p>
        ${g.text ? `<p class="mt-2 text-verdera-100">${esc(g.text)}</p>` : ""}
      </a>`
        )
        .join("\n      ")}
    </div>
  </section>`
      : ""
  }
</div>

<script>
// Compte enrere fins al dia de les curses (es calcula al navegador, així sempre està al dia)
(() => {
  const el = document.getElementById("compte");
  const avui = new Date(new Date().toLocaleDateString("sv-SE") + "T12:00:00");
  const dies = Math.round((new Date(el.dataset.dia + "T12:00:00") - avui) / 86400000);
  el.textContent = dies > 1 ? "Falten " + dies + " dies! 🎉" : dies === 1 ? "És demà! 🎉" : dies === 0 ? "És avui! 🎉" : "Gràcies per venir! Aviat anunciarem la propera edició.";
  el.hidden = false;
})();
</script>`;

  return pagina(k, { titol, descripcio, cos, esInici: true, ambFeec });
}

// Capçalera, menú i peu, iguals a totes les pàgines.
// A la pàgina d'inici els enllaços del menú van a l'apartat; a les altres, a l'apartat de l'inici.
function pagina(k, { titol, descripcio, cos, esInici = false, capInicial = "", ambFeec = false, actual = "" }) {
  const inici = esInici ? "" : "index.html";
  const enllac = (href, text, mida) => `<a href="${href}" class="hidden rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60 ${mida}">${text}</a>`;
  return `<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titol)}</title>
<meta name="description" content="${esc(descripcio)}">
<meta property="og:title" content="${esc(titol)}">
<meta property="og:description" content="${esc(descripcio)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ca_ES">
<meta property="og:image" content="https://kids.balcoemporda.cat/img/compartir.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fcdc4d">
<link rel="icon" href="img/logo-cursa.svg" type="image/svg+xml">
${capInicial}<link rel="stylesheet" href="css/site.css">
${comptador}
</head>
<body class="flex min-h-screen flex-col bg-crema text-verdera-950 antialiased">
<a href="#contingut" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">Salta al contingut</a>

<header class="sticky top-0 z-[1100] bg-sol-300/95 backdrop-blur">
  <div class="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2">
    <a href="index.html" class="flex items-center gap-2">
      <img src="img/logo-cursa.svg" alt="" class="size-10">
      <span class="font-display text-lg font-extrabold text-verdera-900">Balcó Kids</span>
    </a>
    <nav class="ml-auto flex items-center gap-1 text-sm font-bold" aria-label="Principal">
      ${k.horari?.length ? enllac(`${inici}#horari`, "Horari", "sm:block") : ""}
      ${k.categories?.length ? enllac(`${inici}#categories`, "Categories", "sm:block") : ""}
      ${k.recorreguts?.length ? `<a href="recorreguts.html" class="rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60${actual === "recorreguts" ? " bg-white/70" : ""}">Recorreguts</a>` : ""}
      ${ambFeec ? `<a href="feec.html" class="rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60${actual === "feec" ? " bg-white/70" : ""}">FEEC</a>` : ""}
      ${k.coordenades ? enllac(`${inici}#on-es`, "On és", "md:block") : ""}
      ${k.inscripcions ? `<a href="${esc(k.inscripcions)}" class="rounded-full bg-gerd-500 px-4 py-2 text-white hover:bg-gerd-600">Inscripcions</a>` : ""}
    </nav>
  </div>
</header>

<main id="contingut" class="flex-1">
${cos}
</main>

<footer class="mt-24 bg-verdera-900 text-verdera-100">
  <div class="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center">
    <a href="https://balcoemporda.cat/" class="flex items-center gap-4 hover:text-white">
      <img src="img/logo-aebe.png" alt="" class="size-14 shrink-0">
      <span class="text-sm">Organitza<span class="block font-display text-lg font-bold text-white">Associació Excursionista Balcó de l'Empordà</span></span>
    </a>
    <div class="flex flex-col gap-1 text-sm sm:ml-auto sm:text-right">
      <a href="https://trail.balcoemporda.cat/" class="font-semibold text-sol-300 hover:text-white">Web de la cursa →</a>
      <span class="text-verdera-300">© ${new Date().getFullYear()}</span>
      <span class="text-xs text-verdera-300">Comptem les visites de manera anònima, sense galetes.</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

// Perfil d'altitud d'una volta. Les tres voltes fan servir la mateixa escala d'altitud,
// perquè es vegi quina puja més; l'eix de la distància és el de cada volta.
function perfilSvg(v, altMin, altMax, color = "#e11d74", farciment = "#fcdc4d") {
  const W = 600, H = 190, esq = 44, dre = 10, dalt = 12, baix = 26;
  const x = (m) => esq + (m / v.metres) * (W - esq - dre);
  const y = (e) => dalt + (1 - (e - altMin) / (altMax - altMin)) * (H - dalt - baix);
  const linia = v.perfil.map(([m, e], i) => `${i ? "L" : "M"}${x(m).toFixed(1)} ${y(e).toFixed(1)}`).join(" ");
  const area = `${linia} L${x(v.metres).toFixed(1)} ${H - baix} L${esq} ${H - baix} Z`;
  const pasAlt = altMax - altMin > 100 ? 50 : 25;
  const alts = [];
  for (let e = Math.ceil(altMin / pasAlt) * pasAlt; e <= altMax; e += pasAlt) alts.push(e);
  const pasDist = v.metres > 2000 ? 500 : v.metres > 500 ? 200 : 50;
  const dists = [];
  for (let m = 0; m <= v.metres; m += pasDist) dists.push(m);
  const etiquetaDist = (m) => (v.metres > 2000 ? `${(m / 1000).toLocaleString("ca")} km` : `${m} m`);
  return `<svg viewBox="0 0 ${W} ${H}" class="h-auto w-full" role="img" aria-label="Perfil d'altitud de ${esc(v.categoria ? "la ruta " + v.categoria : "la " + v.nom.toLowerCase())}: de ${Math.round(v.min)} a ${Math.round(v.max)} metres">
    ${alts.map((e) => `<line x1="${esq}" x2="${W - dre}" y1="${y(e).toFixed(1)}" y2="${y(e).toFixed(1)}" stroke="#0f766e" stroke-opacity=".15" /><text x="${esq - 6}" y="${(y(e) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#14532d">${e} m</text>`).join("\n    ")}
    <path d="${area}" fill="${farciment}" fill-opacity=".55" />
    <path d="${linia}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" />
    ${dists.map((m) => `<text x="${x(m).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#14532d">${etiquetaDist(m)}</text>`).join("\n    ")}
  </svg>`;
}

const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function recorreguts(k, voltes, ambFeec = false) {
  const titol = `Recorreguts · ${k.nom} ${k.dia.slice(0, 4)}`;
  const descripcio = `Mapa i perfil de les voltes de les curses infantils: ${voltes.map((v) => `${v.nom.toLowerCase()} (${km(v.metres)})`).join(", ")}.`;
  // Una mica de marge per dalt i per baix, perquè el perfil no toqui les vores
  const altMin = Math.floor((Math.min(...voltes.map((v) => v.min)) - 5) / 25) * 25;
  const altMax = Math.ceil((Math.max(...voltes.map((v) => v.max)) + 5) / 25) * 25;

  const cos = `
<section class="bg-sol-300 pb-10 pt-10">
  <div class="mx-auto max-w-5xl px-4">
    <a href="index.html" class="font-bold text-verdera-800 hover:underline">← Tornar a l'inici</a>
    <h1 class="mt-3 font-display text-5xl font-extrabold text-verdera-900 sm:text-6xl">🗺️ Recorreguts</h1>
    <p class="mt-3 max-w-2xl text-xl font-semibold text-verdera-800">Totes les voltes surten i arriben al mateix lloc. Mira per on passa la teva!</p>
    <div class="mt-6 flex flex-wrap gap-3">
      ${voltes.map((v, i) => `<a href="#${slug(v.nom)}" class="rounded-full border-2 bg-white px-4 py-2 font-bold text-verdera-900 shadow-sm hover:-translate-y-0.5 ${colors[i % colors.length].split(" ")[1]}">${esc(v.nom)}</a>`).join("\n      ")}
    </div>
  </div>
</section>

<div class="mx-auto mt-12 max-w-5xl space-y-12 px-4">
  ${voltes
    .map(
      (v, i) => `<article id="${slug(v.nom)}" class="scroll-mt-24 overflow-hidden rounded-3xl border-2 lg:grid lg:grid-cols-5 ${colors[i % colors.length]}">
    <div class="p-6 lg:col-span-2">
      <h2 class="font-display text-3xl font-extrabold text-verdera-900">${esc(v.nom)}</h2>
      ${v.categories ? `<p class="mt-1 text-lg font-semibold text-gerd-600">${esc(v.categories)}</p>` : ""}
      ${v.text ? `<p class="mt-3 text-lg text-verdera-800">${esc(v.text)}</p>` : ""}
      <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
        <div class="rounded-2xl bg-white/80 p-2"><dt class="text-xs font-bold uppercase text-verdera-600">📏 Distància</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${esc(km(v.metres))}</dd></div>
        <div class="rounded-2xl bg-white/80 p-2"><dt class="text-xs font-bold uppercase text-verdera-600">⛰️ Puja</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${esc(v.pujada)} m</dd></div>
        <div class="rounded-2xl bg-white/80 p-2"><dt class="text-xs font-bold uppercase text-verdera-600">🔝 Altura màx.</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${Math.round(v.max)} m</dd></div>
      </dl>
      <div class="mt-5 rounded-2xl bg-white/80 p-3">
        <p class="mb-1 text-sm font-bold text-verdera-700">Perfil</p>
        ${perfilSvg(v, altMin, altMax)}
      </div>
      <div class="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-bold text-mar-700">
        <a href="${esc(v.gpx)}" download class="hover:underline">⬇️ Baixa el GPX</a>
        ${v.ruta ? `<a href="${esc(v.ruta)}" class="hover:underline">Veure-la a Wikiloc →</a>` : ""}
      </div>
    </div>
    <div class="mapa h-96 border-t-2 border-inherit bg-white lg:col-span-3 lg:h-auto lg:min-h-[30rem] lg:border-l-2 lg:border-t-0" data-tracat='${JSON.stringify(v.traçat)}' role="img" aria-label="Mapa de la ${esc(v.nom.toLowerCase())}"></div>
  </article>`
    )
    .join("\n  ")}
</div>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
// Un mapa d'OpenStreetMap per volta, enquadrat al recorregut
document.querySelectorAll(".mapa").forEach((el) => {
  const tracat = JSON.parse(el.dataset.tracat);
  const mapa = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(mapa);
  const linia = L.polyline(tracat, { color: "#e11d74", weight: 5, opacity: 0.9 }).addTo(mapa);
  L.circleMarker(tracat[0], { radius: 9, color: "#fff", weight: 3, fillColor: "#0f766e", fillOpacity: 1 }).addTo(mapa).bindTooltip("Sortida i arribada");
  mapa.fitBounds(linia.getBounds(), { padding: [30, 30], maxZoom: 18 });
});
</script>`;

  const leaflet = `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">\n`;
  return pagina(k, { titol, descripcio, cos, capInicial: leaflet, ambFeec, actual: "recorreguts" });
}

// Color del dorsal de cada categoria, segons el reglament de la FEEC (el Sub-16 no en té: lila)
const colorDorsal = (categoria) => ({ "Sub-6": "#eab308", "Sub-8": "#f97316", "Sub-10": "#16a34a", "Sub-12": "#2563eb", "Sub-14": "#dc2626" })[categoria] ?? "#7c3aed";

// Com queda una xifra respecte a l'objectiu de la FEEC: dins del marge o quant se'n passa
function comparar(valor, objectiu, marge, unitat) {
  const min = objectiu * (1 - marge / 100), max = objectiu * (1 + marge / 100);
  // Les diferències petites, en metres (millor «30 m» que «0,03 km»)
  const xifra = (x) => (unitat === "km" && x >= 1000 ? km(x) : `${Math.round(x / (unitat === "km" ? 10 : 1)) * (unitat === "km" ? 10 : 1)} m`);
  if (valor < min) return { ok: false, text: `${xifra(min - valor)} per sota del mínim` };
  if (valor > max) return { ok: false, text: `${xifra(valor - max)} per sobre del màxim` };
  return { ok: true, text: "dins del marge" };
}

// El cos de les dues pàgines de la FEEC. Amb «sola», el de proposta-feec.html: sense cap enllaç (ni a l'inici, ni als GPX,
// ni a OpenStreetMap), amb el text de la proposta i els logos dels organitzadors a dalt.
function cosFeec(k, f, rutes, sola = false) {

  const targeta = (r) => {
    const color = colorDorsal(r.categoria);
    const o = r.objectiu;
    const dist = o && comparar(r.metres, o.metres, o.marge, "km");
    const puja = o && comparar(r.pujada, o.pujada, o.marge, "m");
    const marca = (c) => (c.ok ? "✅" : "⚠️");
    // Escala del perfil per a cada ruta, amb un mínim de 50 m perquè les planeres no semblin muntanyes
    const altMin = Math.floor((r.min - 5) / 25) * 25, altMax = Math.max(altMin + 50, Math.ceil((r.max + 5) / 25) * 25);
    return `<article id="${slug(r.categoria)}" class="scroll-mt-24 rounded-3xl border-2 border-verdera-100 bg-white p-6 shadow-sm" style="border-top: 8px solid ${color}">
    <h2 class="flex items-center gap-3 font-display text-3xl font-extrabold text-verdera-900"><span class="inline-block size-5 rounded-full" style="background:${color}" aria-hidden="true"></span>${esc(r.categoria)}${r.nom ? ` <span class="text-xl font-bold text-verdera-600">${esc(r.nom)}</span>` : ""}</h2>
    ${r.text ? `<p class="mt-3 text-lg text-verdera-800">${esc(r.text)}</p>` : ""}
    <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
      <div class="rounded-2xl bg-crema p-2"><dt class="text-xs font-bold uppercase text-verdera-600">📏 Distància</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${esc(km(r.metres))}</dd></div>
      <div class="rounded-2xl bg-crema p-2"><dt class="text-xs font-bold uppercase text-verdera-600">⛰️ Puja</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${esc(r.pujada)} m</dd></div>
      <div class="rounded-2xl bg-crema p-2"><dt class="text-xs font-bold uppercase text-verdera-600">🔝 Altura màx.</dt><dd class="font-display text-lg font-extrabold text-verdera-900">${Math.round(r.max)} m</dd></div>
    </dl>
    ${
      o
        ? `<div class="mt-4 rounded-2xl border-2 border-dashed border-verdera-100 p-3 text-verdera-800">
      <p class="font-bold">Què demana la FEEC: ${esc(km(o.metres))} i +${esc(o.pujada)} m (±${esc(o.marge)} %)</p>
      <p class="mt-1">${marca(dist)} Distància: ${esc(dist.text)}</p>
      <p>${marca(puja)} Pujada: ${esc(puja.text)}</p>
    </div>`
        : `<p class="mt-4 rounded-2xl border-2 border-dashed border-verdera-100 p-3 text-verdera-800">El reglament de les escoles de curses de la FEEC no inclou aquesta categoria.</p>`
    }
    <div class="mt-4 rounded-2xl bg-crema p-3">
      <p class="mb-1 text-sm font-bold text-verdera-700">Perfil</p>
      ${perfilSvg(r, altMin, altMax, color, color)}
    </div>
    <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold text-mar-700">
      <button type="button" data-veure="${esc(r.categoria)}" class="hover:underline">🗺️ Veure-la al mapa</button>
      ${sola ? "" : `<a href="${esc(r.gpx)}" download class="hover:underline">⬇️ Baixa el GPX</a>`}
    </div>
  </article>`;
  };

  const p = f.proposta;
  const cap = sola
    ? `<section class="bg-sol-300 pb-10 pt-8">
  <div class="mx-auto max-w-5xl px-4">
    <div class="grid gap-4 sm:grid-cols-3">
      ${p.organitzadors.map((o) => `<div class="flex items-center gap-3"><img src="${esc(o.logo)}" alt="Logo: ${esc(o.nom)}" class="size-20 shrink-0 rounded-full bg-white object-contain p-1 shadow-sm"><span class="font-display text-lg font-bold leading-tight text-verdera-900">${esc(o.nom)}</span></div>`).join("\n      ")}
    </div>
    <h1 class="mt-8 font-display text-4xl font-extrabold text-verdera-900 sm:text-5xl">🏔️ ${esc(p.titol)}</h1>
    <div class="mt-4 max-w-3xl space-y-3 text-xl font-semibold text-verdera-800">
      ${(p.text ?? []).map((x) => `<p>${esc(x)}</p>`).join("\n      ")}
    </div>
  </div>
</section>`
    : `<section class="bg-sol-300 pb-10 pt-10">
  <div class="mx-auto max-w-5xl px-4">
    <a href="index.html" class="font-bold text-verdera-800 hover:underline">← Tornar a l'inici</a>
    <h1 class="mt-3 font-display text-5xl font-extrabold text-verdera-900 sm:text-6xl">🏔️ ${esc(f.titol)}</h1>
    <div class="mt-3 max-w-3xl space-y-3 text-xl font-semibold text-verdera-800">
      ${(f.text ?? []).map((x) => `<p>${esc(x)}</p>`).join("\n      ")}
    </div>
  </div>
</section>`;

  return `${cap}

<div class="mx-auto mt-10 max-w-5xl space-y-10 px-4">
  <section aria-label="Mapa de totes les rutes">
    <div class="flex flex-wrap gap-2" role="group" aria-label="Quina ruta es veu al mapa">
      <button type="button" data-veure="totes" aria-pressed="true" class="rounded-full border-2 border-verdera-900 bg-white px-4 py-2 font-bold text-verdera-900 shadow-sm aria-pressed:bg-verdera-900 aria-pressed:text-white">Totes</button>
      ${rutes.map((r) => `<button type="button" data-veure="${esc(r.categoria)}" aria-pressed="false" class="flex items-center gap-2 rounded-full border-2 border-verdera-100 bg-white px-4 py-2 font-bold text-verdera-900 shadow-sm aria-pressed:border-verdera-900 aria-pressed:bg-verdera-900 aria-pressed:text-white"><span class="inline-block size-3 rounded-full" style="background:${colorDorsal(r.categoria)}" aria-hidden="true"></span>${esc(r.categoria)}</button>`).join("\n      ")}
    </div>
    <div id="mapa-feec" class="mt-4 h-[30rem] overflow-hidden rounded-3xl border-4 border-mar-200 bg-white shadow-md lg:h-[36rem]" role="img" aria-label="Mapa amb les rutes proposades, cadascuna del color del dorsal de la seva categoria"></div>
    <p class="mt-3 text-verdera-700">Cada ruta va del color del dorsal de la seva categoria, amb fletxes que indiquen el sentit de la marxa. El punt verd és la sortida i l'arribada, a ${esc(k.lloc)}. La pujada és aproximada: està calculada amb traces de GPS i pot variar una mica segons l'aparell.</p>
  </section>

  <div class="grid gap-6 lg:grid-cols-2">
    ${rutes.map(targeta).join("\n    ")}
  </div>
</div>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
(() => {
  const rutes = ${JSON.stringify(rutes.map((r) => ({ categoria: r.categoria, color: colorDorsal(r.categoria), tracat: r.traçat })))};
  const mapa = L.map("mapa-feec", { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: ${sola ? "'&copy; OpenStreetMap'" : `'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'`} }).addTo(mapa);
  ${sola ? "mapa.attributionControl.setPrefix(false);" : ""}

  // Fletxes del sentit de la marxa, cada ~250 m (la primera a 100 m de la sortida)
  const metres = (a, b) => { const f1 = a[0] * Math.PI / 180, f2 = b[0] * Math.PI / 180, df = f2 - f1, dl = (b[1] - a[1]) * Math.PI / 180; return 12742000 * Math.asin(Math.sqrt(Math.sin(df / 2) ** 2 + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) ** 2)); };
  const fletxes = (tracat, color) => {
    const res = []; let fins = 100, ac = 0;
    for (let i = 1; i < tracat.length; i++) {
      const a = tracat[i - 1], b = tracat[i], d = metres(a, b);
      while (d > 0 && ac + d >= fins) {
        const t = (fins - ac) / d, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        const rumb = Math.atan2((b[1] - a[1]) * Math.cos(a[0] * Math.PI / 180), b[0] - a[0]) * 180 / Math.PI;
        res.push(L.marker(p, { interactive: false, keyboard: false, icon: L.divIcon({ className: "", iconSize: [18, 18], html: '<div style="font-size:16px;line-height:18px;text-align:center;text-shadow:0 0 2px #fff,0 0 2px #fff,0 0 3px #fff;color:' + color + ';transform:rotate(' + (rumb - 90).toFixed(0) + 'deg)">➤</div>' }) }));
        fins += 250;
      }
      ac += d;
    }
    return res;
  };
  for (const r of rutes) r.capa = L.featureGroup([L.polyline(r.tracat, { color: r.color, weight: 5, opacity: 0.9 }).bindTooltip(r.categoria), ...fletxes(r.tracat, r.color)]);
  L.circleMarker(rutes[0].tracat[0], { radius: 9, color: "#fff", weight: 3, fillColor: "#0f766e", fillOpacity: 1 }).addTo(mapa).bindTooltip("Sortida i arribada");

  const botons = document.querySelectorAll("[role=group] [data-veure]");
  function veure(quina) {
    const visibles = rutes.filter((r) => quina === "totes" || r.categoria === quina);
    for (const r of rutes) visibles.includes(r) ? r.capa.addTo(mapa) : r.capa.remove();
    botons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.veure === quina)));
    mapa.fitBounds(L.featureGroup(visibles.map((r) => r.capa)).getBounds(), { padding: [30, 30] });
  }
  document.querySelectorAll("[data-veure]").forEach((b) => b.addEventListener("click", () => {
    veure(b.dataset.veure);
    if (!b.closest("[role=group]")) document.getElementById("mapa-feec").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
  veure("totes");
})();
</script>`;
}

const leafletCss = `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">\n`;
const descripcioFeec = (rutes) => `Recorreguts proposats per al circuit de curses de muntanya de la FEEC: ${rutes.map((r) => `${r.categoria} (${km(r.metres)})`).join(", ")}.`;

export function feec(k, f, rutes) {
  return pagina(k, { titol: `${f.titol} · ${k.nom}`, descripcio: descripcioFeec(rutes), cos: cosFeec(k, f, rutes), capInicial: leafletCss, ambFeec: f.alMenu === true, actual: "feec" });
}

// proposta-feec.html: per passar-la a mà. No té menú ni peu, no enllaça enlloc i demana als cercadors que no la indexin.
export function propostaFeec(k, f, rutes) {
  const p = f.proposta;
  return `<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(p.titol)}</title>
<meta name="description" content="${esc(descripcioFeec(rutes))}">
<meta name="theme-color" content="#fcdc4d">
<link rel="icon" href="img/logo-cursa.svg" type="image/svg+xml">
${leafletCss}<link rel="stylesheet" href="css/site.css">
</head>
<body class="flex min-h-screen flex-col bg-crema text-verdera-950 antialiased">
<main class="flex-1 pb-16">
${cosFeec(k, f, rutes, true)}
</main>
<footer class="bg-verdera-900 text-verdera-100">
  <div class="mx-auto max-w-5xl px-4 py-6 text-sm">Organitzen: ${esc(p.organitzadors.map((o) => o.nom).join(", ").replace(/, ([^,]*)$/, " i $1"))}</div>
</footer>
</body>
</html>
`;
}

// Pàgina per a les adreces que no existeixen
export function noTrobada(k, voltes = [], ambFeec = false) {
  const cos = `
<section class="relative overflow-hidden bg-sol-300 pb-52 pt-14 text-center sm:pb-72 sm:pt-20">
  <div class="relative mx-auto max-w-2xl px-4">
    <p class="text-7xl" aria-hidden="true">🧭</p>
    <h1 class="mt-4 font-display text-5xl font-extrabold text-verdera-900 sm:text-6xl">Ui, ens hem perdut!</h1>
    <p class="mt-4 text-xl font-semibold text-verdera-800">Aquesta pàgina no existeix. Girem cua i tornem a la sortida?</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <a href="index.html" class="rounded-full bg-gerd-500 px-6 py-3 font-bold text-white hover:bg-gerd-600">Torna a l'inici</a>
      ${voltes.length ? `<a href="recorreguts.html" class="rounded-full bg-white px-6 py-3 font-bold text-verdera-900 hover:bg-white/70">Recorreguts</a>` : ""}
    </div>
  </div>
  ${muntanyes}
</section>`;
  return pagina(k, { titol: `Pàgina no trobada · ${k.nom}`, descripcio: "Aquesta pàgina no existeix.", cos, ambFeec });
}
