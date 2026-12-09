# HAT pro Raspberry Pi Zero W (ver 0.3) – komponenty

Ověřeno na **jlcpcb.com/parts** (JLCPCB Parts Library / sklad LCSC) dne **1. 12. 2026**.
Kurz pro přepočet: **1 USD = 22,33 Kč** (ČNB/frankfurter, 1. 12. 2026). Ceny jsou bez DPH a bez dopravy.

Formát desky: HAT **65 × 36 mm**, 40pin header, osazeno na Raspberry Pi Zero W (pinově i Zero 2 W).
Oproti `ver 0.2` je konektor **RJ45 (`J2`, HR911105A) otočen o 90°** (zapojení z pravého boku) a přidán **2. USB-C (`J5`) + USB-UART převodník `CH340N` (`U4`)** napojený na `GPIO14/15` (`/dev/serial0` na RPi Zero) pro přímou sériovou komunikaci / konzoli bez zpětného napájení.

## Hlavní komponenty

| # | Funkce | Komponenta | LCSC | Pouzdro | Sklad | 1 ks | 10 ks | 100 ks | 1 ks v Kč |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Ethernet MAC+PHY (SPI, 10/100) | **W5500** (WIZNET) | C32843 | LQFP-48 7×7 | 17 107 | $2,7768 | $2,4141 | $1,9234 | 62,00 |
| 2 | RJ45 10/100 s integrovanými magnety | **HR911105A** (HANRUN) | C12074 | THT 21,3×16,0×13,5 | 132 138 | $1,7199 | $1,4492 | $1,0126 | 38,41 |
| 3 | Displej 0,91″ 128×32 I2C (text/status) | **HS91L02W2C01** (HS) | C5248081 | modul 38×12×2,6, 4 piny 2,54 | 3 093 | $2,2927 | $1,8873 | $1,5099 | 51,20 |
| 4 | Samice 1×4 pro displej (vyjímatelný) | **2.54-1×4PFemale** (BOOMELE) | C2718488 | THT 2,54 mm | 138 802 | $0,0810 | $0,0810 | $0,0677 | 1,81 |
| 5 | 2× USB-C (napájení Pi Zero `J1` + UART data `J5`) | **TYPE-C-31-M-12** (Korean Hroparts) | C165948 | SMD 16P, right-angle, 7,35 mm | 212 710 | $0,1869 | $0,1869 | $0,1476 | 4,17 / ks |
| 6 | 3× tlačítko 12×12 (plnohodnotný stisk) | **B3F-4055** (Omron), 2,6 N, 1 000 000 cyklů | C84931 | THT 12×12×7,3 | 181 293 | $0,1414 | $0,1414 | $0,1143 | 3,16 / ks |
| 7 | Kloboučky na tlačítka 12×12 | **B32-1310** (Omron) – *není na JLC* | – | press-fit na B3F-4055 | 0 na JLC | – | – | – | 7,15 (Farnell) |
| 8 | Stavová LED (blikání) | **KT-0805G** zelená 0805, 430 mcd | C2297 | 0805 | 2 724 741 | $0,0165 | $0,0165 | $0,0165 | 0,37 |
| 9 | RGB LED (volitelně, barevný status) | **WS2812B-2020-V6**, 3,3–5,3 V | C52917434 | SMD2020-4P | 651 238 | $0,0918 | $0,0918 | $0,0737 | 2,05 |
| 10 | Hlavní 40pin konektor na Pi | **2.54-2×20P** samice (BOOMELE) | C5124634 | THT 2,54 mm, 8,5 mm | 5 753 | $0,3310 | $0,3310 | $0,2666 | 7,39 |
| 11 | LDO 3,3 V pro HAT (W5500 + displej) | **ME6211C33M5G-N** (Microne), 500 mA | C82942 | SOT-23-5 | 171 784 | $0,0540 | $0,0540 | $0,0423 | 1,21 |
| 12 | Krystal 25 MHz pro W5500 | **X322525MOB4SI** (YXC), ±10 ppm, 12 pF | C9006 | SMD3225-4P | 427 136 | $0,0931 | $0,0931 | $0,0741 | 2,08 |
| 13 | HAT ID EEPROM (volitelné, dle HAT spec) | **BL24C32A-SFRC** (BL), 32 Kbit I2C | C177775 | TSSOP-8 | 8 552 | $0,1051 | $0,1051 | $0,0846 | 2,35 |
| 14 | PTC pojistka na 5 V z USB-C | **SMD1206P100TF**, 1 A / 6 V | C20800 | 1206 | 41 388 | $0,0811 | $0,0811 | $0,0647 | 1,81 |
| 15 | TVS ochrana VBUS *(Preferred = $0 zavaděč)* | **SMAJ5.0A**, 400 W | C2925443 | DO-214AC (SMA) | 84 246 | $0,0390 | $0,0390 | $0,0390 | 0,87 |
| 16 | 4× CC pull-down 5,1 k pro oba USB-C (`J1` + `J5`) | **0402WGF5101TCE** | C25905 | 0402 | 5 666 920 | $0,0008 | $0,0008 | $0,0008 | 0,07 |
| 17 | USB-UART převodník pro 2. USB-C (`J5` → `GPIO14/15`) | **CH340N** (WCH), interní oscilátor, 3,3 V | C2977777 | SOP-8 | 49 024 | $0,5955 | $0,4900 | $0,3763 | 13,30 |

