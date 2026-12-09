# Bare PCB — PCBWay vs JLCPCB vs EU fabs (Praha, CZ)

**Captured:** 2026-12-02, 00:48–01:02 CET (live sessions)
**Board:** 65.1 × 36.1 mm (Gerber Edge.Cuts is 65.000 × 36.000 mm), 2 layers, 1.6 mm FR4, 1 oz Cu, green mask, white silk, HASL, 0.15 mm trace / 0.45-0.2 mm via
**Orders placed:** none. No login, no address, no personal data. PCBWay was quoted by dimensions only; AISLER received `ownithat.kicad_pcb` (design file, anonymous project) because that is the only way their calculator prices a board.
**FX used:** USD/CZK **22.332** (ECB via frankfurter, 2026-12-01; task rate 22.33), EUR/USD **1.0907** (same source) → €1 = CZK 24.36

---

## 1. Summary table

| Vendor | Qty | Board price | Setup | Shipping method & cost | Transit | VAT / customs | Landed total USD | Landed total CZK @ 22.33 |
|---|---|---|---|---|---|---|---|---|
| **JLCPCB** (ref.) | 5 | $4.00 | $0.00 | Global Standard Direct Line **$1.50** | 10–12 bd | +21% CZ VAT $1.16 · €3 duty $3.27 · €2 UHF $2.18 | **$12.11** | **270** |
| **PCBWay** | 5 | $5.00 | $0.00 | Global Direct Shipping **$4.53** | 6–10 bd | +21% CZ VAT $2.00 · €3 duty $3.27 · €2 UHF $2.18 | **$16.98** | **379** |
| **PCBWay** | 10 | $5.00 | $0.00 | Global Direct Shipping **$4.92** | 6–10 bd | +21% CZ VAT $2.08 · €3 duty $3.27 · €2 UHF $2.18 | **$17.46** | **390** |
| **JLCPCB** (ref.) | 10 | $5.00 | $0.00 | Global Standard Direct Line **$1.50** | 10–12 bd | +21% CZ VAT $1.37 · €3 duty $3.27 · €2 UHF $2.18 | **$13.32** | **297** |
| **AISLER** (DE) | 3 (min) | €20.81 net | incl. €14 job fee | DHL Warenpost **€0.00** (untracked) | 4–14 bd | 21% CZ VAT €4.37 · **no duty, no UHF** | **$27.46** | **613** |
| **AISLER** (DE) | 6 | €27.62 net | incl. | DHL Warenpost **€0.00** | 4–14 bd | 21% CZ VAT €5.80 · no duty/UHF | **$36.45** | **814** |
| **Eurocircuits** (BE) | 5 | €67.25 net | €0 | Express transport **€6.57** | 3 wd prod + ship | 21% CZ VAT €15.50 · **no duty, no UHF** | **$97.42** | **2 176** |
| **Eurocircuits** (BE) | 10 | €88.20 net | €0 | Express transport **€6.57** *(assumed same)* | 5 wd prod + ship | 21% CZ VAT €19.90 · no duty/UHF | **$125.07** | **2 793** |

VAT/customs column = what is **added on top** of board+shipping. EU rows have no import charges at all.

## 2. Per-board price

| Option | Qty | USD/board | CZK/board |
|---|---|---|---|
| JLCPCB Global Standard | 5 | $2.42 | 54 |
| JLCPCB Global Standard | 10 | $1.33 | 30 |
| **PCBWay Global Direct** | 5 | **$3.40** | **76** |
| **PCBWay Global Direct** | 10 | **$1.75** | **39** |
| AISLER ENIG Budget | 3 | $9.15 | 204 |
| AISLER ENIG Budget | 6 | $6.08 | 136 |
| Eurocircuits PCB proto | 5 | $19.48 | 435 |
| Eurocircuits PCB proto | 10 | $12.51 | 279 |

---

## 3. PCBWay — itemized (pcbway.com/orderonline.aspx, live calculator)

Configuration actually entered: 65.1 × 36.1 mm · Qty 5 · 2 Layers · FR-4 · 1.6 mm · 6/6 mil (0.15 mm) · 0.2 mm min hole · Green mask · White silk · **HASL lead-free** · Tented vias · 1 oz Cu · Single PCB · Build 24 h.

> HASL lead-free costs the same as HASL-with-lead on 2 layers at PCBWay — both give **PCB Cost $5.00**, verified by toggling and re-calculating.

| Line item | Amount |
|---|---|
| PCB fabrication, 5 pcs (65.1 × 36.1 mm, 2L) | **$5.00** |
| Engineering / tooling / setup fee | **$0.00** (none — included in the $5 prototype price) |
| Electrical test (flying probe), 24 h build | $0.00 |
| Options used (0.2 mm hole, 1 oz Cu, green/white, HASL LF) | $0.00 surcharge |
| **Goods subtotal** | **$5.00** |

