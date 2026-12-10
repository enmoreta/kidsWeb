// L'HTML de la web de les curses infantils: una sola pàgina amb tota la informació.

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

// Muntanyes de colors per a la capçalera (dibuix senzill, sense imatges)
const muntanyes = `<svg class="absolute inset-x-0 bottom-0 h-40 w-full sm:h-56" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 220 L0 140 L180 60 L330 150 L520 30 L720 160 L900 70 L1080 150 L1260 50 L1440 130 L1440 220 Z" fill="#91fee8" />
  <path d="M0 220 L0 170 L240 100 L420 180 L640 90 L860 190 L1060 110 L1280 180 L1440 120 L1440 220 Z" fill="#0fb8a6" />
  <path d="M0 220 L0 200 C 240 160, 480 230, 720 190 S 1200 160, 1440 200 L1440 220 Z" fill="#fffbf0" />
</svg>`;

export function inici(k) {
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
        ${c.ruta ? `<a href="${esc(c.ruta)}" class="mt-3 inline-block font-bold text-mar-700 hover:underline">🗺️ Veure la ruta →</a>` : ""}
      </div>`
        )
        .join("\n      ")}
    </div>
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
    k.historia?.length
      ? `<section>
    ${titolSeccio("historia", "🏅", "Edicions anteriors")}
    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      ${[...k.historia]
        .sort((a, b) => b.any - a.any)
        .map(
          (h, i) => `<div class="flex gap-4 rounded-3xl border-2 p-5 ${colors[i % colors.length]}">
        <span class="font-display text-3xl font-extrabold text-gerd-500">${esc(h.any)}</span>
        <p class="text-lg text-verdera-800">${esc(h.text)}</p>
      </div>`
        )
        .join("\n      ")}
    </div>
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
<meta property="og:image" content="img/logo-cursa.svg">
<meta name="theme-color" content="#fcdc4d">
<link rel="icon" href="img/logo-cursa.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/site.css">
</head>
<body class="flex min-h-screen flex-col bg-crema text-verdera-950 antialiased">
<a href="#contingut" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">Salta al contingut</a>

<header class="sticky top-0 z-40 bg-sol-300/95 backdrop-blur">
  <div class="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2">
    <a href="index.html" class="flex items-center gap-2">
      <img src="img/logo-cursa.svg" alt="" class="size-10">
      <span class="font-display text-lg font-extrabold text-verdera-900">Balcó Kids</span>
    </a>
    <nav class="ml-auto flex items-center gap-1 text-sm font-bold" aria-label="Principal">
      ${k.horari?.length ? `<a href="#horari" class="hidden rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60 sm:block">Horari</a>` : ""}
      ${k.categories?.length ? `<a href="#categories" class="hidden rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60 sm:block">Categories</a>` : ""}
      ${mapaIncrustat ? `<a href="#on-es" class="hidden rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60 sm:block">On és</a>` : ""}
      ${k.historia?.length ? `<a href="#historia" class="hidden rounded-full px-3 py-2 text-verdera-800 hover:bg-white/60 md:block">Edicions</a>` : ""}
      ${k.inscripcions ? `<a href="${esc(k.inscripcions)}" class="rounded-full bg-gerd-500 px-4 py-2 text-white hover:bg-gerd-600">Inscripcions</a>` : ""}
    </nav>
  </div>
</header>

<main id="contingut" class="flex-1">
${cos}
</main>

<footer class="mt-24 bg-verdera-900 text-verdera-100">
  <div class="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center">
    <a href="https://enmoreta.github.io/assWeb/" class="flex items-center gap-4 hover:text-white">
      <img src="img/logo-aebe.png" alt="" class="size-14 shrink-0">
      <span class="text-sm">Organitza<span class="block font-display text-lg font-bold text-white">Associació Excursionista Balcó de l'Empordà</span></span>
    </a>
    <div class="flex flex-col gap-1 text-sm sm:ml-auto sm:text-right">
      <a href="https://enmoreta.github.io/raceWeb/" class="font-semibold text-sol-300 hover:text-white">Web de la cursa →</a>
      <span class="text-verdera-300">© ${new Date().getFullYear()}</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}
