# LCSC – cena dílů pro 1 prototyp (OwnitHat 3D)

**Datum a čas kontroly:** 2026-12-02, 00:10–00:35 CET
**Zdroj:** lcsc.com (USD, veřejný ceník bez slevy účtu), product-detail stránky, parsováno z `webData` blobu.
**Kurz ČNB k 2026-12-01 (#230):** 1 USD = 22,330 CZK. Vše v USD, přepočet na CZK je orientační.

> Poznámka k počtu: zadaný seznam má **28 dílů na desce** + OLED modul (C5248081) + krytky tlačítek (C2733570).
> OLED není v BOM desky, jen osazuje socket J3. Počítám tedy 28 BOM pozic.

---

## Souhrn

| | USD | CZK @ 22,330 |
|---|---:|---:|
| **A) Spotřeba na 1 desku** (28 dílů, bez MOQ) | **6,30** | 140,72 |
| **B) Reálný nákup na 1 prototyp** (28 dílů s MOQ + OLED + 3 krytky) | **22,32** | 498,38 |
| B bez krytek (kdyby nebyly k sehnání) | 19,06 | 425,70 |
| B + rezervní kusy (W5500, RJ45, OLED navíc) | 29,16 | 651,20 |

Rozklad B:

- 28 BOM dílů s minimálním balením: **16,75 USD**
- OLED modul C5248081 (1 ks): **2,31 USD**
- 3× krytka B32-1310 z TME.cz (3 × 24,23 CZK): **3,26 USD** (72,69 CZK)

Rozdíl A vs. B (6,30 → 22,32) je **z 80 % způsoben MOQ pasivů** – 0402 rezistory/kondenzátory se prodávají po 100 ks,
i když na desku jich jde 1–6. Ty zbylé kusy ale pokryjí klidně 10–20 desek.

---

## Tabulka dílů