### All shipping options to Czech Republic (their /Order/CalcShip API, cid=48, 0.04 kg)

The on-page table kept showing stale US prices after the country switch; these numbers come from PCBWay's own shipping-quote endpoint for CZ and match the recalculated price panel.

| Method | Incoterm / mode | Cost | Transit |
|---|---|---|---|
| **Global Direct Shipping** | FCA (postal) | **$4.53** | 6–10 business days |
| Global Standard Shipping | FCA (postal) | $4.90 | 10–14 bd |
| China Post | FCA | $7.03 | 20–72 bd |
| PostNL International Mail | FCA | $8.11 | 10–22 bd |
| FedEx-FICP | FCA | $25.70 | 4–6 bd |
| FedEx-FICP **(IOSS)** | IOSS (VAT prepaid) | $25.70 | 4–6 bd |
| DHL | FCA | $29.58 | 3–5 bd |
| DHL **(DTP = DDP)** | DDP (duty+tax prepaid) | $29.58 | 3–5 bd |
| DHL **(IOSS)** | IOSS (VAT prepaid) | $29.58 | 3–5 bd |
| FedEx-IP | FCA | $30.60 | 4–6 bd |
| FedEx-IP **(IOSS)** | IOSS | $30.60 | 4–6 bd |
| EMS | FCA | $32.10 | 14–34 bd |
| UPS from France (EU warehouse) | FCA | $69.48 | 4–7 bd |

**Panel result for the cheapest config:** `PCB Cost $5.00 · Shipping $4.53 · Total $9.53` + banner *"Notice: Customs duties and VAT are not included!"*

### VAT / customs handling at PCBWay

- Prices are **ex-VAT**; PCBWay is IOSS-registered and, if you pick an IOSS/DDP method, collects **21% CZ VAT at order confirmation** (the quote page shows shipping only — "VAT is calculated when order is confirmed").
- PCBWay's own 2026 article confirms: IOSS sellers are **not** exempt from the new €3 duty — IOSS covers VAT only.
- At $4.53 shipping, the IOSS/DDP routes cost $26–31 in freight alone and are **3–6× worse** than self-clearing on Global Direct. Not worth it for a $5 board.

**Landed (Global Direct, self-cleared):** 5.00 + 4.53 = $9.53 → +21% VAT $2.00 → **$11.53** → + €3 duty $3.27 + €2 UHF $2.18 = **$16.98 ≈ 379 CZK**.
10 pcs: 5.00 + 4.92 = $9.92 → $12.00 → **$17.46 ≈ 390 CZK**. ETA door-to-door ≈ 2.5–3 weeks.

---

## 4. AISLER — itemized (aisler.net, real upload of `ownithat.kicad_pcb`)

Minimum quantity **3**, sold in multiples of 3. No 5-pc option.

| Line item | Amount |
|---|---|
| Beautiful Boards, 2L 1.6 mm, **ENIG** (HASL greyed out — see below) | €20.81 net for 3 |
| = Job fee €14.00 + ≈23.5 cm² × €0.097/cm² × 3 | (increments: +€6.81 per 3 pcs) |
| Setup / tooling | €0 (inside the job fee) |
| Shipping to CZ, DHL Warenpost / Großbrief | **€0.00** — "standard shipping is always included, free" (untracked, uninsured) |
| VAT | **21% CZ** at address entry → €4.37 |
| Customs / duty / UHF | **none** (intra-EU, manufactured in DE) |
| **Landed** | **€25.18 = $27.46 ≈ 613 CZK** |

- The checkout showed **19% VAT (€24.76)** at the anonymous stage. Aisler is a B.V. selling cross-border; with a Czech delivery address the OSS rule applies → **21%**. Budget €25.18.
- Quantity ladder (net): 3 → €20.81 · 6 → €27.62 · 9 → €34.44 · 12 → €41.25.
- **Why ENIG:** this board is 0.15 mm trace / 0.2 mm via. AISLER's cheap 2-layer **HASL** product requires **200 µm trace and 0.25 mm via minimum**, so their engine disables HASL and prices the ENIG product instead. Even the ENIG rules list **0.25 mm min via drill** — the 0.2 mm vias are below that, so expect a DFM question or via upsize at order review.
- Dispatch estimate shown: **Tue 15 Dec 2026** (budget service), then 4–14 bd Warenpost to CZ.

---

## 5. Eurocircuits — itemized (be.eurocircuits.com configurator, CZ selected)

5 pcs on 65.1 × 36.1 mm / 2 layers automatically fell to the **PCB proto** service (STANDARD pool was not cheaper at qty 5; pool only wins from ~10 pcs).

