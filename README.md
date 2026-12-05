# YUNG & YUNG WONDERS — Oficiální web a portfolio

Statický vícestránkový web prezentující tvorbu producenta a sound engineera **yunga** (Michal Polák) a nezávislého rapového kolektivu **YUNG WONDERS** z Kladna.

---

## Struktura projektu

### HTML stránky
* **`index.html`** — Hlavní portfolio yunga: bio, přehled hudební tvorby, výběr videoklipů (kompletní produkce, režie & kamera), kompletní diskografie (alba, EP a singly se zaměřením na mix, master a produkci), přehled služeb a kontakt.
* **`yw.html`** — Představení kolektivu YUNG WONDERS: historie vzniku, profily členů (Gazz, Daniel Vladimir, Pepa Hromada, yung), fotogalerie a archiv koncertů.
* **`newalbum.html`** — Interaktivní prezentace alba **YW TAPE** se skrytým tracklistem odhalovaným pohybem kurzoru (na mobilních zařízeních přes přepínací tlačítko) a odkazem na streamovací platformy.
* **`odmocnina16.html`** — Vizuální microsite společného hyperpopového projektu **ODMOCNINA16** (yung & Daniel Vladimir) s vestavěnými audio přehrávači pro ukázky skladeb.
* **`upcoming.html`** — Katalog nadcházejících vydání kolektivu (alba, metadata, tracklisty a obaly).

### Styly a skripty
* **`style.css`** — Kompletní stylopis webu rozdělený do logických sekcí (design tokeny, tmavý a světlý režim, navigace, responzivní rozvržení, specifické styly pro jednotlivé podstránky a tiskový styl).
* **`theme.js`** — Inicializace barevného motivu (`dark` / `light`) před vykreslením stránky, ukládání volby do `localStorage` a synchronizace meta tagu `theme-color`.
* **`site.js`** — Interaktivita stránky: animované zavírání navigačního menu, zvýrazňování aktivní sekce při skrolování (`scrollspy`), odhalování tracklistu a 3D náklon obalu alba na stránce `newalbum.html`.

---

## Klíčové vlastnosti

* **Čistý stack bez závislostí:** Postaveno výhradně na sémantickém HTML5, moderním CSS3 a čistém JavaScriptu (Vanilla JS) bez nutnosti sestavovacího procesu (build step).
* **Tmavý a světlý režim:** Automatická detekce systémového nastavení (`prefers-color-scheme`), manuální přepínač v hlavičce a podpora výchozího motivu pro konkrétní podstránky (např. `odmocnina16.html`).
* **Přístupnost a responzivita:** Plná podpora ovládání z klávesnice, ARIA atributy pro interaktivní prvky, podpora `prefers-reduced-motion` a optimalizace pro mobilní zařízení i tisk (`@media print`).

---

## Spuštění a nasazení

Web nevyžaduje žádnou instalaci ani kompilaci.

1. **Lokální spuštění:** Otevřete `index.html` přímo v prohlížeči nebo spusťte libovolný lokální HTTP server (např. `npx serve` nebo rozšíření *Live Server* ve VS Code).
2. **Nasazení na hosting:** Nahrajte všechny HTML, CSS a JS soubory společně se všemi mediálními podklady (`.webp`, `.mp3`) do kořenového adresáře webu (GitHub Pages, Netlify, Vercel nebo klasický webhosting).

---

## Potřebné mediální soubory

Pro správné zobrazení všech prvků je nutné mít v kořenovém adresáři (nebo v odpovídajících cestách) přiloženy následující soubory:

* **Loga a ikony:** `NEW_YW_logo_ALT2.webp`, `yung_trans.webp`, `NOVE_YW_zluta.webp`
* **Portréty a fotky crew:** `yung_small.webp`, `yung.webp`, `gazz.webp`, `dan2.webp`, `pepa.webp`, `ywspol1_small.webp`, `ywspol2_small.webp`, `ywspol3_small.webp`
* **Obaly alb a singlů:** `COVER_YWTAPE.webp`, `wondering_final.webp`, `notmyselfenough_final.webp`, `halfawake.webp`, `MOCNIN4.webp`, `mudhead2.webp`, `CIM_VIC_TIM_MIN.webp`, `nerikejnic1.webp`, `nerikejnic2.webp`, `nerikejnic3.webp`, `odmocnina_alt.webp`, `hromyablesky.webp`
* **Plakáty koncertů:** `koncert24.webp`, `koncert25.webp`, `koncert26.webp`
* **Audio ukázky:** `fleš_demo2.mp3`, `Nezapomen.mp3`

---

© 2026 YUNG WONDERS
