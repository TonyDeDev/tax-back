# Hand-Calculated Tax Test Scenarios

A printable workbook of real-life Canadian investment tax cases.
Every expected figure is worked by hand from CRA rules and published rates, not from Snap Tax Back's code.
An accountant checks each worksheet, then a tester enters the same transactions in the app and records what it shows.
A mismatch is either an app bug, a mistake in this workbook, or a known limit of the app.

This is a test aid, not tax advice.

## How to Use

1. Print this file (or open it side by side with the app).
2. **Accountant pass:** rework each "Hand calculation" on paper, then tick and initial the "Accountant check" line.
   Correct any figure in this file before the app pass, so the app is measured against reviewed numbers.
3. **App pass:** enter the inputs, read the app's figures, and write them in "App result".
4. Mark Pass or Fail, and copy the outcome to the [Results Summary](#results-summary).

Conventions:

- All accounts are non-registered and all amounts are CAD, unless the worksheet says otherwise.
- Dates are trade dates; the settlement date is shown where it matters.
  Canadian and U.S. equities have settled T+1 since May 27, 2024.
- On paper, each step is rounded to the cent.
  The app keeps full precision and rounds only for display, so a difference of up to $0.01 still counts as a pass.
- "Federal only" means the figure ignores provincial tax unless the worksheet asks for a province.
- **Support** tags the app's scope:
  - **Supported**: the app claims to handle the case; any mismatch is a finding.
  - **Partial**: the app handles part of it; the worksheet says which part to compare.
  - **Not supported**: real life needs it, the app does not do it; record what the app shows and whether it misleads.

## Reference Rates

Each rate below comes from CRA or Finance Canada publications.
The accountant should confirm them against the current CRA pages before signing off.

| Item | Value | Source |
|---|---|---|
| Capital gains inclusion rate | 50% for every year 2019 to 2026 | ITA s.38; the proposed 2/3 rate (from June 25, 2024) was cancelled on March 21, 2025 |
| Eligible dividend gross-up | 38% | ITA s.82(1)(b)(ii) |
| Eligible dividend federal credit | 15.0198% of the grossed-up amount | ITA s.121 |
| Non-eligible dividend gross-up | 15% (2019 and later) | ITA s.82(1)(b)(i) |
| Non-eligible dividend federal credit | 9.0301% of the grossed-up amount (2019 and later) | ITA s.121 |
| Ontario dividend credit, eligible | 10% of the grossed-up amount | Ontario Taxation Act; ON428 |
| Ontario dividend credit, non-eligible | 2.9863% of the grossed-up amount (2020 and later) | ON428 |
| Superficial loss window | 30 calendar days before to 30 calendar days after the disposition (settlement) date | ITA s.54 "superficial loss" |
| Net capital loss | Carry back 3 years, carry forward indefinitely | ITA s.111(1)(b); form T1A |
| TFSA annual limit | 2009-2012 $5,000; 2013-2014 $5,500; 2015 $10,000; 2016-2018 $5,500; 2019-2022 $6,000; 2023 $6,500; 2024-2026 $7,000 | CRA TFSA dollar limits |
| TFSA cumulative room since 2009 (eligible every year) | $109,000 for 2026 | CRA |
| RRSP dollar limit | 2024 $31,560; 2025 $32,490; 2026 $33,810 | CRA MP, DB, RRSP, DPSP, ALDA, TFSA limits |
| RRSP earned income rate | 18% of prior-year earned income | ITA s.146(1) "RRSP dollar limit" |
| RRSP over-contribution allowance | $2,000 | ITA s.204.2(1.1) |
| RRSP deadline | 60th day of the next year; moved to the next business day when it falls on a weekend | ITA s.146(5); CRA deadline notices (2024: March 3, 2025; 2025: March 2, 2026) |
| FHSA | $8,000 a year; carryforward up to $8,000; $40,000 lifetime | ITA s.146.6 |
| Excess contribution tax (TFSA, RRSP, FHSA) | 1% per month on the highest excess in the month | ITA s.207.02, s.204.1, s.207.021 |

---

## A. ACB and Capital Gains

### A-01 Single buy and sell with commissions

Support: Supported | Tax year: 2025 | Rule: gain = proceeds - ACB - outlays (ITA s.40(1))

| # | Date | Action | Qty | Price | Fee |
|---|---|---|---|---|---|
| 1 | 2025-03-03 | Buy ABC | 100 | 25.00 | 9.99 |
| 2 | 2025-08-11 | Sell ABC | 100 | 31.50 | 9.99 |

Hand calculation

1. ACB = 100 x 25.00 + 9.99 = 2,509.99
2. Proceeds = 100 x 31.50 = 3,150.00; outlays 9.99
3. Gain = 3,150.00 - 2,509.99 - 9.99 = 630.02
4. Taxable capital gain = 630.02 x 50% = 315.01

**Expected:** Schedule 3 proceeds 3,150.00, gain 630.02, line 12700 315.01.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-02 Average cost over three buys, sold at a loss

Support: Supported | Tax year: 2025 | Rule: identical properties are averaged (ITA s.47)

| # | Date | Action | Qty | Price | Fee |
|---|---|---|---|---|---|
| 1 | 2025-01-10 | Buy DEF | 50 | 40.00 | 4.95 |
| 2 | 2025-02-14 | Buy DEF | 30 | 45.00 | 4.95 |
| 3 | 2025-03-20 | Buy DEF | 20 | 38.00 | 4.95 |
| 4 | 2025-06-02 | Sell DEF (settles 06-03) | 100 | 39.00 | 4.95 |

Hand calculation

1. ACB = 2,004.95 + 1,354.95 + 764.95 = 4,124.85 for 100 shares (41.2485 per share)
2. Proceeds 3,900.00; outlays 4.95
3. Loss = 3,900.00 - 4,124.85 - 4.95 = -229.80
4. No purchase in the window (May 4 to July 3), so the loss is allowed.
5. Allowable capital loss = -114.90; line 12700 is 0 and 114.90 becomes a net capital loss.

**Expected:** gain -229.80, line 12700 0.00, net capital loss 114.90.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-03 Partial sell after two buys

Support: Supported | Tax year: 2025 | Rule: ITA s.47

| # | Date | Action | Qty | Price | Fee |
|---|---|---|---|---|---|
| 1 | 2025-02-03 | Buy GHI | 100 | 20.00 | 9.99 |
| 2 | 2025-05-12 | Buy GHI | 50 | 26.00 | 9.99 |
| 3 | 2025-09-15 | Sell GHI | 60 | 30.00 | 9.99 |

Hand calculation

1. Pool ACB = 2,009.99 + 1,309.99 = 3,319.98 for 150 shares (22.1332 per share)
2. ACB of shares sold = 3,319.98 x 60 / 150 = 1,327.99
3. Proceeds 1,800.00; outlays 9.99
4. Gain = 1,800.00 - 1,327.99 - 9.99 = 462.02
5. Taxable = 231.01
6. ACB left = 3,319.98 - 1,327.99 = 1,991.99 for 90 shares

**Expected:** gain 462.02, line 12700 231.01, position 90 shares with ACB 1,991.99.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-04 Same stock at two brokers

Support: Supported | Tax year: 2025 | Rule: the average covers every non-registered account the taxpayer owns, not each broker

| # | Date | Account | Action | Qty | Price | Fee |
|---|---|---|---|---|---|---|
| 1 | 2025-02-03 | Broker A | Buy ENB | 200 | 48.00 | 9.99 |
| 2 | 2025-04-07 | Broker B | Buy ENB | 100 | 54.00 | 6.95 |
| 3 | 2025-10-06 | Broker A | Sell ENB | 150 | 57.00 | 9.99 |

Hand calculation

1. Pool ACB = 9,609.99 + 5,406.95 = 15,016.94 for 300 shares (50.0565 per share)
2. ACB of shares sold = 15,016.94 x 150 / 300 = 7,508.47
3. Gain = 8,550.00 - 7,508.47 - 9.99 = 1,031.54
4. Taxable = 515.77
5. The common mistake (Broker A's T5008 cost alone, 48.05 per share) gives a gain of 1,332.52, which overstates it by 300.98.

**Expected:** gain 1,031.54, line 12700 515.77, position 150 shares with ACB 7,508.47.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-05 U.S. stock with a different exchange rate on each date

Support: Supported | Tax year: 2025 | Rule: convert each amount at the Bank of Canada rate for the day of that transaction (ITA s.261(2))

| # | Date | Action | Qty | Price (USD) | Fee (USD) | USD/CAD |
|---|---|---|---|---|---|---|
| 1 | 2025-02-10 | Buy AAPL | 50 | 180.00 | 4.95 | 1.4300 |
| 2 | 2025-09-15 | Sell AAPL | 50 | 210.00 | 4.95 | 1.3800 |

Hand calculation

1. ACB = (9,000.00 + 4.95) x 1.43 = 12,877.08
2. Proceeds = 10,500.00 x 1.38 = 14,490.00
3. Outlays = 4.95 x 1.38 = 6.83
4. Gain = 14,490.00 - 12,877.08 - 6.83 = 1,606.09
5. Taxable = 803.05
6. Check: the USD gain is US$1,490.10; converting it at one rate would be wrong, since the rate fell between the buy and the sale.

**Expected:** proceeds 14,490.00, ACB 12,877.08, gain 1,606.09, line 12700 803.05.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-06 A sale over year end: settlement decides the year

Support: Supported for gains; Partial for the sale preview | Rule: a disposition happens on the settlement date (CRA guidance on T5008 and year-end trades)

| # | Date | Action | Qty | Price | Fee |
|---|---|---|---|---|---|
| 1 | 2025-06-02 | Buy JKL | 100 | 10.00 | 0 |
| 2 | 2025-06-02 | Buy MNO | 100 | 10.00 | 0 |
| 3 | 2025-12-30 (Tue) | Sell JKL, settles 2025-12-31 | 100 | 12.00 | 0 |
| 4 | 2025-12-31 (Wed) | Sell MNO, settles 2026-01-02 (Jan 1 is a holiday) | 100 | 12.00 | 0 |

Hand calculation

1. JKL gain = 1,200.00 - 1,000.00 = 200.00, reported for 2025.
2. MNO gain = 200.00, reported for 2026 even though it was traded in 2025.

**Expected:** 2025 net gain 200.00 (taxable 100.00); 2026 net gain 200.00 (taxable 100.00).
Also check the sale preview on December 31: it should say settlement is January 2, 2026.
The app skips weekends but not holidays, so it may show January 1; record what it shows.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-07 Stock split

Support: Supported | Tax year: 2025 | Rule: a split changes the share count, not the total ACB

| # | Date | Action | Qty | Price | Fee |
|---|---|---|---|---|---|
| 1 | 2025-01-15 | Buy PQR | 100 | 120.00 | 0 |
| 2 | 2025-06-10 | 3-for-1 split | -> 300 | | |
| 3 | 2025-11-03 | Sell PQR | 90 | 45.00 | 0 |

Hand calculation

1. ACB 12,000.00; after the split 300 shares at 40.00
2. ACB of shares sold = 12,000.00 x 90 / 300 = 3,600.00
3. Gain = 4,050.00 - 3,600.00 = 450.00; taxable 225.00
4. Left: 210 shares, ACB 8,400.00

**Expected:** gain 450.00, line 12700 225.00, position 210 shares with ACB 8,400.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-08 Return of capital from an ETF (T3 box 42)

Support: Supported | Tax years: 2025 and 2026 | Rule: return of capital lowers ACB (ITA s.53(2)(h))

| # | Date | Action | Qty | Price / Amount |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy REIT | 1,000 | 20.00 |
| 2 | 2025-12-31 | Return of capital for 2025 (T3 box 42) | | 600.00 |
| 3 | 2026-03-02 | Sell REIT | 400 | 21.00 |

Hand calculation

1. ACB 20,000.00 - 600.00 = 19,400.00 (19.40 per unit)
2. ACB of units sold = 19,400.00 x 400 / 1,000 = 7,760.00
3. Gain = 8,400.00 - 7,760.00 = 640.00 (2026), taxable 320.00
4. Left: 600 units, ACB 11,640.00
5. Real-life note: the T3 arrives in late March, so the 2025 ACB is often wrong until then.

**Expected:** no 2025 gain; 2026 gain 640.00, line 12700 320.00; position 600 units with ACB 11,640.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-09 Return of capital that drives ACB below zero

Support: Supported | Tax years: 2024 to 2026 | Rule: a negative ACB is a gain right away and ACB resets to 0 (ITA s.40(3))

| # | Date | Action | Qty | Price / Amount |
|---|---|---|---|---|
| 1 | 2024-03-01 | Buy STU | 100 | 5.00 |
| 2 | 2024-12-31 | Return of capital | | 300.00 |
| 3 | 2025-12-31 | Return of capital | | 350.00 |
| 4 | 2026-04-06 | Sell STU | 100 | 6.00 |

Hand calculation

1. 2024: ACB 500.00 - 300.00 = 200.00
2. 2025: 200.00 - 350.00 = -150.00, so a deemed gain of 150.00 (taxable 75.00); ACB becomes 0
3. 2026: gain = 600.00 - 0 = 600.00 (taxable 300.00)

**Expected:** 2024 no gain; 2025 gain 150.00 (line 12700 75.00); 2026 gain 600.00 (line 12700 300.00).

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### A-10 Running average: buy again after a partial sale

Support: Supported | Tax year: 2025 | Rule: ITA s.47; the average is recalculated after each purchase

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy VWX | 100 | 10.00 |
| 2 | 2025-03-03 | Sell VWX | 50 | 12.00 |
| 3 | 2025-05-05 | Buy VWX | 50 | 14.00 |
| 4 | 2025-09-08 | Sell VWX | 100 | 13.00 |

Hand calculation

1. Sale 1: ACB 1,000.00 x 50 / 100 = 500.00; gain 600.00 - 500.00 = 100.00
2. Pool after the buy = 500.00 + 700.00 = 1,200.00 for 100 shares (12.00)
3. Sale 2: gain 1,300.00 - 1,200.00 = 100.00
4. Net 200.00, taxable 100.00
5. FIFO, a common mistake, would give 100.00 + 150.00 = 250.00.

**Expected:** net gain 200.00, line 12700 100.00, no shares left.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## B. Superficial Losses

The loss is denied when the taxpayer (or an affiliated person) buys identical property from 30 days before to 30 days after the sale, and still holds it 30 days after.
The denied amount is added to the ACB of the replacement shares.
The window is counted from the settlement date.

### B-01 Full denial, then a gain later in the year

Support: Supported | Tax year: 2025 | Rule: ITA s.40(2)(g)(i), s.53(1)(f)

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-03-03 | Buy SHOP | 100 | 150.00 |
| 2 | 2025-04-14 | Sell SHOP (settles 04-15) | 100 | 120.00 |
| 3 | 2025-04-28 | Buy SHOP (settles 04-29) | 100 | 118.00 |
| 4 | 2025-10-01 | Sell SHOP | 100 | 160.00 |

Hand calculation

1. Window: 2025-03-16 to 2025-05-15. The March 3 buy is before it; the April 28 buy is inside it, and all 100 are still held on May 15.
2. Loss = 12,000.00 - 15,000.00 = -3,000.00, all denied, so the allowed loss is 0.
3. Replacement ACB = 11,800.00 + 3,000.00 = 14,800.00
4. October sale: gain = 16,000.00 - 14,800.00 = 1,200.00
5. 2025 net gain 1,200.00, taxable 600.00

**Expected:** denied loss 3,000.00; 2025 net gain 1,200.00, line 12700 600.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-02 Partial denial: fewer shares bought back

Support: Supported | Tax year: 2025 | Rule: denied = loss x (least of sold, bought, held at window end) / sold

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy BCE | 300 | 50.00 |
| 2 | 2025-05-05 | Sell BCE (settles 05-06) | 300 | 40.00 |
| 3 | 2025-05-20 | Buy BCE | 100 | 41.00 |

Hand calculation

1. Loss = 12,000.00 - 15,000.00 = -3,000.00
2. Least of (300 sold, 100 bought, 100 held on June 5) = 100
3. Denied = 3,000.00 x 100 / 300 = 1,000.00; allowed = -2,000.00
4. Replacement ACB = 4,100.00 + 1,000.00 = 5,100.00
5. Taxable = -1,000.00 (net capital loss 1,000.00; line 12700 0)

**Expected:** denied 1,000.00, allowed -2,000.00, position 100 shares with ACB 5,100.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-03 Partial denial: part of the replacement sold inside the window

Support: Supported (the order of ACB steps needs the accountant's view) | Tax year: 2025

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy BCE2 | 300 | 50.00 |
| 2 | 2025-05-05 | Sell BCE2 (settles 05-06) | 300 | 40.00 |
| 3 | 2025-05-20 | Buy BCE2 | 100 | 41.00 |
| 4 | 2025-05-27 | Sell BCE2 | 60 | 43.00 |

Hand calculation

1. Loss -3,000.00. Least of (300 sold, 100 bought, 40 held on June 5) = 40
2. Denied = 3,000.00 x 40 / 300 = 400.00; allowed = -2,600.00
3. May 27 sale: ACB 60 x 41.00 = 2,460.00 (the denied loss is not yet added); gain 2,580.00 - 2,460.00 = 120.00
4. On June 5 the denied 400.00 goes to the 40 shares still held: ACB 1,640.00 + 400.00 = 2,040.00
5. Net = -2,600.00 + 120.00 = -2,480.00; taxable -1,240.00

Accountant: confirm that the denied amount attaches only to shares held at the end of the window (step 3 vs step 4).

**Expected:** denied 400.00; 2025 net -2,480.00; position 40 shares with ACB 2,040.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-04 Window edge: day 30 vs day 33

Support: Supported | Tax year: 2025

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-13 | Buy AAA | 100 | 30.00 |
| 2 | 2025-01-13 | Buy BBB | 100 | 30.00 |
| 3 | 2025-08-05 | Sell AAA and BBB (settle 08-06) | 100 each | 25.00 |
| 4 | 2025-09-04 (Thu) | Buy AAA, settles 09-05 (day 30) | 100 | 26.00 |
| 5 | 2025-09-05 (Fri) | Buy BBB, settles 09-08 (day 33) | 100 | 26.00 |

Hand calculation

1. Each sale loses 500.00. Window ends 2025-09-05.
2. AAA: replacement settles on day 30, so the full 500.00 is denied; new ACB 2,600.00 + 500.00 = 3,100.00
3. BBB: replacement settles after the window, so the loss is allowed; new ACB 2,600.00
4. Note that BBB's trade date is day 31 by trade date, and day 33 by settlement; both are outside.

**Expected:** AAA denied 500.00 (ACB 3,100.00); BBB loss -500.00 allowed (ACB 2,600.00); 2025 net -500.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-05 Bought back in a TFSA: the loss is gone for good

Support: Supported | Tax year: 2025 | Rule: the TFSA holder is the same taxpayer; the denied loss cannot go to TFSA property

| # | Date | Account | Action | Qty | Price |
|---|---|---|---|---|---|
| 1 | 2025-01-06 | Non-registered | Buy TD | 200 | 90.00 |
| 2 | 2025-06-02 | Non-registered | Sell TD (settles 06-03) | 200 | 80.00 |
| 3 | 2025-06-12 | TFSA | Buy TD | 200 | 81.00 |

Hand calculation

1. Loss = 16,000.00 - 18,000.00 = -2,000.00
2. All 200 replaced in the TFSA and held on July 3, so 2,000.00 is denied.
3. Nothing is added to any ACB; the loss is lost permanently.

**Expected:** allowed loss 0.00, denied 2,000.00, flagged as lost for good; no non-registered position.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-06 Bought back by a DRIP

Support: Supported | Tax year: 2025

| # | Date | Action | Qty | Price / Amount |
|---|---|---|---|---|
| 1 | 2024-06-03 | Buy BNS | 500 | 70.00 |
| 2 | 2025-04-07 | Sell BNS (settles 04-08) | 300 | 60.00 |
| 3 | 2025-04-28 | Eligible dividend, reinvested | | 244.00 |
| 4 | 2025-04-28 | DRIP purchase | 4 | 61.00 |

Hand calculation

1. ACB of shares sold = 35,000.00 x 300 / 500 = 21,000.00; loss = 18,000.00 - 21,000.00 = -3,000.00
2. Least of (300 sold, 4 bought, 204 held on May 8) = 4
3. Denied = 3,000.00 x 4 / 300 = 40.00; allowed = -2,960.00
4. ACB left = 14,000.00 + 244.00 + 40.00 = 14,284.00 for 204 shares
5. The dividend is still income: grossed-up 244.00 x 1.38 = 336.72; federal credit 336.72 x 15.0198% = 50.57

**Expected:** denied 40.00, allowed -2,960.00, position 204 shares with ACB 14,284.00; line 12000 336.72, federal credit 50.57.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-07 Bought back by a spouse

Support: Not supported (the app sees one person's accounts) | Tax year: 2025 | Rule: a spouse is an affiliated person (ITA s.251.1)

| # | Date | Who | Action | Qty | Price |
|---|---|---|---|---|---|
| 1 | 2025-01-06 | Taxpayer | Buy RY | 100 | 165.00 |
| 2 | 2025-06-02 | Taxpayer | Sell RY (settles 06-03) | 100 | 150.00 |
| 3 | 2025-06-09 | Spouse | Buy RY | 100 | 151.00 |

Hand calculation

1. Loss = -1,500.00, fully denied because the spouse holds the shares on July 3.
2. The 1,500.00 is added to the spouse's ACB: 15,100.00 + 1,500.00 = 16,600.00

**Expected (real life):** taxpayer's allowed loss 0.00.
**Expected (app):** shows an allowed loss of -1,500.00 with no warning; record whether anything tells the user about the affiliated-person rule.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### B-08 Tax-loss selling in December, bought back in January

Support: Supported | Tax years: 2025 and 2026

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-02-03 | Buy CNQ | 200 | 45.00 |
| 2 | 2025-12-22 | Sell CNQ (settles 12-23) | 200 | 40.00 |
| 3 | 2026-01-15 | Buy CNQ | 200 | 41.00 |

Hand calculation

1. Loss = 8,000.00 - 9,000.00 = -1,000.00
2. Window ends 2026-01-22; the January 15 buy is inside it, so the 2025 loss is fully denied.
3. 2026 position: 200 shares, ACB 8,200.00 + 1,000.00 = 9,200.00
4. On an as-of date of 2025-12-29 the outcome is still open and should show as pending.

**Expected:** 2025 allowed loss 0.00, denied 1,000.00; position ACB 9,200.00; pending status before 2026-01-23.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## C. Dividends

### C-01 Eligible Canadian dividend

Support: Supported | Tax year: 2025

Input: eligible dividends of 1,000.00 (T5 box 24).

Hand calculation

1. Grossed-up = 1,000.00 x 1.38 = 1,380.00 (T5 box 25)
2. Federal credit = 1,380.00 x 15.0198% = 207.27 (T5 box 26)

**Expected:** line 12000 1,380.00, line 12010 0.00, Schedule 1 line 40425 207.27.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### C-02 Non-eligible dividend

Support: Supported | Tax year: 2025

Input: non-eligible dividends of 1,000.00 (T5 box 10).

Hand calculation

1. Grossed-up = 1,000.00 x 1.15 = 1,150.00
2. Federal credit = 1,150.00 x 9.0301% = 103.85

**Expected:** line 12000 1,150.00, line 12010 1,150.00, line 40425 103.85.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### C-03 U.S. dividend with 15% withholding

Support: Supported | Tax year: 2025 | Rule: foreign income in full on line 12100; tax withheld claimed on T2209 (ITA s.126)

Input: US$400.00 dividend, US$60.00 withheld, USD/CAD 1.4000 on the payment date.

Hand calculation

1. Income = 400.00 x 1.40 = 560.00 (no gross-up, no dividend credit)
2. Foreign tax paid = 60.00 x 1.40 = 84.00

**Expected:** line 12100 560.00; T2209 foreign tax 84.00 (federal credit up to the federal tax on that income).

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### C-04 U.S. dividend inside an RRSP and inside a TFSA

Support: Supported | Tax year: 2025 | Rule: the treaty (Article XXI) exempts RRSPs from U.S. withholding; TFSAs get no such relief

Input: US$400.00 dividend in an RRSP (no withholding) and US$400.00 in a TFSA (US$60.00 withheld).

Hand calculation

1. Neither dividend goes on the T1, and the TFSA's US$60.00 cannot be claimed on T2209.

**Expected:** nothing on lines 12100 or T2209 for either.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### C-05 Stock dividend

Support: Supported | Tax year: 2025 | Rule: the dividend amount is the increase in paid-up capital, usually equal to the market value for public companies (ITA s.248(1), s.52(3))

| # | Date | Action | Qty | Price / Amount |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy XYZ | 100 | 40.00 |
| 2 | 2025-07-02 | Stock dividend, eligible, 2 shares worth 50.00 each | 2 | 100.00 |

Hand calculation

1. Dividend = 100.00; grossed-up 138.00; federal credit 138.00 x 15.0198% = 20.73
2. ACB = 4,000.00 + 100.00 = 4,100.00 for 102 shares

**Expected:** line 12000 138.00, line 40425 20.73, position 102 shares with ACB 4,100.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### C-06 Ontario dividend tax credit

Support: Not supported (the app is federal only) | Tax year: 2025

Input: the dividends in C-01 and C-02 together, for an Ontario resident.

Hand calculation

1. Eligible: 1,380.00 x 10% = 138.00
2. Non-eligible: 1,150.00 x 2.9863% = 34.34
3. ON428 dividend credit = 172.34

**Expected (real life):** ON428 dividend credit 172.34.
**Expected (app):** federal figures only; record whether the screen says that provincial credits are left out.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## D. Year Summary and Losses

### D-01 Net gain and the tax estimate

Support: Partial (the app estimates the tax on gains only, at one marginal rate) | Tax year: 2025

Inputs: gain of 5,500.00 on one sale, allowed loss of -1,500.00 on another, eligible dividends of 1,000.00; marginal rate 43.41% (Ontario, 2025 income about $120,000).

Hand calculation

1. Net gain = 5,500.00 - 1,500.00 = 4,000.00; taxable 2,000.00
2. Tax on the gains = 2,000.00 x 43.41% = 868.20
3. Real life: the dividends add tax too (about 1,000.00 x 25.38% = 253.80 for eligible dividends at that income in Ontario), which a single-rate estimate leaves out.

**Expected:** line 12700 2,000.00; app estimate 868.20.
Record whether the app makes clear that the estimate covers gains only.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### D-02 Net capital loss for the year

Support: Supported | Tax year: 2025

Inputs: gain of 1,000.00 on one sale, allowed loss of -4,000.00 on another.

Hand calculation

1. Net = -3,000.00; line 12700 is 0.00
2. Net capital loss for the year = 3,000.00 x 50% = 1,500.00 (shown on the notice of assessment)
3. The estimated tax is 0.00, not a negative number.

**Expected:** line 12700 0.00, capital loss 3,000.00, net capital loss 1,500.00, estimated tax 0.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### D-03 Applying an earlier net capital loss

Support: Not supported | Tax years: 2024 and 2025 | Rule: ITA s.111(1)(b); line 25300

Inputs: 2024 net capital loss 1,500.00 (the D-02 figures moved to 2024); 2025 net gain 4,000.00.

Hand calculation

1. 2025 taxable capital gain 2,000.00
2. Claim 1,500.00 on line 25300; taxable income goes down by 1,500.00
3. Tax saved at 43.41% = 651.15, so the 2025 estimate should be 868.20 - 651.15 = 217.05

**Expected (real life):** line 25300 1,500.00; tax on gains about 217.05.
**Expected (app):** 2025 estimate 868.20 with no carryforward applied; record whether it says so.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### D-04 Carrying a loss back three years

Support: Not supported | Tax years: 2022 and 2025 | Rule: form T1A

Inputs: 2025 net capital loss 1,500.00; 2022 taxable capital gain 2,500.00.

Hand calculation

1. File T1A with the 2025 return to apply 1,500.00 to 2022.
2. 2022 taxable capital gain after the carryback = 1,000.00

**Expected (real life):** T1A carryback 1,500.00 to 2022.
**Expected (app):** not offered; record what it shows.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### D-05 2024 gains on both sides of June 25

Support: Supported (the form layout needs the accountant's view) | Tax year: 2024

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2024-01-08 | Buy EFG | 100 | 50.00 |
| 2 | 2024-01-08 | Buy HIJ | 100 | 50.00 |
| 3 | 2024-03-14 | Sell EFG (settles 03-15) | 100 | 70.00 |
| 4 | 2024-09-13 | Sell HIJ (settles 09-16) | 100 | 60.00 |

Hand calculation

1. EFG gain 2,000.00 (period 1, January 1 to June 24); HIJ gain 1,000.00 (period 2, June 25 to December 31)
2. Both at 50% after the cancellation: taxable 1,500.00

CRA kept the two periods on the 2024 Schedule 3 after reverting to 50% (CRA tax tip, "Update on CRA administration of proposed capital gains taxation changes").
Accountant: confirm the line numbers for each period.

**Expected:** line 12700 1,500.00; period 1 gain 2,000.00, period 2 gain 1,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## E. Corporate Actions and Transfers

### E-01 Spinoff

Support: Supported | Tax year: 2025 | Rule: ACB is split by market value just after the spinoff (s.55 or s.86.1 tax-deferred spinoff assumed)

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy PAR | 100 | 100.00 |
| 2 | 2025-05-01 | Spinoff: 1 KID for every 4 PAR; PAR worth 80.00, KID worth 60.00 after | 25 KID | |

Hand calculation

1. Values after: PAR 100 x 80.00 = 8,000.00; KID 25 x 60.00 = 1,500.00
2. KID ACB = 10,000.00 x 1,500.00 / 9,500.00 = 1,578.95
3. PAR ACB = 10,000.00 - 1,578.95 = 8,421.05
4. No gain.

**Expected:** PAR 100 shares ACB 8,421.05; KID 25 shares ACB 1,578.95; no gain.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### E-02 Takeover for cash and shares

Support: Partial (the right treatment depends on the deal) | Tax year: 2025

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy TGT | 200 | 22.50 |
| 2 | 2025-06-02 | Takeover: per TGT share, 10.00 cash plus 0.5 ACQ (ACQ at 40.00) | 100 ACQ | |

Hand calculation (cash and shares treated as two separate exchanges, which CRA has accepted when the shareholder gets both in fixed proportion)

1. Consideration: cash 2,000.00; ACQ 100 x 40.00 = 4,000.00
2. ACB to the cash = 4,500.00 x 2,000.00 / 6,000.00 = 1,500.00; gain 500.00 (taxable 250.00)
3. ACQ ACB = 4,500.00 - 1,500.00 = 3,000.00
4. Alternative with no rollover: gain = 6,000.00 - 4,500.00 = 1,500.00, and ACQ ACB 4,000.00.
   A s.85 election could give other results.

Accountant: state which treatment applies by default.

**Expected (prorated):** gain 500.00, line 12700 250.00, ACQ 100 shares ACB 3,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### E-03 Shares moved into a TFSA at a gain

Support: Supported | Tax year: 2025 | Rule: deemed sale at market value (ITA s.69(1)(a)); the market value is the TFSA contribution

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy LMN (non-registered) | 100 | 30.00 |
| 2 | 2025-02-03 | Transfer in kind to TFSA, market value 40.00 | 100 | |

Hand calculation

1. Gain = 4,000.00 - 3,000.00 = 1,000.00; taxable 500.00
2. TFSA contribution = 4,000.00

**Expected:** gain 1,000.00, line 12700 500.00; TFSA contributions 4,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### E-04 Shares moved into a TFSA at a loss

Support: Supported | Tax year: 2025 | Rule: the loss is denied for good (ITA s.40(2)(g)(iv))

| # | Date | Action | Qty | Price |
|---|---|---|---|---|
| 1 | 2025-01-06 | Buy OPQ (non-registered) | 100 | 50.00 |
| 2 | 2025-02-03 | Transfer in kind to TFSA, market value 40.00 | 100 | |

Hand calculation

1. Loss = 4,000.00 - 5,000.00 = -1,000.00, denied with nothing added to any ACB
2. TFSA contribution = 4,000.00

**Expected:** allowed 0.00 with a warning that 1,000.00 was denied for good; TFSA contributions 4,000.00.
Real-life advice is to sell first and contribute the cash; record whether the app suggests it.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## F. Registered Plan Room

### F-01 TFSA room for someone who turned 18 in 2015

Support: Supported | Year: 2026

Inputs: born 1997, lifelong resident, never contributed.

Hand calculation

1. Room starts in 2015: 10,000 + 3 x 5,500 + 4 x 6,000 + 6,500 + 3 x 7,000 = 78,000.00

**Expected:** 2026 room 78,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-02 TFSA room for a newcomer

Support: Supported | Year: 2026

Inputs: born 1985, became a resident in 2020, never contributed.

Hand calculation

1. Room starts in 2020, with the full limit in the year of arrival (not prorated).
2. 3 x 6,000 + 6,500 + 3 x 7,000 = 45,500.00

**Expected:** 2026 room 45,500.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-03 TFSA withdrawal put back in the same year

Support: Supported | Years: 2025 and 2026

Inputs: born 2007 (room starts in 2025: 7,000.00).

| # | Date | Action | Amount |
|---|---|---|---|
| 1 | 2025-01-10 | Contribute | 7,000.00 |
| 2 | 2025-06-16 | Withdraw | 3,000.00 |
| 3 | 2025-08-15 | Contribute | 3,000.00 |

Hand calculation

1. The withdrawal comes back only on January 1, 2026, so the August contribution is an excess of 3,000.00.
2. Excess months: August to December = 5 x 1% x 3,000.00 = 150.00 (form RC243)
3. January 1, 2026 room = -3,000.00 + 3,000.00 (withdrawal added back) + 7,000.00 = 7,000.00

**Expected:** 2025 highest excess 3,000.00, tax 150.00; 2026 opening room 7,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-04 TFSA over-contribution taken out

Support: Supported | Year: 2026 (as of 2026-12-31)

Inputs: born 2008 (room starts in 2026: 7,000.00).

| # | Date | Action | Amount |
|---|---|---|---|
| 1 | 2026-03-03 | Contribute | 10,000.00 |
| 2 | 2026-06-19 | Withdraw (to remove the excess) | 3,000.00 |

Hand calculation

1. Excess 3,000.00 at its highest in March, April, May and June: 4 x 30.00 = 120.00
2. On January 1, 2027 the withdrawal comes back, but it only cancels the -3,000.00 of room left at the end of 2026.
   Net room gained from the withdrawal is 0.00, so 2027 opening room equals the 2027 annual limit.

**Expected:** 2026 highest excess 3,000.00, tax 120.00; withdrawal added back next year 0.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-05 RRSP limit with a pension adjustment

Support: Supported | Year: 2026

Inputs: 2025 earned income 100,000.00; 2025 pension adjustment (T4 box 52) 5,000.00; unused room from the 2025 notice 10,000.00.

Hand calculation

1. New room = min(18% x 100,000.00, 33,810.00) - 5,000.00 = 13,000.00
2. 2026 deduction limit = 10,000.00 + 13,000.00 = 23,000.00

**Expected:** 2026 deduction limit 23,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-06 RRSP limit capped by the dollar limit

Support: Supported | Year: 2026

Inputs: 2025 earned income 250,000.00; no pension adjustment; no unused room.

Hand calculation

1. 18% x 250,000.00 = 45,000.00, capped at 33,810.00

**Expected:** 2026 deduction limit 33,810.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-07 RRSP deadline on a weekend

Support: Supported | Years: 2025 and 2026

| # | Date | Action | Amount |
|---|---|---|---|
| 1 | 2026-03-02 (Mon) | RRSP contribution | 5,000.00 |
| 2 | 2026-03-03 (Tue) | RRSP contribution | 2,000.00 |

Hand calculation

1. The 60th day of 2026 is Sunday, March 1, so the 2025 deadline moves to Monday, March 2, 2026.
2. The March 2 contribution can be deducted for 2025 (Schedule 7, January 1 to March 2, 2026).
3. The March 3 contribution belongs to 2026.
4. For comparison, the 2024 deadline was Monday, March 3, 2025 (the 60th day was a Saturday).

**Expected:** 2025 deadline 2026-03-02, with 5,000.00 counted for 2025; 2,000.00 counted for 2026.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-08 RRSP over-contribution past the $2,000 allowance

Support: Supported | Year: 2026 (as of 2026-12-31)

Inputs: 2026 deduction limit from the notice 10,000.00; no unused contributions; one contribution of 13,500.00 on 2026-05-04.

Hand calculation

1. Excess = 13,500.00 - (10,000.00 + 2,000.00) = 1,500.00
2. Months May to December: 8 x 1% x 1,500.00 = 120.00 (form T1-OVP)

**Expected:** highest excess 1,500.00, tax 120.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-09 FHSA carryforward capped at $8,000

Support: Supported | Years: 2023 to 2025

| # | Date | Action | Amount |
|---|---|---|---|
| 1 | 2023-06-01 | Open FHSA, contribute | 5,000.00 |
| 2 | 2024-06-03 | Contribute | 2,000.00 |

Hand calculation

1. 2024 room = 8,000.00 + carryforward 3,000.00 = 11,000.00
2. Unused at the end of 2024 = 9,000.00, but the carryforward is capped at 8,000.00
3. 2025 room = 8,000.00 + 8,000.00 = 16,000.00; lifetime used 7,000.00

**Expected:** 2024 room 11,000.00; 2025 room 16,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-10 FHSA deduction carried forward

Support: Supported | Year: 2025

Inputs: FHSA opened in 2025; contribute 8,000.00 on 2025-03-03; claim a deduction of 3,000.00 for 2025.

Hand calculation

1. 2025 FHSA deduction (line 20805) = 3,000.00
2. Unused contributions carried forward = 5,000.00, deductible in any later year

**Expected:** deduction 3,000.00, carried forward 5,000.00, 2026 room 8,000.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

### F-11 RRSP money moved into an FHSA

Support: Supported | Year: 2025

Inputs: FHSA opened in 2025; direct transfer of 6,000.00 from an RRSP on 2025-02-03; cash contribution of 2,000.00 on 2025-04-01.

Hand calculation

1. Room used = 6,000.00 + 2,000.00 = 8,000.00 (participation room left 0.00)
2. The transfer is not deductible as an FHSA contribution, and it does not restore RRSP room.
3. Most FHSA deduction = 2,000.00

**Expected:** RRSP transfers 6,000.00; contributions 2,000.00; most deduction 2,000.00; room left 0.00.

Accountant check: [ ] Initials ____ | App result: ______________ | Pass / Fail

---

## Results Summary

| ID | Area | Support | Expected (key figure) | App result | Pass / Fail | Notes |
|---|---|---|---|---|---|---|
| A-01 | ACB | Supported | gain 630.02 | matches | Pass |  |
| A-02 | ACB | Supported | gain -229.80 | matches | Pass |  |
| A-03 | ACB | Supported | gain 462.02; ACB left 1,991.99 | matches | Pass |  |
| A-04 | ACB | Supported | gain 1,031.54 | matches | Pass |  |
| A-05 | ACB, FX | Supported | gain 1,606.09 | matches | Pass |  |
| A-06 | Year end | Supported / Partial | 2025 200.00; 2026 200.00 | 2025 200.00; 2026 200.00; preview settles 2026-01-02 | Pass (fixed) | Was 2026-01-01; T+1 now skips TSX holidays |
| A-07 | Split | Supported | gain 450.00 | matches | Pass |  |
| A-08 | ROC | Supported | 2026 gain 640.00 | matches | Pass |  |
| A-09 | ROC excess | Supported | 2025 gain 150.00; 2026 600.00 | matches | Pass |  |
| A-10 | ACB | Supported | net 200.00 | matches | Pass |  |
| B-01 | Superficial | Supported | 2025 net 1,200.00 | matches | Pass |  |
| B-02 | Superficial | Supported | denied 1,000.00 | matches | Pass |  |
| B-03 | Superficial | Supported | denied 400.00; net -2,480.00 | denied 400.00; replacement sale -40.00; net -2,640.00; ACB 1,880.00 | Accountant to rule | The app adds the denied loss at the rebuy, so the in-window sale is itself a partial superficial loss; both readings conserve the total loss (-4,520.00), only the timing differs |
| B-04 | Superficial | Supported | AAA denied 500.00; BBB allowed | matches | Pass |  |
| B-05 | Superficial | Supported | denied 2,000.00 for good | matches | Pass |  |
| B-06 | Superficial, DRIP | Supported | denied 40.00 | matches | Pass |  |
| B-07 | Superficial, spouse | Not supported | real denied 1,500.00 | allowed -1,500.00, no warning | Gap (expected) | The app cannot see a spouse's accounts |
| B-08 | Superficial, year end | Supported | 2025 denied 1,000.00 | 2025 denied 1,000.00; open-window warning on 12-29 | Pass (fixed) | New Hub alert: do not buy back until after Jan 22, 2026 |
| C-01 | Dividends | Supported | 1,380.00 / 207.27 | matches | Pass |  |
| C-02 | Dividends | Supported | 1,150.00 / 103.85 | matches | Pass |  |
| C-03 | Foreign | Supported | 560.00 / tax 84.00 | matches | Pass |  |
| C-04 | Registered | Supported | nothing reported | matches | Pass |  |
| C-05 | Stock dividend | Supported | 138.00 / 20.73 | matches | Pass |  |
| C-06 | Ontario | Not supported | ON credit 172.34 | not shown | Gap (expected) | The Tax Center lists provincial forms under 'Not covered' |
| D-01 | Estimate | Partial | estimate 868.20 | estimate 868.20 | Pass | The card says 'On capital gains only' |
| D-02 | Net loss | Supported | net capital loss 1,500.00 | matches | Pass |  |
| D-03 | Carryforward | Not supported | line 25300 1,500.00 | not applied | Gap (expected) | Listed under 'Not covered' (line 25300) |
| D-04 | Carryback | Not supported | T1A 1,500.00 | not offered | Gap (expected) | Not offered |
| D-05 | 2024 periods | Supported | taxable 1,500.00 | matches | Pass |  |
| E-01 | Spinoff | Supported | KID ACB 1,578.95 | matches | Pass |  |
| E-02 | Cash merger | Partial | gain 500.00 | matches | Pass |  |
| E-03 | Transfer to TFSA | Supported | gain 1,000.00 | matches | Pass |  |
| E-04 | Transfer to TFSA | Supported | loss denied 1,000.00 | matches | Pass |  |
| F-01 | TFSA | Supported | room 78,000.00 | matches | Pass |  |
| F-02 | TFSA | Supported | room 45,500.00 | matches | Pass |  |
| F-03 | TFSA | Supported | tax 150.00; 2026 room 7,000.00 | matches | Pass |  |
| F-04 | TFSA | Supported | tax 120.00 | matches | Pass |  |
| F-05 | RRSP | Supported | limit 23,000.00 | matches | Pass |  |
| F-06 | RRSP | Supported | limit 33,810.00 | unknown without a 2025 entry; 33,810.00 once 2025 room is entered as 0 | Pass with note | By design: no guess at unused room. The notice now says to enter last year's limit, or 0 |
| F-07 | RRSP | Supported | deadline 2026-03-02 | matches | Pass |  |
| F-08 | RRSP | Supported | tax 120.00 | matches | Pass |  |
| F-09 | FHSA | Supported | 2025 room 16,000.00 | matches | Pass |  |
| F-10 | FHSA | Supported | carry forward 5,000.00 | matches | Pass |  |
| F-11 | FHSA | Supported | most deduction 2,000.00 | matches | Pass |  |

## Run Log: 2026-12-05

### Engine pass

Every Supported and Partial worksheet was entered as ledger entries and run through the tax engine (`computeTax` and `computeContributions`), outside the app's own tests.
Result: 37 of 41 runnable worksheets matched to the cent; the 4 others are in the table above (A-06, B-03, B-08, F-06).
After the fixes, 39 of 41 match; B-03 waits for the accountant's ruling and F-06 is by design.
Each settlement date was set to T+1, skipping weekends and holidays.

Findings to act on:

1. **A-06, sale preview (fixed):** a sale on December 31, 2025 showed settlement on January 1, 2026, a holiday.
   T+1 now skips TSX holidays, so it shows January 2.
2. **B-03, replacement sold inside the window:** the app's reading recognizes 160.00 more loss in 2025 than the hand reading.
   This needs the accountant's ruling before anyone changes code.
3. **B-08, open window after a loss (fixed):** a loss with nothing bought back now raises a Hub alert until its window closes.
4. **F-06, RRSP estimate (clarified):** the limit stays unknown without a prior-year figure, by design; the notice now says how to get an estimate.

### Browser pass (demo account, Tax Center 2025 and Contributions 2025/2026)

The demo's figures were reworked by hand with the rates above.

| Figure on screen | Shown | Hand | Result |
|---|---|---|---|
| XEQT gain: 3,726.00 - 3,159.17 - 4.95 | 561.88 | 561.88 | Pass |
| AAPL gain: 2,901.82 - 2,010.73 | 891.09 | 891.09 | Pass |
| Taxable capital gain (1,452.97 x 50%) | 726.48 | 726.49 | Pass (within $0.01; the app halves the unrounded gains) |
| Estimated tax (726.48 x 43.41%) | 315.37 | 315.37 | Pass |
| Line 12000 (666.03 x 1.38) | 919.12 | 919.12 | Pass |
| Line 40425 (RY 70.36 + BCE 41.35 + XEQT 26.34) | 138.05 | 138.05 | Pass |
| RRSP periods: March 4, 2025 to December 31, and January 1 to March 2, 2026 | 7,400.00 / 4,000.00 | real deadlines | Pass |
| FHSA: room 8,000 + 3,000; contributions 8,000 + transfer 2,000; annual limit | 8,000.00 | 8,000.00 | Pass |
| TFSA monthly tax: 1% x (3,000 + 3,000 + 3,000 + 500 + 500) | 100.00 | 100.00 | Pass |
| TFSA room on January 1, 2026: 9,000 - 12,500 + 6,000 + 7,000 | 9,500.00 | 9,500.00 | Pass |

UI notes seen along the way:

- Contributions 2025 showed "Added back to your room on January 1, 2026: $3,000.00" when $6,000.00 was withdrawn (fixed).
  A new row shows the $3,000.00 taken out to remove an excess, so the figures add up.
- RRSP period labels mixed "Mar 4, 2025" with "December 31" (fixed): they now read "March 4, 2025 to December 31, 2025", as on Schedule 7.