| LCSC | MPN | Popis | Qty/deska | Sklad | MOQ | Cena/ks | Nákup | Podíl/deska |
|---|---|---|---:|---:|---:|---:|---:|---:|
| C32843 | W5500 | LQFP-48 Ethernet (WIZNET) | 1 | 17 115 | 1 | 2,8023 | 2,8023 | 2,8023 |
| C12074 | HR911105A | RJ45 magjack s LED (HanRun) | 1 | 81 768 | 1 | 1,7317 | 1,7317 | 1,7317 |
| C2718488 | 2.54-1\*4P | 1×4 2,54 mm samice THT | 1 | 129 660 | 10 | 0,0818 | 0,8180 | 0,0818 |
| C165948 | TYPE-C-31-M-12 | USB-C 16P SMD | 1 | 351 220 | 5 | 0,1737 | 0,8685 | 0,1737 |
| C84931 | B3F-4055 | Omron tact 6×6 THT | 3 | 178 755 | 5 | 0,1424 | 0,7120 | 0,4272 |
| C2297 | KT-0805G | Zelená LED 0805 | 1 | 1 805 050 | 50 | 0,0166 | 0,8300 | 0,0166 |
| C52917434 | WS2812B-2020-V6 | RGB LED 2020 | 1 | 610 310 | 5 | 0,0923 | 0,4615 | 0,0923 |
| C5124634 | 2.54-2\*20P | 2×20 2,54 mm samice THT | 1 | **5 750** | 5 | 0,3317 | 1,6585 | 0,3317 |
| C51118 | AP2112K-3.3TRG1 | LDO 3,3 V 600 mA | 1 | 30 690 | 5 | 0,1685 | 0,8425 | 0,1685 |
| C9006 | X322525MOB4SI | Krystal 25 MHz 12 pF | 1 | 263 120 | 5 | 0,0940 | 0,4700 | 0,0940 |
| C177775 | BL24C32A-SFRC | EEPROM 32 kbit TSSOP-8 | 1 | **8 550** | 5 | 0,1060 | 0,5300 | 0,1060 |
| C20800 | SMD1206P100TF | PTC pojistka 1 A 1206 | 1 | 35 095 | 5 | 0,0778 | 0,3890 | 0,0778 |
| C113952 | SMAJ5.0A | TVS 5 V SMA | 1 | 282 560 | 20 | 0,0406 | 0,8120 | 0,0406 |
| C25905 | 0402WGF5101TCE | 5,1k 1 % 0402 | 2 | 1 252 500 | 100 | 0,0008 | 0,0800 | 0,0016 |
| C25120 | 0402WGF499JTCE | 49,9R 1 % 0402 | 4 | 71 000 | 100 | 0,0011 | 0,1100 | 0,0044 |
| C11692 | 0402WGF1242TCE | 12,4k 1 % 0402 | 1 | 277 400 | 100 | 0,0012 | 0,1200 | 0,0012 |
| C1549 | 0402CG180J500NT | 18 pF 50 V C0G 0402 | 2 | 554 100 | 100 | 0,0018 | 0,1800 | 0,0036 |
| C1525 | CL05B104KO5NNNC | 100 nF 16 V X7R 0402 | 6 | 21 893 200 | 100 | 0,0021 | 0,2100 | 0,0126 |
| C15850 | CL21A106KAYNNNE | 10 µF 25 V X5R 0805 | 2 | 1 896 200 | 20 | 0,0306 | 0,6120 | 0,0612 |
| C52923 | CL05A105KA5NQNC | 1 µF 25 V X5R 0402 | 2 | 5 810 300 | 100 | 0,0047 | 0,4700 | 0,0094 |
| C1779 | CL21A475KAQNNNE | 4,7 µF 25 V X5R 0805 | 1 | 1 607 140 | 20 | 0,0207 | 0,4140 | 0,0207 |
| C15195 | CL05B103KB5NNNC | 10 nF 50 V X7R 0402 | 1 | 2 000 900 | 100 | 0,0044 | 0,4400 | 0,0044 |
| C1532 | 0402B223K500NT | 22 nF 50 V X7R 0402 | 1 | 230 900 | 100 | 0,0040 | 0,4000 | 0,0040 |
| C9196 | 1206B102K202NT | 1 nF 2 kV X7R 1206 | 1 | 1 095 630 | 30 | 0,0157 | 0,4710 | 0,0157 |
| C1002 | GZ1608D601TF | Ferit 600R@100 MHz 0603 | 1 | 1 180 151¹ | 1 | 0,0106¹ | 0,0106 | 0,0106 |
| C25104 | 0402WGF3300TCE | 330R 1 % 0402 | 2 | 814 300 | 100 | 0,0011 | 0,1100 | 0,0022 |
| C11702 | 0402WGF1001TCE | 1k 1 % 0402 | 2 | 12 958 000 | 100 | 0,0010 | 0,1000 | 0,0020 |
| C25744 | 0402WGF1002TCE | 10k 1 % 0402 | 4 | 5 145 700 | 100 | 0,0010 | 0,1000 | 0,0040 |
| | | **Σ 28 BOM dílů** | | | | | **16,7536** | **6,3018** |
| C5248081 | HS91L02W2C01 | OLED 0,91" 128×32 SSD1306 I2C | 1 | **2 666** | 1 | 2,3098 | 2,3098 | – |
| C2733570 | B32-1310 | Krytka Omron B3F, černá | 3 | **0** | 1 | – | – | – |

¹ C1002 – viz red flag níže; cena a sklad z JLCPCB API, ne z lcsc.com.

---

## Red flags

1. **C1002 (GZ1608D601TF) není na lcsc.com.** Všechny URL tvary vrací „Page Not Found“.
   Ověřeno: `/product-detail/C1002.html`, `/product-detail/c1002.html`, `/de/...`, i canonical slug
   `ferrite-beads_sunlord-gz1608d601tf_C1002.html` z JLCPCB API. Na `.com` byla položka vyřazena.
   - JLCPCB SMT: **Basic Part**, 1 180 151 ks, **0,0106 USD/ks** (1–199), 0,0084 (200–599) – přes API.
   - szlcsc.com (čínská LCSC): ¥0,0373, 761 244 ks – existuje, ale ne v mezinárodním katalogu.
   - **Důsledek:** pokud desku osazuje JLCPCB, je to bez problému. Pokud pájíš ručně a objednáváš z LCSC,
     tento kus nekoupíš – vezmi JLCPCB cestu, nebo ekvivalentní 0603 ferit 600R@100 MHz od jiné značky.
