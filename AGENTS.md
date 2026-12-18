# Ownit Box — instrukce pro agenty

Tyto instrukce platí pro všechny agenty v repozitáři: Cursor, Claude Code, Codex, Antigravity, Copilot i další.

## Commity

Každý commit má tento tvar:

```
typ(část): věta, která pojmenuje výsledek změny

- Co se změnilo a v kterých souborech.
- Jak se to chová teď a co bylo jinak předtím, když na tom záleží.
- Proč se to měnilo a na co má navazující agent dát pozor.
```

Zprávu piš česky. Typ a část systému nech v tomto tvaru, ať jdou commity filtrovat. První řádek má sám o sobě dávat smysl. Tělo s odrážkami je povinné, jakmile se mění chování, vzhled, hardware, dokumentace nebo víc než jeden soubor.

Piš ho pro dalšího agenta. Z odrážek musí jít poznat soubory, nové chování a důvod, bez rekonstrukce z diffu.

### Typ

| Typ | Kdy |
|---|---|
| feat | nová funkce nebo obrazovka |
| fix | oprava chyby |
| docs | jen dokumentace |
| refactor | stejné chování, jiná struktura |
| style | vzhled nebo formátování bez změny chování |
| perf | výkon |
| test | testy |
| build | build, závislosti, konfigurace nástrojů |
| chore | údržba, která nesedí výš |

### Část systému

Použij existující název. Nový založ jen když žádný nesedí, a pak se ho drž.

| Část | Co do ní patří |
|---|---|
| app-home | záložka Domov, `app/src/app/(tabs)/index.tsx` |
| app-connect | záložka Připojit se, `app/src/app/(tabs)/connect.tsx` |
| app-info | záložka Info, `app/src/app/(tabs)/info.tsx` |
| app-theme | barvy, písmo, spacing, `app/src/theme/` |
| app | sdílené věci aplikace: layout, komponenty, závislosti, `app.json` |
| docs | `docs/` a `README.md` |
| hat | HAT ver 0.2: schéma, deska, gerbery, kusovník |
| repo | kořen repozitáře a pravidla pro agenty |

### Příklad

```
feat(app-home): Úvodní stránka drží hierarchii z design booku

- V `app/src/app/(tabs)/index.tsx` je nadpis, podnadpis a logo ve velikostech z `app/src/theme/type.ts`.
- Barvy jdou z `app/src/theme/colors.ts`, žádná barva není zapsaná přímo v obrazovce.
- Záložky Připojit se a Info se neměnily.
- Navazující úprava má sahat na tokeny v `app/src/theme/`, ne na jednorázové styly v obrazovce.
```

### Co do zprávy nepatří

- `update`, `wip`, `fix stuff` nebo samotný název souboru.
- Shrnutí, ze kterého nejde poznat výsledek.
- Tajné klíče, hesla a obsah `.env`.
