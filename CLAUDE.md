# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Jednostránkový statický web obchodu Krásný krámek v Rokycanech. Čisté HTML, CSS a JS bez sestavování, závislostí z npm, linteru a testů. Texty, komentáře, třídy, id i názvy funkcí jsou česky (bez diakritiky v identifikátorech); drž se toho.

## Spuštění a nasazení

```bash
python3 -m http.server   # http://localhost:8000
```

Mapu zkoušej přes HTTP server: na `file://` se živá mapa záměrně nespouští a zůstává její obrázek.

Běží na GitHub Pages z kořene větve `main`: https://sentinel-czech.github.io/krasnykramek/. Vlastní doména `www.krasnykramekrokycany.cz` zatím není nasměrovaná, proto na ni web neodkazuje. Soubory se servírují tak, jak jsou. Cesty k souborům webu piš relativně, aby web fungoval i na `<uzivatel>.github.io/<repo>/`.

## Architektura

- `index.html`: veškerý obsah, metadata a JSON-LD. Logo je v něm jednou jako SVG symboly `#mono` (monogram) a `#napis` (nápis), jinde se vkládá přes `<use>`; `#mono` používá i špendlík vytvářený ve `web.js`. Řádky se symboly jsou velmi dlouhé, při čtení a grepu je ořež.
- `styl.css`: barvy jsou proměnné v `:root`, obsah všech částí drží uprostřed společný okraj `--okraj` (šířka 1240 px, pozadí jde do krajů), základ je mobilní, širší rozvržení přidávají `@media` na konci (760 a 900 px).
- `web.js`: prohlížení fotek v `<dialog>`, střídání citátů z recenzí a mapa. Citáty v `.citaty` jsou doslovné úryvky recenzí z `.vsechny`; při změně drž obojí ve shodě.
- Při každé změně `styl.css` nebo `web.js` zvyš v `index.html` číslo v `?v=`. Pages je nechává 10 minut v mezipaměti a nová stránka se starými styly se rozbije.
- `vendor/`: lokální kopie Leafletu, neupravovat. Písma jsou také lokální; jediná externí data za běhu jsou dlaždice OpenStreetMap.

**Mapa má dvě vrstvy.** `.nahled` (statický `img/mapa.webp` se špendlíkem) je vidět hned. Leaflet se načte, až když se návštěvník k mapě přiblíží, a teprve po načtení první dlaždice dostane `.mapa` třídu `bezi`, která vrstvy prohodí. Bez připojení tak zůstane obrázek. Odkaz `.zdroj` s uvedením OpenStreetMap musí zůstat, vestavěné uvedení zdroje v Leafletu je vypnuté.

**Chybějící fotka je podporovaný stav.** `onerror` u `<img>` odstraní tlačítko a dá `<figure>` třídu `prazdna`, která ukáže logo. Prohlížení prochází jen `.fotky img`, takže odstraněné fotky přeskočí. První `<figure>` je velká.

## Údaje na více místech

- **Adresa webu:** `index.html` (canonical, Open Graph, JSON-LD), `robots.txt`, `sitemap.xml`.
- **Telefon:** `index.html`, 2x v `tel:`, 1x jako text a `telephone` v JSON-LD.
- **E-mail:** `index.html`, JSON-LD a kontakt (`mailto:` i text).
- **Instagram a Facebook:** `index.html`, JSON-LD `sameAs` a kontakt (`.site`); Facebook i pod recenzemi.
- **Titulek a popis:** `index.html`, `<title>`, `description`, Open Graph a JSON-LD `description` (popis obsahuje i otevírací dobu).
- **Otevírací doba:** `index.html`, popis, JSON-LD `openingHoursSpecification` a kontakt (`.hodiny`).
- **Adresa:** `index.html` (metadata, JSON-LD, úvod, kontakt, popisek mapy, patička) a bublina špendlíku ve `web.js`.
- **Souřadnice:** `KRAMEK` ve `web.js`, v `index.html` JSON-LD `geo` a odkaz „Naplánovat cestu“. Při posunu je třeba nový i `img/mapa.webp`, špendlík je v jeho středu.
