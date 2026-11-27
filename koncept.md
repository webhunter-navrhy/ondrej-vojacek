# Koncept – ondrejvojacek.cz (doc. Ing. Ondřej Vojáček, Ph.D.)

Osobní značka profesionálního vyjednavače. Druhý web klienta (umenidohody.cz, veřejný trénink) staví jiný fork –
jeho koncept zatím v `_spolecne/vojacek-koncepty.txt` nebyl, svůj jsem zapsal první a vyhnul se tréninkovým
motivům (kotvení/ZOPA jako hlavní nápad, třída, simulace), které se tam nabízejí.

## Tři koncepty

**A · „Kdo sedí u stolu“ (VYBRÁNO)** – jednací stůl shora. Jádro jeho nabídky je otázka, *kdo za stolem sedí*:
on místo vás, vy s ním, vy sami s jeho přípravou, nebo celý tým na tréninku. Plánek stolu je hratelný: přepínáním
forem spolupráce se figury (Vy · Vojáček · protistrana) přesadí a vedle se ukáže, co ta forma znamená, kdy dává
smysl a kam pokračovat. Tentýž plánek se vrací jako malá značka v úvodu podstránek a v patičce (rozcestník).

**B · „Kotva“** – první nabídka jako kotva, každý výsledek jako vzdálenost od ní; celý web jako stupnice
ZOPA. Silné pro reference, ale kotvení je tréninkové téma (hrozí podobnost s umenidohody.cz) a jako jediný
nápad je to „dashboard čísel“. → beru jen jako doplněk: pruh „první nabídka → dohoda“ u výsledků.

**C · „Balkón“** – jeho technika „odchodu na balkón“ (nadhled): web jako pohled shora/zvenku na jednání, fotky
za sklem. Krásné, ale abstraktní; nemá funkci, která by návštěvníkovi pomohla vybrat. Zamítnuto.

## Výběr a proč
A dělá práci: návštěvník neví, jestli chce zastoupení, přípravu, nebo trénink – plánek mu to vysvětlí za
3 kliky a pošle ho na správnou stránku (to samé, co Vojáček píše v CTA: „Navrhnu, zda je vhodnější zastoupení,
příprava, nebo trénink“). Nic byrokratického (žádný spis/dokument), je to obraz z jeho praxe.

## Skladba
- **Úvod (/)**: hero = jeho portrét přes celou šířku v navy duotónu, obří titulek „Vyjednávání, ve kterém jde
  o výsledek, nenechávejte náhodě.“ → **Kdo sedí u stolu** (signature) → **Výsledky** velkými čísly s pruhem
  první nabídka → dohoda → **Průběh** 4 kroky podél hrany stolu → **citát + portrét** → **V médiích** (3) →
  **Reference** (3 citace + loga firem staticky) → **navy CTA blok**.
- **Vyjednávání**: hero foto, 3 formy (s malým plánkem), 3 oblasti (případy + pro koho), co přináší, CTA.
- **Tréninky**: hero foto, 70 % / 100 % / 15+ let, formy, veřejný trénink (termíny 2027, 44 000 Kč, moduly,
  odkaz na umenidohody.cz), firemní programy s cenami, individuální, co se naučíte, FAQ, CTA.
- **Reference**: výsledky, 12 vyjednaných případů, pro koho, 10 referencí, firmy a instituce.
- **O mně**: foto, bio, čím je jiný, kde působil, publikace, média, CTA.
- **Kontakt**: formulář (demo), telefon, e-mail, adresa, IČ, „ozvu se do 24 hodin“.

## Signature moment
Plánek stolu (SVG + CSS přechody figur, přepínač je skutečný tablist s klávesnicí). 4 stavy:
Za vás (Vojáček u stolu, vy na lince mimo místnost) · Po boku (vy + on) · Připravím (vy u stolu, on v pozadí,
tečkovaná linka „tichá podpora“) · Trénink (dvojice v simulaci, on v čele stolu). Bez JS: 4 statické plánky pod sebou.

## Písmo (test háčků: _tmp/ + scratchpad ft/t.png, OK)
- Display: **Hedvig Letters Serif 400** – pevný, střízlivý serif s kratšími serify, sebevědomý bez luxusu.
  Ř Ů Ď Ť ň ť ď sedí správně. Zapsáno do `_spolecne/fonty-2026-11-27.txt`.
- Text: **Schibsted Grotesk** 400/500/600 – novinový grotesk, dobře čitelný, česky OK.

## Paleta (z loga)
- papír #F4EFE6 (teplý), papír-2 #EAE2D3, inkoust #14244A, navy #1D3771 (logo), modrá #025CA8 (logo),
  linka rgba(29,55,113,.16). Sytý navy jen ve 2 blocích: hero duotón a závěrečné CTA. Žádná tma+zlatá.

## Zakázané vzory
Nepoužito nic ze seznamu: žádný marquee (loga staticky v mřížce), žádné zrno, žádný tmavý pás statistik
(výsledky na papíře), žádné „01 / ——“ overliny, kurzíva v nadpisech, polaroidy, pilulka, karty ikon po 4,
GSAP/Lenis/pinning/intro. Čísla kroků průběhu jen malá v textovém písmu (výjimka: jsou to kroky procesu).

## Srovnání s referencemi
- schvalene.md: jako Náborový web SK (nástroj jako hlavní obsah, duotón, obří písmo, paleta z loga) a Kling
  (duotón brandu) – ale vlastní nápad z vyjednávání.
- odmitnute.md: ne Zábranský v1 (tma+zlatá), ne Metelka (béž bez obrazu – tady fotka přes celou šířku hned),
  ne Engadin (4 stejné karty, pás statistik), ne Bite Marks v3 (tenké písmo, prázdné modré boxy).
- posledních 5 v registru: maimon (navy+oranž, pill), gryfix 2/3 (tyrkys, erb, figurky), bitemarks, vrana –
  žádný stůl/plánek ani Hedvig; Bricolage/Archivo/Plus Jakarta se neopakují.
