# YUNG & YUNG WONDERS — Oficiální web a portfolio

**Aktuální verze: v2.1**

Statický vícestránkový web prezentující tvorbu producenta a sound engineera **yunga** (Michal Polák) a nezávislého rapového kolektivu **YUNG WONDERS** z Kladna.

---

## Struktura projektu

```text
.
├── res/                # Všechna lokální média (obrázky .webp a audio .mp3)
├── index.html          # Hlavní portfolio yunga
├── yw.html             # Představení kolektivu YUNG WONDERS
├── newalbum.html       # Interaktivní prezentace alba YW TAPE
├── odmocnina16.html    # Vizuální microsite projektu ODMOCNINA16
├── upcoming.html       # Katalog nadcházejících vydání
├── style.css           # Kompletní stylopis webu
├── theme.js            # Inicializace a přepínání barevného motivu
└── site.js             # Interaktivní prvky a navigace
```

### HTML stránky

* **`index.html`** — Hlavní portfolio yunga: bio, přehled hudební tvorby, výběr videoklipů (kompletní produkce, režie & kamera), kompletní diskografie (alba, EP a singly se zaměřením na mix, master a produkci), přehled služeb a kontakt. Obsahuje inline SVG sprite s ikonami rolí (`viewBox="0 0 24 24"`).
* **`yw.html`** — Představení kolektivu YUNG WONDERS: historie vzniku, profily členů (Gazz, Daniel Vladimir, Pepa Hromada, yung), fotogalerie a archiv koncertů.
* **`newalbum.html`** — Interaktivní prezentace alba **YW TAPE** se skrytým tracklistem odhalovaným pohybem kurzoru (na mobilních zařízeních přes přepínací tlačítko) a odkazem na streamovací platformy.
* **`odmocnina16.html`** — Vizuální microsite společného hyperpopového projektu **ODMOCNINA16** (yung & Daniel Vladimir) s vestavěnými audio přehrávači pro ukázky skladeb.
* **`upcoming.html`** — Katalog nadcházejících vydání kolektivu (alba, metadata, tracklisty a obaly).

### Styly a skripty

* **`style.css`** — Kompletní stylopis webu rozdělený do logických sekcí (design tokeny, tmavý a světlý režim, navigace, responzivní rozvržení, specifické styly pro jednotlivé podstránky a tiskový styl).
* **`theme.js`** — Inicializace barevného motivu (`dark` / `light`) před vykreslením stránky, ukládání volby do `localStorage` a synchronizace meta tagu `theme-color`.
* **`site.js`** — Interaktivita stránky: animované zavírání navigačního menu, zvýrazňování aktivní sekce při skrolování (`scrollspy`), odhalování tracklistu a 3D náklon obalu alba na stránce `newalbum.html`.

---

## Novinky ve verzi v2.1

* **Jednotná složka pro média (`res/`):** Všechny relativní cesty k lokálním obrázkům (`.webp`), faviconě i audio ukázkám (`.mp3`) byly sjednoceny do složky `res/` (celkem 28 unikátních souborů). Externí odkazy (Spotify, YouTube) zůstaly nedotčené.
* **Oprava vykreslování SVG spritu:** V `index.html` byl skrytému SVG spritu nastaven `width="0" height="0" style="display: none;"` a do `style.css` přidáno pojistné pravidlo `svg[hidden] { display: none; }`, které brání vzniku prázdného odsazení nad horní navigací. Doplněn také `viewBox="0 0 24 24"` pro správné škálování `<use>` ikon.
* **Pročištění kódu a optimalizace fontů:**
  * Z HTML šablon odstraněny nepoužívané třídy (`crew-section`, `concert-section`, `poster-page`, `track-bez-hacku`).
  * Ze `style.css` odstraněna mrtvá proměnná `--font-tape` a pravidlo `.track-bez-hacku`; selektory `.track-blantickova` a `.track-traptastic` byly sloučeny.
  * Optimalizováno načítání Google Fonts — z `newalbum.html` vyřazeny nepoužívané fonty `Bowlby One SC` a `Bungee Shade`, z `odmocnina16.html` odebrán `Oswald`, z `upcoming.html` odebrán `Noto Sans` a u `Oswald` zúžena váha na řez `700`.
* **Zjednodušení atributů a markupu:** Sjednoceny odkazy (`rel="noreferrer"`), zkrácen zápis inline `<svg>` ikon v přepínači motivu a v `odmocnina16.html` byl `<script src="site.js">` přesunut za patičku.

---

## Klíčové vlastnosti

* **Čistý stack bez závislostí:** Postaveno výhradně na sémantickém HTML5, moderním CSS3 a čistém JavaScriptu (Vanilla JS) bez nutnosti sestavovacího procesu (build step).
* **Tmavý a světlý režim:** Automatická detekce systémového nastavení (`prefers-color-scheme`), manuální přepínač v hlavičce a podpora výchozího motivu pro konkrétní podstránky (např. `odmocnina16.html`).
* **Přístupnost a responzivita:** Plná podpora ovládání z klávesnice, ARIA atributy pro interaktivní prvky, podpora `prefers-reduced-motion` a optimalizace pro mobilní zařízení i tisk (`@media print`).

---

## Spuštění a nasazení

Web nevyžaduje žádnou instalaci ani kompilaci.

1. **Lokální spuštění:** Otevřete `index.html` přímo v prohlížeči nebo spusťte libovolný lokální HTTP server (např. `npx serve` nebo rozšíření *Live Server* ve VS Code).
2. **Nasazení na hosting:** Nahrajte všechny HTML, CSS a JS soubory do kořenového adresáře webu a veškeré mediální podklady (`.webp`, `.mp3`) do podsložky **`res/`** (GitHub Pages, Netlify, Vercel nebo klasický webhosting).

---

## Potřebné mediální soubory (`res/`)

Pro správné zobrazení všech prvků musí být ve složce **`res/`** uloženy následující soubory:

* **Loga a ikony:** `res/NEW_YW_logo_ALT2.webp`, `res/yung_trans.webp`, `res/NOVE_YW_zluta.webp`
* **Portréty a fotky crew:** `res/yung_small.webp`, `res/yung.webp`, `res/gazz.webp`, `res/dan2.webp`, `res/pepa.webp`, `res/ywspol1_small.webp`, `res/ywspol2_small.webp`, `res/ywspol3_small.webp`
* **Obaly alb a singlů:** `res/COVER_YWTAPE.webp`, `res/wondering_final.webp`, `res/notmyselfenough_final.webp`, `res/halfawake.webp`, `res/MOCNIN4.webp`, `res/mudhead2.webp`, `res/CIM_VIC_TIM_MIN.webp`, `res/nerikejnic1.webp`, `res/nerikejnic2.webp`, `res/nerikejnic3.webp`, `res/odmocnina_alt.webp`, `res/hromyablesky.webp`
* **Plakáty koncertů:** `res/koncert24.webp`, `res/koncert25.webp`, `res/koncert26.webp`
* **Audio ukázky:** `res/fleš_demo2.mp3`, `res/Nezapomen.mp3`

---

© 2026 YUNG WONDERS
