# Call Break & 13-Card Indian Rummy Scoring Engines (Zero-Dependency JS)

Lightweight ES6 JavaScript utilities solving two common client-side scoring bugs in South Asian family card games:

1. **Call Break Decimal Overtricks without IEEE-754 Drift:** Represents every round in integer tenths (`1.0` = `10`, `0.1` = `1`) so multi-round totals (`3.1 + 2.2 + 4.1`) stay exact with zero `0.30000000000000004` drift.
2. **13-Card Indian Rummy Pure Sequence & 80-Point Cap:** Validates `A-2-3` and `Q-K-A` runs while rejecting invalid Ace wrap-arounds (`K-A-2`), automatically zeros Printed and Wild/Cut Jokers, and enforces `20 / 40 / 80` drop and deadwood caps.

Maintained alongside our interactive browser tools:
- [Call Break 5-Round Score Calculator](https://teenpattipedia.com/tools/call-break-score-calculator/)
- [13-Card Indian Rummy Points Calculator](https://teenpattipedia.com/tools/rummy-points-calculator/)
- [Universal Family Card Game Scoreboard](https://teenpattipedia.com/tools/family-scoreboard/)
- [Engineering Walkthrough on DEV.to](https://dev.to/cira_graham_1adeab423a75e/building-zero-dependency-card-game-scoring-engines-in-javascript-call-break-tenths-13-card-rummy-17b6)

## Edge Cases Covered

| Engine | Input Scenario | Expected Output |
| :--- | :--- | :--- |
| Call Break | `bid = 3`, `won = 5` | `32` tenths (`"3.2"`) |
| Call Break | `bid = 3`, `won = 2` (Bust) | `-30` tenths (`"-3.0"`) |
| Call Break | `bid = 0`, `zeroSpadesPenalty: true` | `-80` tenths (`"-8.0"`) |
| Indian Rummy | `A♠ - 2♠ - 3♠` | `isPureSequence === true` |
| Indian Rummy | `Q♥ - K♥ - A♥` | `isPureSequence === true` |
| Indian Rummy | `K♦ - A♦ - 2♦` | `isPureSequence === false` |
| Indian Rummy | Unmatched cards summing to `> 80` | Capped at `80` points |
| Indian Rummy | First / Middle Drop | `20` / `40` points |

## Live Web Documentation & Related Combinatorics

- **Live GitHub Pages Demo:** `https://farmashonmow88-oss.github.io/call-break-rummy-scoring-js/`
- **Teen Patti Combinatorics Sibling Repo:** [teen-patti-22100-hand-combinatorics](https://github.com/farmashonmow88-oss/teen-patti-22100-hand-combinatorics)
- **Full Rule Guides & Interactive Tools:** [22,100-Hand Teen Patti Odds Calculator](https://teenpattipedia.com/tools/odds-calculator/) · [Teen Patti Rules & Tie-Breakers](https://teenpattipedia.com/games/teen-patti/) · [India Online Gaming Act 2025 & Rules 2026 Overview](https://teenpattipedia.com/guides/online-gaming-act-2026-india/)

MIT License — strictly educational card-game mathematics and cash-free tabletop utilities.
