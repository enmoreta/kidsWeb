# Balcó de l'Empordà Kids — web de les curses infantils

Web d'una sola pàgina amb tota la informació de les curses infantils, amb colors més alegres que la de la cursa. Es publica des del repositori `enmoreta/kidsWeb` i és a https://kids.balcoemporda.cat/.

Mateixes eines que les altres dues webs: un petit generador en Node, Tailwind 4 i GitHub Pages.

| Fitxer | Contingut |
| --- | --- |
| `data/kids.json` | Tota la informació: data, hora, lloc, enllaços, horari, categories, consells i enllaços a les curses dels grans |
| `esquemes/kids.schema.json` | Esquema de `kids.json`: l'editor suggereix els camps i marca els errors |
| `data/rutes/` | Els GPX de les voltes, tal com es baixen de Wikiloc. També es publiquen, perquè es puguin baixar |
| `data/feec.json`, `data/feec/` | Les propostes de recorregut per al circuit de la FEEC (pàgina `feec.html`) i els seus GPX, amb altituds |
| `esquemes/feec.schema.json` | Esquema de `feec.json` |
| `src/plantilles.mjs` | L'HTML de les pàgines: l'inici, la dels recorreguts i la de les propostes FEEC |
| `src/rutes.mjs` | Llegeix els GPX: distància, desnivell i perfil |
| `src/build.mjs` | Comprova les dades i genera `dist/index.html`, `dist/recorreguts.html` i, si hi ha `data/feec.json`, `dist/feec.html` |
| `src/input.css` | Tailwind amb els colors `sol` (groc), `mar` (turquesa), `gerd` (corall) i el verd `verdera` de la cursa |
| `public/img/` | Logo de la cursa i de l'associació |

## Editar-la

El més fàcil és amb l'editor local (`C:\Codi\EditorExcursions`), botó **Kids**. Desa, prem **Comprovar la web** i publica-ho amb **Publicar**.

- `recorreguts` són les voltes de la pàgina «Recorreguts»: mapa (OpenStreetMap, enquadrat a la volta), perfil i botó per baixar el GPX. Per canviar o afegir una volta, baixa el GPX de Wikiloc, desa'l a `data/rutes/` i posa'n el nom a `gpx` (per exemple `rutes/volta-llarga.gpx`). La distància i el perfil surten del GPX. El desnivell posa-l'hi a mà (`desnivell`, el que diu Wikiloc): calculat del GPX surt més alt.
- `data/feec.json` fa la pàgina «Propostes per a la FEEC»: un mapa amb totes les rutes (cada una del color del dorsal de la FEEC, amb fletxes del sentit) i una fitxa per categoria amb les xifres, el perfil, el GPX i com queda respecte al que demana el reglament (`objectiu`: metres, pujada i marge en %). La distància, la pujada i el perfil surten del GPX, que ha de tenir altituds. Els GPX es preparen a `C:\Codi\feecKids` (carpeta `def\`). L'enllaç del menú i la targeta de l'inici només hi són si `feec.json` té `"alMenu": true`; si no (ara), la pàgina es fa igualment i només s'hi arriba amb l'adreça. Si s'esborra `feec.json`, la pàgina desapareix.
- Amb l'apartat `proposta` de `feec.json` també es fa `proposta-feec.html`: la mateixa informació amb el text de la proposta de col·laboració i els logos dels organitzadors (`public/img/`), per passar-la a qui calgui. No té menú, peu ni cap enllaç, cap pàgina de la web hi enllaça i demana als cercadors que no la indexin. Qui tingui l'adreça la pot obrir.
- Les llistes buides (`categories`, `recorreguts`, `consells`) no surten a la web. Quan les ompliu, apareixen soles, i també al menú.
- Si `inscripcions` és `null`, surt «Inscripcions aviat». Si `mapa` és `null`, no surt «Com arribar-hi».
- El compte enrere («Falten N dies!») el calcula el navegador. Quan passa el dia, diu que aviat s'anunciarà la propera edició.

## Treballar-hi

```powershell
cd C:\Codi\KidsBalcoEmporda; npm install
```

```powershell
cd C:\Codi\KidsBalcoEmporda; npm run dev
```

La pàgina es pot provar a http://localhost:5182 (la cursa fa servir el 5180 i l'associació el 5181).

## Imatge per compartir

La imatge que surt en compartir la web (WhatsApp, Facebook…) és `public/img/compartir.png` (1200×630). No porta cap data, perquè serveixi per a totes les edicions. Per canviar-la, edita `eines/compartir.html` i torna-la a generar:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --hide-scrollbars --user-data-dir="$env:TEMP\edge-og" --window-size=1200,630 --force-device-scale-factor=1 --screenshot="C:\Codi\KidsBalcoEmporda\public\img\compartir.png" "file:///C:/Codi/KidsBalcoEmporda/eines/compartir.html"
```

## Cercadors

En generar la web també es fan `sitemap.xml`, amb les pàgines públiques, i `robots.txt`, que diu als cercadors on és. Les propostes per a la FEEC no hi surten mentre `alMenu` sigui `false`, i `proposta-feec.html` no hi surt mai. Les pàgines noves s'hi afegeixen soles.

## Estadístiques de visites

Les tres webs (associació, Trail i Kids) envien les visites al mateix compte de GoatCounter: https://balcoemporda.goatcounter.com. Cada pàgina hi surt amb el seu domini al davant (per exemple `trail.balcoemporda.cat/mini.html`), i es pot filtrar per domini. El codi és a la constant `comptador` de `src/plantilles.mjs`.

No fa servir galetes, i les visites a `localhost` no es compten. Perquè un navegador no compti (el de qui fa la web, per exemple), s'hi ha d'obrir un cop cada web amb `#toggle-goatcounter` al final de l'adreça.

La pàgina `proposta-feec.html` no porta comptador.

## Domini

Aquesta web és a `kids.balcoemporda.cat`, un subdomini del domini de l'associació. Els registres DNS i la configuració de les tres webs són al README de la pàgina de l'associació (`C:\Codi\BalcoEmporda`). L'adreça antiga (`enmoreta.github.io/kidsWeb/`) es redirigeix sola al domini.

## Pendent de revisar amb la junta

- **Web del Consell** (`webConsell`): no l'he trobada. Quan hi sigui, surt una targeta «Categories, recorreguts i inscripcions».
- **Categories**: ja hi són les cinc (Sub-14 a Sub-6), amb el recorregut i la ruta de Wikiloc. Falten les edats o anys de naixement (`edats`) i l'hora de sortida de cada categoria (`hora`).
- **Consells per a les famílies**: no n'hi ha dades. No s'ha inventat res.
- **Lloc**: les dades de la cursa diuen «Mas Cusí» i el resum d'activitats, «Can Cusí». Cal triar-ne un.
- **Mapa**: les `coordenades` (42.309269, 3.153048) són el punt de sortida de les rutes de Wikiloc, a Bellavista (Camí de Can Muní). Cal confirmar que és el lloc de trobada. Si no ho és, copia les bones de Google Maps (botó dret sobre el lloc).
- **Noms**: a la web de la cursa, «Mini» és la cursa de 12 a 17 anys, però del 2023 al 2025 «Mini Balcó» era la cursa infantil.
- **Menors**: res de classificacions amb noms. Les fotos, només amb consentiment i millor de grup o d'esquena.
