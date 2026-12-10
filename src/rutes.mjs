// Llegeix els GPX de data/rutes/ i en treu el que surt a la pàgina de recorreguts:
// els punts del mapa, la distància, el desnivell i el perfil.

export function llegirGpx(text) {
  const punts = [];
  for (const m of text.matchAll(/<trkpt\b([^>]*?)\/?>(?:([\s\S]*?)<\/trkpt>)?/g)) {
    const lat = Number(m[1].match(/lat="([^"]+)"/)?.[1]);
    const lon = Number(m[1].match(/lon="([^"]+)"/)?.[1]);
    const ele = m[2]?.match(/<ele>([^<]+)<\/ele>/);
    if (Number.isFinite(lat) && Number.isFinite(lon)) punts.push({ lat, lon, ele: ele ? Number(ele[1]) : null });
  }
  return punts;
}

// Distància entre dos punts en metres (fórmula de l'haversinus)
function metres(a, b) {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function analitzar(punts) {
  let total = 0;
  const perfil = [];
  punts.forEach((p, i) => {
    if (i) total += metres(punts[i - 1], p);
    if (p.ele != null) perfil.push([total, p.ele]);
  });
  // Desnivell positiu: només compta les pujades de més de 5 m, perquè el soroll del GPS no l'infli
  let pujada = 0, referencia = perfil[0]?.[1];
  for (const [, e] of perfil) {
    if (e - referencia >= 5) { pujada += e - referencia; referencia = e; }
    else if (referencia - e >= 5) referencia = e;
  }
  const alts = perfil.map((p) => p[1]);
  return {
    metres: total,
    pujada: Math.round(pujada),
    min: alts.length ? Math.min(...alts) : null,
    max: alts.length ? Math.max(...alts) : null,
    perfil,
    traçat: punts.map((p) => [+p.lat.toFixed(5), +p.lon.toFixed(5)]),
  };
}
