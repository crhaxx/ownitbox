# Ownit / Ownit Box — produkt

Propagační shrnutí a první návrh misí. Pro agenty: čerpat odtud při textu v appce, onboardingu, dokumentaci a návrhu lekcí.

## Co to je

**Ownitbox** — hands-on výuka IT, sítí a kyberbezpečnosti.

Ownit je vzdělávací systém, který spojuje mobilní a desktopovou aplikaci a fyzickou krabičku (Ownit Box). Cílem je prakticky učit technické věci díky méně čtení a více praxe. Místo spousty textu student řeší mise, simulace a reálné scénáře.

## Proč to existuje

Školy často učí IT bez racků, switchů a reálného cvičení. Firmy potřebují rychle ověřit znalosti nových lidí nebo je dobře zaučit. Cisco a podobné kurzy jsou často jen text a na konci je certifikát. Ownit cílí na zábavnější, profesionálnější a postupný systém od začátečníka až po experta.

## Jak to funguje

**Struktura:** Kurz → Modul → Lekce → Mise

**Každá lekce:** reálný problém → vizuální vysvětlení → „Zkus to“ → rychlá kontrola → odměna (XP / odznak)

**2 režimy:**

- **Bez boxu** — simulace v appce (topologie, terminál, drag & drop)
- **S boxem** — hands-on na reálném zařízení; appka sama ověří, jestli to student udělal správně

## Gamifikace

Styl hacker/engineer, ne maskoti.

Skill tree, XP, streaky, trouble tickets (zařízení se pokazí a student ho opraví), boss lekce, certifikáty, žebříčky (třída / škola / kraj).

## Pro koho

- Studenti gymplů i IT oborů
- Učitelé (přehled třídy, úkoly, export výsledků, RVP)
- Firmy (onboarding / testování znalostí)

## Byznys

HW s minimální marží (atraktivní cena do škol). Hlavním příjemem je licence aplikace, kterou hradí škola. Aplikace sama funguje jako kurz s laby; Ownit Box přidává fyzickou a praktickou výuku.

Chceme dostat praktickou výuku IT do škol, firem i k jednotlivcům, kteří k ní dosud neměli přístup.

## První scénáře / mise (návrh)

První sada ukázkových misí. Později přibudou další a složitější.

| Mise | Cíl |
|---|---|
| **SSH server** | Připojit se jménem a heslem, nahrát veřejný klíč pro daného uživatele, ověřit přihlášení privátním klíčem. |
| **Statistiky** | Vytvořit statistiku vytížení přes `vmstat` a stáhnout ji k sobě přes SSH. |
| **Otevřené porty** | Na cíli je v rozsahu 20000–22000 otevřených 5 portů; zjistit, co na nich asi běží. |
| **Kdo změnil konfiguraci** | V konfiguračním souboru služby došlo ke změně; zjistit, kdo ji provedl. Mini-forenzika — připravit auditní stopy. |
| **Nalezení duplicitních souborů** | V adresářové struktuře desítky souborů s cca 5 duplicitami; najít je. |
