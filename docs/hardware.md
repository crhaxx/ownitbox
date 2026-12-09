# Hardware

Výukové desky pro studenty IT. Tady jsou návrhy PCB, 3D modely, rendery a rozpisy součástek.

> **Aktuální verze je vždy ta s nejvyšším číslem ve složce [`prototyp/`](../prototyp).**
> Momentálně je to **[`prototyp/ver 0.2`](../prototyp/ver%200.2)** (Ownit HAT).

Softwarové rozhraní aktuálního HATu je v [software.md](software.md).

## Verze

| Verze | Forma | Základ | Cena dílů (1 / 100 ks) | Co je v repu |
|---|---|---|---:|---|
| **[`ver 0.2`](../prototyp/ver%200.2)** *(aktuální)* | **Ownit HAT** (65 × 30 mm) | RPi Zero W / Zero 2 W, W5500 Ethernet, OLED 128×32, 3× tlačítko, USB-C | **192 / 132 Kč** | KiCad 9 projekt, gerbery, JLC BOM/CPL, 3D model, rendery |
| **[`ver 0.1`](../prototyp/ver%200.1)** | **OwnitBox** (130 × 110 mm) | Radxa Zero 3W, 4× GbE switch (RTL8367RB), LCD 1,8″, USB-C PD, 2. Wi-Fi | **1 676 / 1 261 Kč** | 3D model (`.blend`, `.stl`), render, BOM |

## Aktuální verze — `ver 0.2` (Ownit HAT)

Kompaktní rozšiřující deska pro Raspberry Pi Zero W / Zero 2 W připravená k výrobě na JLCPCB.

<p align="center">
  <img src="../prototyp/ver%200.2/render.png" width="48%" alt="Ownit HAT v0.2">
  <img src="../prototyp/ver%200.2/render2.png" width="48%" alt="Ownit HAT v0.2 – detail">
</p>

- **Síť:** 10/100 Mb/s Ethernet přes SPI (`W5500` + RJ45 `HR911105A` s magnety)
- **Displej a ovládání:** 0,91″ OLED 128×32 (I2C, v patici), 3× tlačítko Omron 12×12, stavová + RGB LED
- **Napájení:** USB-C (5,1 kΩ CC, PTC pojistka 1 A, TVS ochrana, vlastní 3,3V LDO `AP2112K`)
- **Výrobní podklady:** kompletní schéma, 2vrstvá PCB, `ownithat-gerbers.zip`, BOM a CPL v [`prototyp/ver 0.2/pcb/`](../prototyp/ver%200.2/pcb)
- **Detailní rozpis dílů:** [`prototyp/ver 0.2/hat-komponenty.md`](../prototyp/ver%200.2/hat-komponenty.md)

3,3 V pro HAT řeší vlastní LDO. Rail 3V3 na Pi Zero W je na W5500 slabý (špička okolo 130 mA). HAT ID EEPROM je na desce osazená, identifikátor se do ní nahrává zvlášť.

## Předchozí koncept — `ver 0.1` (OwnitBox)

Samostatný výukový router/switch s Radxa Zero 3W, 4× GbE portem, konzolí RJ45, USB hubem, displejem a druhým rádiem.

<p align="center">
  <img src="../prototyp/ver%200.1/render.png" width="540" alt="OwnitBox v0.1">
</p>

- **Podklady:** 3D model a rozpis komponent s cenami v [`prototyp/ver 0.1/komponenty.md`](../prototyp/ver%200.1/komponenty.md).

## Soubory

```text
ownitbox/
├── README.md
├── app/                     # Ownit Box: Domov, Připojit se, Info (Expo)
├── docs/
│   ├── hardware.md          # tahle stránka
│   ├── software.md          # landing page a rozhraní HATu
│   └── ownit-design-book.pdf
└── prototyp/
    ├── ver 0.1/             # koncept samostatné desky (3D + BOM)
    └── ver 0.2/             # aktuální verze – RPi Zero HAT
        ├── hat-komponenty.md
        ├── ownithat.blend/stl
        └── pcb/             # KiCad 9, gerbery, JLC BOM/CPL
```

## Otevření a výroba

- **3D modely:** otevři `.blend` v Blenderu nebo `.stl` v libovolném 3D prohlížeči / sliceru.
- **PCB návrh:** otevři [`prototyp/ver 0.2/pcb/ownithat.kicad_pro`](../prototyp/ver%200.2/pcb/ownithat.kicad_pro) v **KiCadu 9**.
- **Výroba PCB:** nahraj `ownithat-gerbers.zip`, `ownithat-jlcpcb-bom.csv` a `ownithat-jlcpcb-cpl.csv` na JLCPCB.
