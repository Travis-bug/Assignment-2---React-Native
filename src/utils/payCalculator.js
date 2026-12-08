export const REGULAR_HOURS = 40;
export const OVERTIME_MULTIPLIER = 1.5;

/**
 * Parses a user-entered string into a non-negative number.
 * Returns null when the value is empty or not a valid number.
 */
export function parseInput(text) {
  const trimmed = String(text ?? '').trim();
  if (trimmed === '') return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

/**
 * Pay rules from the assignment:
 *  hours <= 40: pay = hours * rate, overtime = 0
 *  hours >  40: pay = 40 * rate,   overtime = (hours - 40) * rate * 1.5
 *  total = pay + overtime
 *  tax = pay * taxRate   (taxRate entered as a percentage, e.g. 13 => 0.13)
 */
export function calculatePay(hours, rate, taxRatePercent) {
  const taxRate = taxRatePercent / 100;
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS) {
    pay = hours * rate;
    overtimePay = 0;
  } else {
    pay = REGULAR_HOURS * rate;
    overtimePay = (hours - REGULAR_HOURS) * rate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}

export function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}
