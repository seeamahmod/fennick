import { class4, incomeTaxBands, personalAllowance, type Region } from "../data/tax-rates.ts";

export type TaxLine = { name: string; rate: number; taxed: number; tax: number };

export type TaxResult = {
  allowance: number;
  taxable: number;
  lines: TaxLine[];
  incomeTax: number;
  nationalInsurance: number;
  total: number;
  monthly: number;
  /** Share of profit that goes in tax, 0 to 1 */
  effectiveRate: number;
};

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function allowanceFor(income: number): number {
  const over = Math.max(0, income - personalAllowance.taperStart);
  return Math.max(0, personalAllowance.amount - Math.floor(over / 2));
}

export function class4For(profit: number): number {
  const main = Math.max(0, Math.min(profit, class4.upperProfitsLimit) - class4.lowerProfitsLimit);
  const upper = Math.max(0, profit - class4.upperProfitsLimit);
  return round2(main * class4.mainRate + upper * class4.upperRate);
}

/** Income Tax and Class 4 National Insurance for a sole trader whose only income is this profit. */
export function estimateTax(profit: number, region: Region): TaxResult {
  const income = Math.max(0, profit);
  const allowance = allowanceFor(income);
  const taxable = Math.max(0, income - allowance);

  let floor = 0;
  const lines = incomeTaxBands[region].map(({ name, rate, upTo }) => {
    const taxed = Math.max(0, Math.min(taxable, upTo) - floor);
    floor = upTo;
    return { name, rate, taxed, tax: round2(taxed * rate) };
  });

  const incomeTax = round2(lines.reduce((sum, line) => sum + line.tax, 0));
  const nationalInsurance = class4For(income);
  const total = round2(incomeTax + nationalInsurance);
  return {
    allowance,
    taxable,
    lines,
    incomeTax,
    nationalInsurance,
    total,
    monthly: total / 12,
    effectiveRate: income ? total / income : 0,
  };
}