Cena hlavních komponent (bez kloboučků a distanček): **$8,41 ≈ 188 Kč / deska** při 1 ks.

## Pasivy a doplňky (nutné pro W5500 a napájení)

| Funkce | Komponenta | LCSC | Pouzdro | Sklad | 1 ks | Knihovna |
|---|---|---|---|---|---|---|
| Terminace PHY 49,9 Ω 1 % (4×) | 0402WGF499JTCE | C25120 | 0402 | 976 712 | $0,0011 | Basic |
| EXRES1 12,4 k 1 % | 0402WGF1242TCE | C11692 | 0402 | 355 994 | $0,0012 | Extended |
| Zátěžné kondíky krystalu 18 pF (2×) | 0402CG180J500NT | C1549 | 0402 | 864 458 | $0,0018 | Basic |
| Decoupling 100 nF (6×) | CL05B104KO5NNNC | C1525 | 0402 | 37 105 741 | $0,0021 | Basic |
| Bulk 10 µF (2×) | CL21A106KAYNNNE | C15850 | 0805 | 9 659 206 | $0,0302 | Basic |
| 1 µF (2×) | CL05A105KA5NQNC | C52923 | 0402 | 10 255 523 | $0,0047 | Basic |
| TOCAP 4,7 µF | CL21A475KAQNNNE | C1779 | 0805 | 2 418 766 | $0,0204 | Basic |
| 1V2O 10 nF | CL05B103KB5NNNC | C15195 | 0402 | 4 435 041 | $0,0043 | Basic |
| 22 nF (CT) | 0402B223K500NT | C1532 | 0402 | 454 222 | $0,0040 | Basic |
| Y-cap 1 nF / 2 kV (shielding) | 1206B102K202NT | C9196 | 1206 | 1 859 123 | $0,0155 | Basic |
| Ferrit 600 Ω @ 100 MHz na 3V3 | GZ1608D601TF | C1002 | 0603 | 1 180 253 | $0,0106 | Basic |
| 330 Ω pro LED (2×) | 0402WGF3300TCE | C25104 | 0402 | 1 824 967 | $0,0011 | Basic |
| 1 k (2×) | 0402WGF1001TCE | C11702 | 0402 | 26 541 551 | $0,0010 | Basic |
| 10 k pull-upy (4×) | 0402WGF1002TCE | C25744 | 0402 | 28 398 281 | $0,0010 | Basic |

## Co JLC nemá / nemá skladem

| Díl | Kde koupit | Cena | Poznámka |
|---|---|---|---|
| Klobouček **Omron B32-1310** (12×12, černý) | Farnell CZ, obj. **3460425** | 7,15 Kč/ks | JLC katalog ho vede (C2733570), ale **0 ks skladem** |
| Klobouček B32-1350 (zelený) | Farnell CZ, obj. **3460429** | 7,83 Kč/ks | barevné odlišení tlačítek |
| Distančky M2.5, 10 mm, F-F | TME `TFF-M2.5X10/DR112` | 2,88–7,09 Kč/ks | JLC varianty mají 0 ks skladem |
| Šroub M2.5×6 | TME `KM-M2.5X6` | cca 1 Kč/ks | 4 ks na desku |

