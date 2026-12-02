<p align="center">
  <img src=".others/circuit.gif" width="420" alt="Circuit traces">
</p>

<h1 align="center">OwnitBox</h1>

<p align="center">
  <strong>Výukový hardware pro studenty IT.</strong><br>
  PCB návrhy, 3D modely, gerbery a kusovníky (BOM) pro vlastní školní zařízení.
</p>

<p align="center">
  <img alt="Prototyp v0.2" src="https://img.shields.io/badge/prototyp-v0.2-orange?style=flat-square">
  <img alt="KiCad 9" src="https://img.shields.io/badge/KiCad-9-1f7bbf?style=flat-square&logo=kicad&logoColor=white">
  <img alt="Raspberry Pi Zero W / 2 W" src="https://img.shields.io/badge/RPi-Zero%20W%20%2F%202%20W-c51a4a?style=flat-square&logo=raspberrypi&logoColor=white">
  <img alt="Gerbers ready" src="https://img.shields.io/badge/gerbers-ready-2ea44f?style=flat-square">
</p>

---

> **Aktuální verze je vždy ta s nejvyšším číslem ve složce [`prototyp/`](prototyp).**  
> Momentálně je to **[`prototyp/ver 0.2`](prototyp/ver%200.2)** (Ownit HAT).

## O projektu

Děláme hardware, který pomůže studentům se lépe učit IT v praxi. V tomhle repozitáři najdeš návrhy PCB, 3D modely, rendery a rozpisy součástek jednotlivých verzí.

## Verze v repozitáři

| Verze | Forma | Základ | Cena dílů (1 / 100 ks) | Co je v repu |
|---|---|---|---:|---|
| **[`ver 0.2`](prototyp/ver%200.2)** *(aktuální)* | **Ownit HAT** (65 × 30 mm) | RPi Zero W / Zero 2 W, W5500 Ethernet, OLED 128×32, 3× tlačítko, USB-C | **192 / 132 Kč** | KiCad 9 projekt, gerbery, JLC BOM/CPL, 3D model, rendery |
| **[`ver 0.1`](prototyp/ver%200.1)** | **OwnitBox** (130 × 110 mm) | Radxa Zero 3W, 4× GbE switch (RTL8367RB), LCD 1,8″, USB-C PD, 2. Wi-Fi | **1 676 / 1 261 Kč** | 3D model (`.blend`, `.stl`), render, BOM |

---

## Aktuální verze — `ver 0.2` (Ownit HAT)

Kompaktní rozšiřující deska pro Raspberry Pi Zero W / Zero 2 W připravená k výrobě na JLCPCB.

<p align="center">
  <img src="prototyp/ver%200.2/render.png" width="48%" alt="Ownit HAT v0.2">
  <img src="prototyp/ver%200.2/render2.png" width="48%" alt="Ownit HAT v0.2 – detail">
</p>

- **Síť:** 10/100 Mb/s Ethernet přes SPI (`W5500` + RJ45 `HR911105A` s magnety)
- **Displej a ovládání:** 0,91″ OLED 128×32 (I2C, v patici), 3× tlačítko Omron 12×12, stavová + RGB LED
- **Napájení:** USB-C (5,1 kΩ CC, PTC pojistka 1 A, TVS ochrana, vlastní 3,3V LDO `AP2112K`)
- **Výrobní podklady:** kompletní schéma, 2vrstvá PCB, `ownithat-gerbers.zip`, BOM a CPL v [`prototyp/ver 0.2/pcb/`](prototyp/ver%200.2/pcb)
- **Detailní rozpis dílů:** [`prototyp/ver 0.2/hat-komponenty.md`](prototyp/ver%200.2/hat-komponenty.md)

---

## Předchozí koncept — `ver 0.1` (OwnitBox)

Koncept samostatného výukového routeru/switche s Radxa Zero 3W, 4× GbE portem, konzolí RJ45, USB hubem, displejem a druhým rádiem.

<p align="center">
  <img src="prototyp/ver%200.1/render.png" width="540" alt="OwnitBox v0.1">
</p>

- **Podklady:** 3D model a rozpis komponent s cenami v [`prototyp/ver 0.1/komponenty.md`](prototyp/ver%200.1/komponenty.md).

---

## Struktura repozitáře

```text
ownitbox/
├── .others/                   # Vizuály a animace pro README
└── prototyp/
    ├── ver 0.1/               # Koncept samostatné desky (3D + BOM)
    └── ver 0.2/               # Aktuální verze – RPi Zero HAT
        ├── hat-komponenty.md  # BOM, ceny a alternativy
        ├── ownithat.blend/stl # 3D model
        └── pcb/               # KiCad 9 projekt, gerbery, JLC BOM/CPL
```

## Rychlý start

- **3D modely:** otevři `.blend` v Blenderu nebo `.stl` v libovolném 3D prohlížeči / sliceru.
- **PCB návrh:** otevři [`prototyp/ver 0.2/pcb/ownithat.kicad_pro`](prototyp/ver%200.2/pcb/ownithat.kicad_pro) v **KiCadu 9**.
- **Výroba PCB:** nahraj `ownithat-gerbers.zip`, `ownithat-jlcpcb-bom.csv` a `ownithat-jlcpcb-cpl.csv` na JLCPCB.

<p align="center">
  <img src=".others/chip.gif" width="140" alt="Chip animation">
</p>
