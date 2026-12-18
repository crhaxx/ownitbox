<h1 align="center">Ownit Box</h1>

<p align="center">
  <strong>Výukový systém pro sítě a kyberbezpečnost.</strong><br>
  Mobilní úvodní stránka a podklady k vlastnímu školnímu zařízení.
</p>

<p align="center">
  <img alt="Prototyp v0.2" src="https://img.shields.io/badge/prototyp-v0.2-orange?style=flat-square">
  <img alt="KiCad 9" src="https://img.shields.io/badge/KiCad-9-1f7bbf?style=flat-square&logo=kicad&logoColor=white">
  <img alt="Raspberry Pi Zero W / 2 W" src="https://img.shields.io/badge/RPi-Zero%20W%20%2F%202%20W-c51a4a?style=flat-square&logo=raspberrypi&logoColor=white">
  <img alt="Gerbers ready" src="https://img.shields.io/badge/gerbers-ready-2ea44f?style=flat-square">
</p>

---

Aktuální hardware je **[Ownit HAT ver 0.2](prototyp/ver%200.2)**: rozšiřující deska 65 × 30 mm na Raspberry Pi Zero W / Zero 2 W. Má Ethernet 10/100, malý OLED, tři tlačítka a napájení z USB-C.

Starší **[ver 0.1](prototyp/ver%200.1)** je koncept samostatného výukového routeru/switche.

Mobilní aplikace ve složce [`app/`](app) má po onboardingu tři záložky: Domov, Připojit se a Info. Domov je landing podle design booku.

```bash
cd app && npx expo start
```

## Dokumentace

| | O čem to je |
|---|---|
| **[Produkt](docs/product.md)** | Vize Ownit, cílové skupiny, byznys a první scénáře misí |
| **[Hardware](docs/hardware.md)** | Verze desek, součástky, 3D modely, KiCad a podklady pro výrobu |
| **[Software](docs/software.md)** | Aplikace se záložkami a rozhraní HATu ver 0.2 |
| **[Design book](docs/ownit-design-book.pdf)** | Vizuální identita: logo, barvy, písmo a tón |

Detailní kusovníky zůstávají u jednotlivých verzí: [`ver 0.2`](prototyp/ver%200.2/hat-komponenty.md) a [`ver 0.1`](prototyp/ver%200.1/komponenty.md).
