/**
 * Zero-dependency scoring engines for Call Break (integer-tenths fixed-point)
 * and 13-Card Indian Rummy (pure sequence validation + 80-point cap).
 */

export function scoreCallBreakRoundTenths(bid, won, opts = {}) {
  if (!Number.isInteger(bid) || bid < 0 || bid > 13) {
    throw new RangeError(`Invalid bid: ${bid}`);
  }
  if (!Number.isInteger(won) || won < 0 || won > 13) {
    throw new RangeError(`Invalid won tricks: ${won}`);
  }

  if (opts.zeroSpadesPenalty && bid === 0) {
    return -80; // -8.0 penalty in integer tenths
  }

  if (won < bid) {
    return -bid * 10; // Bust: full negative bid
  }

  const overtricks = won - bid;
  return bid * 10 + overtricks;
}

export function sumCallBreakMatch(rounds) {
  const totalTenths = rounds.reduce(
    (acc, r) => acc + scoreCallBreakRoundTenths(r.bid, r.won, r.opts),
    0
  );
  return {
    tenths: totalTenths,
    display: (totalTenths / 10).toFixed(1),
  };
}

const CARD_POINTS = new Map([
  ["A", 10], ["K", 10], ["Q", 10], ["J", 10],
  ["10", 10], ["9", 9], ["8", 8], ["7", 7],
  ["6", 6], ["5", 5], ["4", 4], ["3", 3], ["2", 2],
]);

const RANK_ORDER_LOW = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const RANK_ORDER_HIGH = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

export function isPureSequence(cards) {
  if (cards.length < 3 || cards.some((c) => c.isPrintedJoker)) return false;
  const suit = cards[0].suit;
  if (!cards.every((c) => c.suit === suit)) return false;

  const ranks = cards.map((c) => c.rank);
  if (new Set(ranks).size !== ranks.length) return false;

  const fitsScale = (scale) => {
    const idx = ranks.map((r) => scale.indexOf(r)).sort((a, b) => a - b);
    if (idx[0] === -1) return false;
    return idx.every((val, i) => i === 0 || val === idx[i - 1] + 1);
  };

  return fitsScale(RANK_ORDER_LOW) || fitsScale(RANK_ORDER_HIGH);
}

export function calculateRummyPoints(unmatchedCards, wildJokerRank, opts = {}) {
  if (opts.dropType === "first") return 20;
  if (opts.dropType === "middle") return 40;

  let raw = 0;
  for (const card of unmatchedCards) {
    if (card.isPrintedJoker || card.rank === wildJokerRank) continue;
    raw += CARD_POINTS.get(card.rank) ?? 0;
  }
  return Math.min(80, raw);
}
