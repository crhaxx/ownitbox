# Software

V repozitáři jsou dvě vrstvy.

**Mobilní aplikace** ve složce [`app/`](../app) je Ownit Box (Expo). Po prvním spuštění ukáže krátký onboarding, pak tři záložky: Domov, Připojit se a Info. Vizuál bere z [design booku](ownit-design-book.pdf). Spuštění:

```bash
cd app && npx expo start
```

Interní nativní buildy jdou přes EAS (`app/eas.json`). Nejdřív jednou `npx eas-cli@latest login` a `npx eas-cli@latest init` ve složce `app/`, pak například:

```bash
cd app && npx eas-cli@latest build --profile preview --platform android
```

Profil `development` je pro dev client, `preview` pro interní zkoušku APK/IPA. Store submit zatím není nastavený.

**Rozhraní HATu** verze 0.2 níže je ze schématu `prototyp/ver 0.2/pcb/ownithat.kicad_sch`. Podle něj se píše kód na Raspberry Pi Zero W / Zero 2 W s nasazeným [Ownit HAT](hardware.md). `ver 0.1` je jen hardwarový koncept a rozhraní k ní tu není.

## Co deska softwaru nabízí

| Periferie | Rozhraní | GPIO (BCM) | Pin headeru |
|---|---|---|---|
| Ethernet W5500, 10/100 | SPI0 | MOSI 10, MISO 9, SCLK 11, CE0 8 | 19, 21, 23, 24 |
| W5500 interrupt (`INT`, aktivní v nule, pull-up 10 kΩ) | GPIO | 25 | 22 |
| W5500 reset (`RST`, aktivní v nule, pull-up 10 kΩ) | GPIO | 24 | 18 |
| OLED 0,91″ 128×32 | I2C1 | SDA 2, SCL 3 | 3, 5 |
| Tlačítko 1 | GPIO, spíná proti zemi | 5 | 29 |
| Tlačítko 2 | GPIO, spíná proti zemi | 6 | 31 |
| Tlačítko 3 | GPIO, spíná proti zemi | 13 | 33 |
| Zelená stavová LED | GPIO, přes 1 kΩ na anodu | 26 | 37 |
| RGB LED WS2812B-2020 | GPIO18 → DIN přes 1 kΩ | 18 | 12 |
| HAT ID EEPROM 32 Kbit | I2C0 (`ID_SD` / `ID_SC`) | 0 / 1 | 27 / 28 |

SPI0 `CE0` má na desce pull-up 10 kΩ. Tlačítka externí pull-up nemají, software si na GPIO5, GPIO6 a GPIO13 zapne interní pull-up. Stisk je logická nula.

## Displej

Modul sedí v patici 1×4. Číslování je podle schématu (konektor `J3`):

| Pin patice | Signál |
|---|---|
| 1 | GND |
| 2 | 3,3 V |
| 3 | SCL (I2C1) |
| 4 | SDA (I2C1) |

## EEPROM

HAT EEPROM visí na vyhrazené sběrnici ID (`ID_SD` / `ID_SC`), ne na I2C1 s displejem. Obsah se do ní nahrává nástrojem `eepromutils` z Raspberry Pi. Bez nahraného identifikátoru deska funguje, jen ji jádro nepozná jako HAT.

## Napájení

USB-C na HATu napájí celé Pi. Software ho neřídí. 3,3 V pro W5500 a displej si deska dělá vlastním LDO, na 3V3 pin headeru se kvůli odběru Ethernetu nespoléhá.
