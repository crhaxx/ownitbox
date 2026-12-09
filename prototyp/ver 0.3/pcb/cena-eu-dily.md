# Nákup BOM pro OwnitHat 3D v0.2 v EU / ČR — cena na 1 desku

**Aktualizace:** 2026-12-02, 02:30–04:00 CET (doplněno: pokrytí GME, přesný USB-C, přesný krystal).  
**Zdroje:** tme.eu/cz (ceny s DPH 21 %), gme.cz (B2C ceny s DPH, katalog + vyhledávací index), findchips.com (agregátor Mouser/DigiKey/Farnell/RS/TME/Avnet/Arrow), laskakit.cz, sitemapy GME a LaskaKit.  
**Kurz:** 1 USD ≈ 22,33 CZK. **PCB:** 290 CZK (ze zadání).

> Všechny ceny v tabulce jsou **s DPH 21 %**. U Farnell/RS (krystal) jsou ceny v agregátoru **bez DPH** — přepočteno.

---

## 1. Umí GME dodat celý BOM? — **NE**

Ověřeno dvěma nezávislými cestami: (a) vyhledávací index GME (Luigi's Box, stejný, který používá jejich web), (b) **produktová sitemapa GME** (`product-sitemap-0..3.xml.gz`, 183 368 produktových URL, stav 2026-11-30).

**GME má v prodejném množství 10 z 29 pozic:**

| # | Díl | Stav u GME | Cena s DPH |
|---:|---|---|---:|
| 2 | HR911105A | ✅ 46 ks | 139,00 |
| 3 | 1×4 female header | ✅ 3 157 ks (BL104G-V5,7) | 6,90 |
| 6 | Zelená LED 0805 | ✅ 7 350 ks (OptoSupply OSG50805C1E) | 2,00 |
| 8 | 2×20 female header | ✅ 898 ks (BT220G-V4,3) | 14,00 |
| 19 | 10uF 0805 | ✅ 6 679 ks | 2,31 |
| 23 | 22nF 0402 | ✅ 8 097 ks | 2,00 |
| 26 | 330R 0402 | ✅ 33 928 ks | 1,90 |
| 27 | 1k 0402 | ✅ 24 641 ks | 4,00 |
| 28 | 10k 0402 | ✅ 3 664 ks | 3,50 |
| 29 | OLED 0,91" 128×32 | ✅ 5 ks | 125,00 |

**Co GME nemá vůbec (nebo jen v reelu / 0 ks):**

- **W5500** — 0 produktů v katalogu. To je killer: bez něj desku nepostavíš.
- **TYPE-C-31-M-12**, **WS2812B-2020**, **AP2112K**, **krystal 3225**, **24C32 v TSSOP-8** (mají jen SOIC-8), **PTC samoreset**, **1nF/2kV**, **ferrite 0603/600R**, **12,4k**, **4,7uF**.
- Většina 0402 pasivů: buď **0 ks skladem**, nebo **MOQ 1 000–10 000 ks** (reel). B3F-4055 mají za 4 Kč, ale **0 ks a MOQ 100**. SMAJ5.0A mají, ale **0 ks a MOQ 1 800**.

**Závěr:** jedna objednávka z GME na celý BOM **není možná**. GME zůstává jen jako zdroj pro HR911105A a OLED modul.

I kdyby šlo jen o těch 10 položek, v GME by vyšly dráž než v TME: u 0402 pasivů je MOQ 100+ ks (např. 330R = 1,90 Kč/ks × 106 ks = 201 Kč za jednu hodnotu). Pro prototyp je GME použitelné jen na konektory, LED a OLED modul.

---

## 2. Přesný USB-C TYPE-C-31-M-12 v EU — **není**

| Kde | Výsledek |
|---|---|
| TME.cz | 0 (`TYPE-C-31-M-12`, `TYPE-C-31`, `USB-C 16P` → jen GCT/Hirose s jiným footprintem) |
| GME.cz | 0 v sitemapě; jediný 16P USB-C je Adam Tech USB-C31-S-RA-EH2-SMT-BK (jiné pájecí plochy) |
| Mouser / DigiKey / Farnell / RS / Avnet / Arrow (přes Findchips) | **žádný EU distributor**; jediné nabídky jsou LCSC, Win Source, Unikey (asijští brokeři) |
| SOS electronic | katalog se nedá strojově prohledat (JS), ale HRO v něm nefiguruje |

**Verdikt:** v EU tenhle konektor nekoupíš. Jediné cesty jsou **LCSC** (~$0,22/ks) nebo **AliExpress** (~15 Kč/ks), tj. malý import — naštěstí jde o pár gramů, takže IOSS/DPH je v ceně a clo 0.

Pozn.: náhrada GCT **USB4105-GF-A** (TME 19,18 Kč) je mechanicky podobná, ale **pájecí plochy nejsou totožné** — na současný footprint ji bez re-layoutu nedáš. Proto je v novém přepočtu USB-C jako import.

---

## 3. Přesný krystal 25 MHz / 3225 / 12 pF v EU — **ANO**

| Distributor | MPN | Sklad | MOQ | Cena/ks bez DPH | **s DPH** |
|---|---|---:|---:|---:|---:|
| **RS Components CZ** | ECS-250-12-33Q-JES-TR | 3 918 | **1** | 19,02 | **23,01** |
| **Farnell CZ** | ECS-250-12-33Q-JES-TR | 11 550 | 5 (cut tape) | 18,07 | **21,87** |
| Mouser / DigiKey | — | — | — | pro tento MPN se v agregátoru neobjevují | — |

ECS-250-12-33Q-JES-TR: 25,000 MHz, **12 pF**, 3,2×2,5 mm, 4-pad, AEC-Q200. Footprint 3225 4-pin sedí.

**Pozor na ekonomiku:** je to další objednávka (RS/Farnell poštovné ~130–200 Kč). Pro jednu desku se to nevyplatí — v hlavním scénáři proto zůstává **Kyocera CX3225FB25000F0FZZ (10 pF) z TME za 8,56 Kč**, což s 18pF kondenzátory vyjde na ~12 pF efektivní zátěže (~ −20 ppm). Pokud budeš objednávat z RS/Farnellu tak jako tak, vezmi rovnou ECS.

Pozn.: YXC **X322525MOB4SI** (ten z LCSC) v EU není — Findchips ho vidí jen u LCSC a Unikey.

---

## 4. Přepočet scénářů (s OLED, bez re-layoutu)

| Scénář | Díly | Doprava | PCB | **Celkem** |
|---|---:|---:|---:|---:|
| **1. TME + GME (odběr Karlín) + Ali (USB-C)** | 546 | 229 | 290 | **1065** |
| 1b. totéž, ale GME doručením | 546 | 364 | 290 | 1200 |
| 2. jako 1, ale **bez OLED** | 421 | 229 | 290 | 940 |
| 3. TME + Ali i pro jack a OLED (GME vynechán) | 472 | 169 | 290 | 931 |
| 4. jen TME, 2 náhrady = re-layout | 413 | 169 | 290 | 873 |
| 5. LCSC (referenčně) | 426 | 804 | 290 | 1520 |

### Rozpad scénáře 1

- **TME:** 24 pozic, **266,69 Kč** + doprava **169,40 Kč** (PPL, 1–2 dny)
- **GME:** HR911105A 139 + OLED 125 = **264,00 Kč**, osobní odběr Praha-Karlín **zdarma** (objednávka > 200 Kč)
- **AliExpress:** TYPE-C-31-M-12 5 ks ≈ **15 Kč** + doprava ≈ **60 Kč**
- **Díly + doprava 775,09 Kč → s PCB 1065,09 Kč**

**Odpověď na otázku:** s OLED a bez re-layoutu je nejnižší realistický total **~1 065 Kč** (TME + GME s odběrem + AliExpress na USB-C). Pod 1 000 Kč se s OLED dostaneš jen tehdy, když i HR911105A a OLED vezmeš z AliExpressu — scénář 3, **931 Kč**, ale 2–4 týdny a riziko kvality.

---

## 5. Tabulka dílů (scénář 1)

| # | Díl | Distributor | Kat. číslo | Kč/ks s DPH | Qty | MOQ | Řádek | GME |
|---:|---|---|---|---:|---:|---:|---:|---|
| 1 | W5500 | TME.cz | W5500 | 83.35 | 1 | 1 | 83.35 | NE - 0 produktu v katalogu |
| 2 | HR911105A | GME.cz | 1509014 | 139.00 | 1 | 1 | 139.00 | ANO - 139,00 Kc, 46 ks |
| 3 | 1x4 female header | TME.cz | ZL262-4DG | 2.31 | 10 | 10 | 23.10 | ANO - 6,90 Kc (BL104G-V5,7), 3157 ks |
| 4 | TYPE-C-31-M-12 | AliExpress | - | 15.00 | 1 | 1 | 15.00 | NE - jen jine USB-C |
| 5 | B3F-4055 | TME.cz | B3F-4055 | 8.56 | 3 | 1 | 25.68 | NE - 0 ks, MOQ 100 |
| 6 | Zelena LED 0805 | TME.cz | KP-2012SGC | 1.80 | 1 | 1 | 1.80 | ANO - 2,00 Kc (OSG50805C1E), 7350 ks |
| 7 | WS2812B-2020-V6 | TME.cz | WS2812B-2020-V6 | 8.37 | 1 | 1 | 8.37 | NE - 0 produktu |
| 8 | 2x20 female header | TME.cz | ZL262-40DG | 12.31 | 2 | 2 | 24.62 | ANO - 14,00 Kc (BT220G-V4,3), 898 ks |
| 9 | AP2112K-3.3TRG1 | TME.cz | AP2112K-3.3TRG1 | 6.77 | 1 | 1 | 6.77 | NE - 0 produktu |
| 10 | Krystal 25 MHz | TME.cz | CX3225FB25000F0FZZ | 8.56 | 1 | 1 | 8.56 | NE - zadny 3225 krystal |
| 11 | BL24C32A | TME.cz | M24C32-DFDW6TP | 10.36 | 1 | 1 | 10.36 | NE - jen AT24C32D v SOIC-8 |
| 12 | PTC 1 A 1206 | TME.cz | 1206L110THYR | 13.01 | 1 | 1 | 13.01 | NE - jen jednorazove pojistky |
| 13 | SMAJ5.0A | TME.cz | P4SMAJ5.0A-DIO | 2.66 | 1 | 1 | 2.66 | NE - 0 ks, MOQ 1800 |
| 14 | 5.1k 0402 | TME.cz | RC0402FR-075K1L | 0.87 | 2 | 1 | 1.74 | NE - 0 ks, MOQ 100 |
| 15 | 49.9R 0402 | TME.cz | RC0402FR-0749R9L | 0.87 | 4 | 1 | 3.48 | NE - 0 ks, MOQ 100 |
| 16 | 12.4k 0402 | TME.cz | RC0402FR-0712K4L | 2.39 | 1 | 1 | 2.39 | NE - hodnota 12k4 neexistuje |
| 17 | 18pF 0402 | TME.cz | GRM1555C1H180GA01D | 0.54 | 2 | 1 | 1.08 | NE - 0 ks |
| 18 | 100nF 0402 | TME.cz | 0402B104K500CT | 1.46 | 6 | 1 | 8.76 | NE - MOQ 1000 |
| 19 | 10uF 0805 | TME.cz | CL21B106KPQNNNE | 6.51 | 2 | 1 | 13.02 | ANO - 2,31 Kc, 6679 ks |
| 20 | 1uF 0402 | TME.cz | CL05A105KP5NNND | 2.06 | 2 | 1 | 4.12 | NE - 0 ks, MOQ 10000 |
| 21 | 4.7uF 0805 | TME.cz | CL21A475KPFNNNE | 2.39 | 1 | 1 | 2.39 | NE - 4u7 nema vubec |
| 22 | 10nF 0402 | TME.cz | CL05B103KB5NNNC | 0.27 | 1 | 1 | 0.27 | NE - 0 ks, MOQ 10000 |
| 23 | 22nF 0402 | TME.cz | GRM155R71H223KA12D | 1.00 | 1 | 1 | 1.00 | ANO - 2,00 Kc, 8097 ks |
| 24 | 1nF 2kV 1206 | TME.cz | CC1206KKX7RDBB102 | 2.99 | 1 | 1 | 2.99 | NE - nema 2kV |
| 25 | Ferrite 600R@100MHz | TME.cz | BLM18KG601SN1D | 2.39 | 1 | 1 | 2.39 | NE - 0603/600R nema |
| 26 | 330R 0402 | TME.cz | ERJ2RKF3300X | 0.27 | 2 | 1 | 0.54 | ANO - 1,90 Kc, 33928 ks |
| 27 | 1k 0402 | TME.cz | CRCW04021K00FKED | 1.80 | 2 | 1 | 3.60 | ANO - 4,00 Kc, 24641 ks |
| 28 | 10k 0402 | TME.cz | RC0402FR-0710K | 2.66 | 4 | 1 | 10.64 | ANO - 3,50 Kc, 3664 ks |
| 29 | OLED 0,91" 128x32 I2C | GME.cz | 1508505 | 125.00 | 1 | 1 | 125.00 | ANO - 125,00 Kc, 5 ks |
| | **Σ díly** | | | | | | **545.69** | 10/29 |

---

## 6. Caveaty

1. **GME pokrytí** je ověřené sitemapou (183 368 URL, stav 2026-11-30) — je to spolehlivější než vyhledávání, protože sitemapa obsahuje i produkty, které vyhledávač špatně rankuje.
2. **GME ceny a sklady** jsou z jejich indexu; u 0402 pasivů index ukazuje MOQ 1 000–10 000 ks (reel), což pro prototyp nepoužitelné.
3. **Mouser a DigiKey** blokují tento stroj (403 / bot-check), proto jsou ověřené přes Findchips agregátor. Když Findchips u MPN neukáže Mouser/DigiKey, znamená to, že ho nemají (ne že by agregátor nefungoval).
4. **RS/Farnell ceny** u krystalu jsou bez DPH; s DPH 21 % je to 23,01 / 21,87 Kč.
5. **AliExpress** ceny jsou odhad (±30 %), doprava ~60 Kč, doba 2–4 týdny. U USB-C kup 5–10 ks (rezerva na zničení při pájení).
6. **Krystal 10 pF** v hlavním scénáři: efektivně ~12 pF s 18pF kondenzátory, ~ −20 ppm. Pro prototyp OK.
7. **OLED** je volitelný (socket J3) — jeho vynecháním se scénář 1 dostane na ~940 Kč.
8. **Pájení není v ceně.**

