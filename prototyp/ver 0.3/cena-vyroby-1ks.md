# Ownit HAT 3D v0.2 – kolik stojí 1 kus (finální)

**Datum:** 2026-12-02
**Kurz:** 1 USD = 22,33 Kč, 1 EUR = 24,36 Kč (ČNB, 1. 12. 2026)
**Deska:** 65,1 × 36,1 mm, 2 vrstvy, 1,6 mm FR4, 47 součástek, 35 prokovů
**Varianta:** pájíš ručně, krytky tlačíš na 3D tiskárně

## Verdikt

| Cesta | Celkem | Pod 1 000 Kč? |
|---|---:|---|
| **TME + GME (odběr Karlín) + Ali USB-C, bez OLED** | **~935 Kč** | ✅ |
| TME + GME (odběr) + Ali USB-C, s OLED | ~1 060 Kč | ❌ (o 60) |
| Těžká optimalizace + JLC deska za $2, s OLED | ~970 Kč | ✅ (závisí na $2) |
| AliExpress i na jack + OLED | ~925 Kč | ✅ (2–4 týdny, riziko) |
| LCSC (původní cesta) | ~1 520 Kč | ❌ |
| PCBWay místo JLC | +110 Kč | ❌ |

**PCBWay levnější není.** Deska 5 ks vyjde $16,98 ≈ 379 Kč, JLCPCB $12,11 ≈ 270 Kč. Rozdíl je téměř celý v dopravě: $4,53 vs $1,50.

## 1. Deska – JLCPCB (nejlevnější)

65 × 36 mm, 2 vrstvy, 1,6 mm, zelená, HASL, 1 oz, 5 ks:

| Položka | USD | Kč |
|---|---:|---:|
| Deska 5 ks (Special Offer $4; nový účet/JLCONE $2) | 4,00 | 89 |
| Doprava Global Standard Direct Line (10–18 dní) | 1,50 | 34 |
| Clo €3 + UHF €2 (1 HS linie) | 5,45 | 122 |
| DPH 21 % z (deska + doprava + clo) | 1,84 | 41 |
| **Celkem** | **12,79** | **286** |

- Minimum je 5 ks. Nový účet může mít desku za $2 → celkem ~232 Kč.
- EuroPacket (5–9 dní): ~370 Kč. DHL (2–4 dny): ~740–850 Kč.
- Volitelně šablona na pastu +$7,22 (~161 Kč).

Srovnání výrobců (5 ks, landed do ČR):

| Výrobce | Kč | Poznámka |
|---|---:|---|
| **JLCPCB** | **270–286** | 10–18 dní |
| PCBWay | 379 | +$4,53 doprava |
| AISLER (DE) | 613 | EU bez cla, ale neumí 0,2 mm prokovy na levné vrstvě |
| Eurocircuits (BE) | 2 176 | mimo |

## 2. Součástky – EU cesta

Nejlevnější rozumná kombinace (scénář s OLED):

| Dodavatel | Co | Kč |
|---|---|---:|
| **TME.cz** | 24 pozic (W5500, USB-C ne, krystal, EEPROM, pasivy…) | 266,69 |
| TME doprava (PPL, 1–2 dny) | | 169,40 |
| **GME.cz** | HR911105A 139 + OLED 125 | 264,00 |
| GME osobní odběr Praha-Karlín | zdarma nad 200 Kč | 0 |
| **AliExpress** | USB-C TYPE-C-31-M-12, 5 ks + doprava | ~75,00 |
| **Díly + doprava** | | **775,09** |

S deskou 286 Kč → **~1 061 Kč**. Bez OLED → **~936 Kč**.

### Proč ne vše z GME

GME má jen 10 z 29 pozic. **W5500 nemá vůbec** (0 produktů), dále chybí TYPE-C-31-M-12, WS2812B-2020, AP2112K, krystal 3225, 24C32 v TSSOP-8, PTC, ferit, 1nF/2kV, 12,4k, 4,7uF. Většina 0402 je 0 ks nebo MOQ 1 000+.

### Co v EU nejde přesně

- **USB-C TYPE-C-31-M-12** – žádný EU distributor (TME, GME, Mouser, DigiKey, Farnell, RS). Jediná cesta je LCSC nebo AliExpress (~15 Kč/ks). Náhrada GCT USB4105-GF-A má jiné pájecí plochy → re-layout.
- **HR911105A** – TME ne, GME ano (139 Kč, 46 ks).
- **Krystal 25 MHz 12 pF** – přesný ECS-250-12-33Q-JES-TR mají RS (23,01 Kč) a Farnell (21,87 Kč), ale je to další objednávka s poštovným. V hlavním scénáři je z TME Kyocera 10 pF (8,56 Kč) → ~−20 ppm, pro prototyp OK.
- **OLED** – GME 125 Kč (5 ks) nebo LaskaKit 138 Kč.

### Náhrady bez dopadu na desku

| Originál | Náhrada |
|---|---|
| BL24C32A | M24C32-DFDW6TP (TSSOP-8) |
| PTC 1 A | 1206L110THYR (1,1 A) |
| SMAJ5.0A | P4SMAJ5.0A-DIO |

## 3. Jak se dostat pod 1 000 Kč s OLED

1. **JLC deska za $2** (nový účet / JLCONE) → −54 Kč.
2. **Přesunout 1×4 lištu, 2×20 lištu a 10uF do GME** (stejná objednávka, odběr zdarma) → −35 Kč.
3. Výsledek: **~970 Kč** s OLED.

Bez těchto kroků je realistické minimum s OLED **~1 060 Kč**. Bez OLED **~935 Kč** – a OLED se dá dokoupit kdykoli později, sedí v socketu J3.

## 4. Co v ceně není

| Položka | Cena |
|---|---:|
| Distančky M2.5×10 F-F (4 ks) + šrouby M2.5×6 (4 ks) | ~25–55 Kč |
| Raspberry Pi Zero 2 W | ~500–700 Kč |
| Pájecí pasta, tavidlo, spotřební materiál | dle zásob |
| 3× krytka tlačítka | 0 Kč – 3D tisk |

## 5. Rizika

- **Clo/UHF**: od 7/2026 platí €3 za HS kód + €2 za celní linii. U JLC desky je to €5. U AliExpress zásilky s USB-C to může být dalších €5 – v ceně ~75 Kč není jisté, jestli je Ali vybere při checkoutu. Počítej s rezervou +120 Kč.
- **GME sklad**: OLED jen 5 ks, HR911105A 46 ks. Před objednávkou zkontrolovat košík.
- **Krystal 10 pF** místo 12 pF: efektivně ~12 pF s 18pF kondíky, ~−20 ppm. Pro prototyp OK.
- **AliExpress USB-C**: kup 5–10 ks (rezerva na zničení při pájení), kvalita kolísá.
- **Ceny** jsou z 2. 12. 2026, TME/GME je mění denně.

## Zdroje

- `pcb/cena-jlcpcb-pcb.md` – JLCPCB quote (2. 12. 2026)
- `pcb/cena-pcbway-a-eu.md` – PCBWay, AISLER, Eurocircuits
- `pcb/cena-eu-dily.md` + `.csv` – TME, GME, RS/Farnell, AliExpress
- `pcb/cena-lcsc-dily.md` + `.csv` – LCSC referenčně
- EU clo/UHF: jlcpcb.com/help/article/eu-customs-reform-faq, lcsc.com/help-center/notice/eu-union-handling-fee