## Cena BOM

| Množství | Cena dílů / deska | V Kč |
|---|---|---|
| 1 ks | $8,58 | 192 Kč |
| 10 ks | $7,54 | 168 Kč |
| 100 ks | $5,93 | 132 Kč |

Plus kloboučky 3× 7,15 Kč + distančky a šrouby ≈ **25–55 Kč** na desku.

**Jednorázové poplatky JLC (Economic PCBA, ceník 10/2026):**
- setup $8,18, stencil $1,53
- zavaděč $3,07 za každý unikátní *Extended* díl na objednávku (Basic a Preferred Extended zdarma, THT se neúčtuje)
- při osazení jen SMD částí = 7 extended linek (SMAJ5.0A `C2925443` je Preferred za $0) → **$21,49**; pokud by JLC osazoval i THT (magjack, 2×20, 4pin, tlačítka), připočti ruční pájení $3,50 + $0,0173/pin (při oboustranném osazení včetně spodního 2×20 headeru `J4` se přechází na dražší Standard PCBA)

## Alternativy (také skladem, kdyby něco vypadlo)

| Kategorie | Díl | LCSC | Sklad | Cena 1 ks | Proč jako alternativa |
|---|---|---|---|---|---|
| Ethernet | W5100S-L | C194673 | 5 167 | $2,47 | levnější, 4 sockety / 16 KB |
| Ethernet | HR961160C (SMD magjack) | C55683 | 8 956 | $2,83 | plně SMD osazení, ale 25,4 mm délka |
| Ethernet | HR911105A ekvivalent Pulse J0011D21BNL | C455444 | 2 840 | $3,21 | přesný díl z W5500 referenčního designu |
| Displej | HS96L03W2C03 0,96″ 128×64 | C5248080 | 8 578 | $2,21 | víc řádků textu, ale hloubka 27,8 mm |
| Tlačítko | B3F-1052 6×6 + B32-1210 (9×9) | C87037 | 4 407 | $0,19 | kompaktnější, méně místa |
| Tlačítko | KH-6X6X5H-STM SMD 6×6 | C2837531 | 434 460 | $0,019 | nejlevnější, ale bez kloboučku |
| LDO | ME6211C33M5G-N 500 mA | C82942 | 181 315 | $0,054 | nejlevnější 3,3 V LDO |
| EEPROM | CAT24C32YI-GT3 (onsemi) | C94264 | 6 097 | $0,385 | kvalitnější značka |

## Poznámky k výběru

- **Ethernet:** W5500 je jediná rozumná volba pro HAT – SPI, 3,3 V, 10/100, 8 socketů, zralé knihovny. ENC28J60 je jen 10BASE-T a dražší, CH395Q má 0 ks skladem, LAN951x vyžaduje USB host.
- **Displej:** 0,91″ modul je hotový kus (sklo + řadič + charge pump + 4 pájecí díry 2,54 mm), ne holý panel s FPC. Na 65×30 mm se vejde jako pásek 38×12 mm; 0,96″ 128×64 má hloubku 27,8 mm a na standardní HAT se nevejde vedle RJ45 a tlačítek.
- **Tlačítka:** B3F-4055 má *projected plunger*, na který klobouky Omron B32 oficiálně pasují; flat varianty (např. K2-6639) klobouk neudrží. Výška sestavy se kloboučkem je 10,0 ± 0,4 mm nad PCB.
- **LED:** 0805 zelená je Basic (bez poplatku) a bliká obyčejným GPIO. WS2812B-2020-V6 je jediná adresovatelná RGB, která jede přímo z 3,3 V (3,3–5,3 V) bez level shifteru – vhodná, pokud chceš barevné kódy stavů.
- **Napájení:** USB-C 16P + 2× 5,1 k na CC (bez nich C-to-C zdroj nedá 5 V) + PTC 1 A + TVS. 3,3 V pro HAT řeší vlastní LDO, protože 3V3 rail Pi Zero W je slabý (W5500 má špičku ~130 mA).
- **HAT EEPROM** je volitelná – HAT specifikace ji chce, ale ID se do ní musí nahrát přes `eepromutils`.
- Všechny díly kromě kloboučků jsou **skladem na JLC**; jediné nutné nákupy mimo JLC jsou kloboučky (Farnell) a distančky se šrouby (TME).
