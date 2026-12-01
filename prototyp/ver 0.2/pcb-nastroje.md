# PCB nástroje – KiCad + MCP pro agenta

Nainstalováno a otestováno 1. 12. 2026 na Debianu 13 (KDE/Wayland).

## Co je nainstalované

| Co | Verze | Kde | K čemu |
|---|---|---|---|
| **KiCad** | 9.0.2 (apt) | `/usr/bin/kicad` | GUI pro ruční práci: schéma, deska, 3D náhled |
| `kicad-cli` | 9.0.2 | `/usr/bin/kicad-cli` | bezobslužné exporty, DRC/ERC, gerbery |
| `pcbnew` (Python) | 9.0.2 | `python3 -c "import pcbnew"` | skriptování desky, přes tohle agent kreslí |
| **kicad-mcp** | git `main` (blwfish/kicad-mcp) | `~/Projects/kicad-mcp` | MCP server, 18 nástrojů pro agenta |
| FreeRouter | 2.2.3 | `~/freerouting.jar` | automatický routing desky |
| Java | 21 | `/usr/bin/java` | FreeRouter ho potřebuje |

MCP server je zaregistrovaný v `~/.config/opencode/opencode.json` pod jménem `kicad`:

```json
"kicad": {
  "type": "local",
  "command": ["/home/motrax/Projects/kicad-mcp/.venv/bin/kicad-mcp"],
  "environment": {
    "FREEROUTER_JAR": "/home/motrax/freerouting.jar",
    "KICAD_CLI_PATH": "/usr/bin/kicad-cli"
  },
  "enabled": true
}
```

## Jak se to používá

Agent má v OpenCode nástroje `kicad.*` – každý je router, řídí se parametrem `operation`:

| Nástroj | Co dělá |
|---|---|
| `schematic` | zakládání a editace schématu, symboly, spoje, labely, ERC |
| `pcb` | deska: vytvoření, obrys, pouzdra, sítě, zóny, silk |
| `library` | hledání symbolů a pouzder v KiCad knihovnách (nikdy nehádat názvy) |
| `estimate_board_size` | odhad velikosti desky před návrhem |
| `suggest_placement` | návrh rozmístění podle propojení |
| `autoroute` | FreeRouter – automatické protažení spojů |
| `audit` | kontrola překryvů, keepoutů, mezer, silkscreenu |
| `drc` | DRC/ERC a automatické opravy |
| `export` | gerbery + drill, BOM CSV, náhled desky |
| `panelize_pcb` | panelizace pro výrobu |
| `lcsc` | hledání dílů v LCSC/JLCPCB katalogu (viz omezení níže) |

Doporučený postup, který server sám vynucuje v instrukcích:

```
schéma → estimate_board_size → pcb(create, set_outline) → place footprints
→ přiřazení sítí → autoroute → audit(all) + drc(run) → export(gerbers)
```

## Ověřeno naostro

Testovací projekt v `/tmp/kicad-smoke` (lze smazat):

- `pcb create` + `set_outline` 65 × 30 mm → OK
- `place_footprint Package_QFP:LQFP-48_7x7mm_P0.5mm` (W5500) → OK, 48 padů
- `export gerbers` → 21 gerber souborů + `hat.drl` + ZIP (14 kB) → přesně to, co JLC chce
- `schematic add_component Device:R` + `save` + `validate` → OK
- `library search` (LQFP-48, RJ45) → OK, index knihoven se postavil

## Omezení a poznámky

- **LCSC hledání** (`lcsc` nástroj) při prvním použití chce potvrzení TOS a stáhne ~200 MB snapshot katalogu z projektu `yaqwsx/jlcparts`. Zatím **není potvrzené** – řekni, jestli to chceš zapnout (`lcsc(operation="accept_tos")`). Pro výběr dílů zatím stačí `hat-komponenty.md`.
- **THT součástky**: KiCad má pouzdra i pro through-hole, ale autorouter je řeší stejně jako SMD. Ruční pájení se v návrhu nijak nepozná.
- **Aktualizace MCP**: `cd ~/Projects/kicad-mcp && git pull && .venv/bin/pip install -e .`
- **Aktualizace KiCad**: `sudo apt install --only-upgrade kicad` (Debian 13 má 9.0.x; KiCad 10 je jen přes PPA/flatpak).
- MCP server má plný přístup k souborům a spouští kód KiCadu – je to nástroj pro jednoho uživatele na jeho stroji, ne na server.
- Dvě mutující volání nad stejnou deskou v jednom procesu server odmítne (ochrana proti rozbití souboru) – dělej je po sobě, ne paralelně.