2. **C2733570 (B32-1310) – 0 ks skladem.** Cena v ceníku 0,1058 USD, ale nedostupné.
   - **Náhrada: TME.cz** – `https://www.tme.eu/cz/details/b32-1310/` → **24,23 CZK/ks s DPH**, sklad **1 013 ks**, MOQ 1.
     (3 ks = 72,69 CZK ≈ 3,26 USD.) Výrobce uveden jako „Aratas (Formerly Omron Components)“.
   - Farnell (3460425) vrací z tohoto prostředí HTTP 403, cenu jsem neověřil.
3. **C5124634 (2×20 samice) – 5 750 ks.** Není to kritické, ale je to nejnižší sklad z BOM.
   Pozor: stejný MPN „2.54-2\*20P“ má v LCSC víc kódů (např. C50982 má 65 ks) – neplést.
4. **OLED C5248081 – 2 666 ks.** Dostupné, ale módul se může kdykoli vyprodat (jediný dodavatel HS).
5. **Discounted prices:** u C165948, C20800 a C113952 je v ceníku `isRealOff` sleva – v tabulce je už
   započtená reálná cena (0,1737 / 0,0778 / 0,0406), list price je vyšší.

Nic z BOM není discontinued ani „reel-only“ v tom smyslu, že by se nedalo koupit méně než plná reel –
`isReel` znamená jen páskové balení. Omezuje tě MOQ, ne reel.

---

## Volitelně: 2×20 samec (není potřeba)

| LCSC | MPN | Popis | Sklad | MOQ | Cena/ks |
|---|---|---|---:|---:|---:|
| C3294478 | PZ254-2-20-S | 2×20 2,54 mm **samec SMD** (HCTL) | 1 476 | 1 | 0,5502 |

Pro THT variantu existuje PZ254-2-20-Z-8.5 (C2894981), sklad ~781 ks, cena jsem na lcsc.com neověřoval.

---

## Doprava do ČR

**Toto jsem nedokázal získat jako spolehlivé číslo – LCSC žádné sazby nepublikuje.**

Ověřeno na `https://www.lcsc.com/help-center/shipping-delivering/shipping-cost-calculation`:
> „The shipping cost varies based on the following factors: Weight, Shipping Method, and Destination.“

To je celý obsah stránky – žádná tabulka, žádný příklad, žádná cena pro ČR. Stránka `shipping-methods`
uvádí pouze přepravce: **DHL, UPS, FedEx, SF Express, Belgium Post, Global Direct Standard Line,
Registered Mail, 4PX**. Cena se počítá až v košíku/checkoutu (vyžaduje login).

**Co je naopak doložené a pro ČR relevantní:**

- **EU Union Handling Fee (UHF): 2 EUR za celní deklarační řádek**, od 1. 11. 2026, pro B2C zásilky do EU.
  Zvláštní poplatek EU (nařízení (EU) 2026/2108), ne poplatek LCSC ani dopravce – vybírá ho celní správa.
  Zdroj: `lcsc.com/help-center/notice/eu-union-handling-fee`.
- **Incoterms FCA / EXW** – clo, DPH a poplatky dopravce platí příjemce.
- DPH 21 % se v ČR platí z hodnoty zboží + dopravy; clo 0 při hodnotě zboží do 150 EUR (tvůj případ).

**Odhad rozsahu tedy nedávám** – nebyl by podložený. Jediná cesta k reálnému číslu je vložit díly do košíku
a v checkoutu si nechat spočítat dopravu (nebo si vyžádat quote přes support@lcsc.com).

---

## Caveaty k cenám

- Ceny jsou **veřejný ceník lcsc.com v USD**, bez slevy registrovaného účtu a bez množstevních vyjednaných cen.
- Odečteno **2026-12-02 00:10–00:35 CET**; LCSC mění ceny i sklady denně.
- **MOQ je hlavní nákladový faktor.** 0402 pasivy = 100 ks minimum, i když na desku jde 1 ks.
  Nákup 100 ks 10k rezistoru (0,10 USD) pokryje 25 desek.
- „Nákup“ = `max(qty, MOQ) × cena na odpovídajícím ladderu`. Nepočítá dopravu, DPH ani clo.
- Ceny nad MOQ dál klesají (ladder 100 / 1000 / 3000…); při větší sérii je potřeba počítat znovu.
- Základní deska bez OLED a krytek vyjde na **16,75 USD** včetně MOQ; samotná spotřeba je **6,30 USD**.
