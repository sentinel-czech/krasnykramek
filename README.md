# Krásný krámek Rokycany

Statický web bez databáze a bez sestavování. Stačí nahrát na GitHub Pages.

## Nasazení

1. Nahrajte obsah této složky do kořene repozitáře (větev `main`).
2. Settings > Pages > Deploy from a branch > `main` / `(root)`.
3. Vlastní doména (zatím nenastavená): Settings > Pages > Custom domain, `www.krasnykramekrokycany.cz`, a u správce domény CNAME záznam `www` na `sentinel-czech.github.io`. Pak změňte adresu webu podle bodu níže.

## Co doplnit

- **Větší fotky:** ve složce `fotky` jsou `interier-1.jpg` až `interier-5.jpg`, ale jen do 680 px na šířku. Pokud máte originály, nahrajte je pod stejnými názvy, ideálně šířka 1600 px a do 300 kB. Velká je `interier-4.jpg` (vchod). Když fotka chybí, je na jejím místě logo.
- **Recenze:** pod fotkami je opsaný stav z Facebooku (100 %, 7 recenzí, prosinec 2026), občas ho aktualizujte. Recenze z Googlu (všech 29 s textem, prosinec 2026) jsou opsané v `index.html`, tři tečky na konci značí text zkrácený už v podkladu. V úzkém pruhu pod fotkami se střídají krátké úryvky, zbytek se rozbalí tlačítkem.
- **Adresa webu:** v `index.html`, `robots.txt` a `sitemap.xml` je zatím `https://sentinel-czech.github.io/krasnykramek/`. Až poběží vlastní doména, nahraďte ji všude za `https://www.krasnykramekrokycany.cz/`.

## Vyzkoušení na počítači

`python3 -m http.server` a otevřít http://localhost:8000. Při otevření souboru dvojklikem se místo živé mapy ukáže její obrázek.

Mapa: Leaflet (licence v `vendor/LICENSE`), data © přispěvatelé OpenStreetMap.

Dřevo na pozadí: Poly Haven, textura `weathered_brown_planks` (CC0), https://polyhaven.com/a/weathered_brown_planks