| Line item | Amount |
|---|---|
| PCB, 5 pcs, 3 working days, 2L, 1.55 mm pool thickness | €67.25 net (€13.45/pc) |
| Setup / tooling | €0 (no tooling charges) |
| Express transport to Czechia | €6.57 net |
| **Net total** | **€73.82** |
| VAT 21% (their calculator applies CZ 21%) | €15.50 |
| **Gross total** | **€89.32 = $97.42 ≈ 2 176 CZK** |
| Customs / duty / UHF | none (EU) |

10 pcs: €8.82/pc → €88.20 net + €6.57 transport → €94.77 net → **€114.67 gross ≈ $125.07 ≈ 2 793 CZK** (transport assumed unchanged).
Ship date shown: 07-12-2026 with 3 wd production.

---

## 6. How the landed totals were computed

Non-EU (PCBWay, JLCPCB), B2C, rules in force 2026-12:
`landed = (goods + shipping) × 1.21 + €3 duty + €2 UHF`
(€5 = $5.45 at 1.0907; one HS line, so one €3 + one €2.)

EU (AISLER, Eurocircuits): `landed = (goods + shipping) × 1.21`, no duty/UHF, no clearance.

---

## 7. Verdict

> **Cheapest landed = JLCPCB, 5 pcs, $12.11 ≈ 270 CZK ($2.42/board)** via Global Standard Direct Line — PCBWay is **$16.98 ≈ 379 CZK**, i.e. **+40%**, almost entirely because PCBWay's cheapest CZ freight is $4.53 vs JLCPCB's $1.50.
>
> Among the fabs quoted live here (PCBWay + EU), **PCBWay wins by a wide margin**: it is 1.6× cheaper than AISLER and 5.7× cheaper than Eurocircuits for 5 boards.

For 10 pcs the ranking does not change: JLCPCB $13.32 (297 CZK) < PCBWay $17.46 (390 CZK) ≪ AISLER 9 pcs $45.45 (1 015 CZK) < Eurocircuits $125.07 (2 793 CZK).

**Practical read:** at these quantities the board itself is $4–5; freight and the €5 of EU flat charges are 55–75% of the landed price. If you can wait 2–3 weeks and self-clear, both Chinese fabs are ~CZK 40/board at qty 10. EU fabs only make sense if you need it in days, need no customs paperwork, or need EU provenance — and then AISLER (€25 for 3) is the sane EU choice, not Eurocircuits.

---

## 8. Caveats

1. **No Gerber uploaded to PCBWay** — price derived from manually entered 65.1 × 36.1 mm and standard options. PCBWay's panel says *"Final price is subject to our review"*; DFM could still add a charge (unlikely at these specs: 0.15 mm trace and 0.2 mm hole are inside their standard 2-layer capability).
2. **Dimension:** Gerbers measure 65.000 × 36.000 mm; the quote used 65.1 × 36.1 per the brief. No price effect — both sit inside the 100 × 100 mm prototype bracket.
3. **PCBWay UI bug:** after switching country to CZ the shipping table kept rendering US prices ($6.67 / 6–12 bd for Global Direct). The authoritative CZ numbers were pulled from PCBWay's own `/Order/CalcShip` and `/Order/GetShipTypeIncludePrice` endpoints with `cid=48`; the price panel then showed $4.53 and $9.53.
4. **Not included: carrier clearance fees.** PCBWay's own 2026 EU article warns that "additional customs clearance handling fees may also apply… generally around €15 per shipment" for couriers. Postal Global Direct is usually cleared by Czech Post for ~CZK 100–150. This can add CZK 100–400 per parcel on top of the €2 UHF and is the single biggest uncertainty in the non-EU landed totals.
5. **JLCPCB figures are from the parallel quote** (`cena-jlcpcb-pcb.md`, 2026-12-02 00:28–00:37) and use the same EU-charge model for comparability. JLCPCB states its Global Standard line **pre-collects the UHF**; if so its landed total drops to ≈**$9.93 (222 CZK)**. Its $1.50 freight is a struck-through promo (list $5.72) and can revert.
6. **AISLER:** 0.2 mm vias are below their published 0.25 mm minimum via drill — the quote is real but conditional on DFM. 19% vs 21% VAT depends on the address entered; €25.18 assumes the correct CZ 21%. Free shipping is untracked and uninsured.
7. **Eurocircuits:** 1.55 mm pool thickness is their standard (they market it as 1.6 mm class); confirm 1.6 mm in the buildup editor if it matters. Shipping cost came from the summary page with Czechia pre-selected (+420), not from a logged-in account.
8. All prices are **prototype/promo pricing** captured in a ~15-minute window on 2026-12-02 around 01:00 CET and can move with copper, FX and freight surcharges.
9. **PCBWay new-account coupon:** the site banners "$5.00 Coupon" for new users. If it applies to a $5 order (conditions not verified — PCBWay coupons often carry a minimum order value), the board would be free and PCBWay landed would drop to ≈**$10.93 / 244 CZK**, beating JLCPCB. Worth checking at signup before ordering.
