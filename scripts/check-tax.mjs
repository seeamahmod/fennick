// Checks the tax estimate against cases worked out by hand from the GOV.UK 2026/27 rates. Run: npm run check:tax
import assert from "node:assert/strict";
import { estimateTax } from "../src/lib/tax.ts";

const cases = [
  // profit, region, income tax, Class 4
  [12_570, "ruk", 0, 0], // exactly the personal allowance
  [48_000, "ruk", 7_086, 2_125.8], // 35,430 at 20%; 35,430 at 6%
  [50_270, "ruk", 7_540, 2_262], // top of the basic rate and of the 6% band
  [60_000, "ruk", 11_432, 2_456.6], // 7,540 + 9,730 at 40%; 2,262 + 9,730 at 2%
  [110_000, "ruk", 33_432, 3_456.6], // allowance tapered to 7,570
  [125_140, "ruk", 42_516, 3_759.4], // allowance gone: 7,540 + 87,440 at 40%
  [150_000, "ruk", 53_703, 4_256.6], // 42,516 + 24,860 at 45%
  [48_000, "scotland", 8_142.05, 2_125.8], // 753.73 + 2,597.80 + 2,968.56 + 4,338 at 42%
  [60_000, "scotland", 13_182.05, 2_456.6], // 6,320.09 + 16,338 at 42%
  [150_000, "scotland", 59_634.35, 4_256.6], // 6,320.09 + 13,161.96 + 28,219.50 + 11,932.80
];

for (const [profit, region, incomeTax, ni] of cases) {
  const r = estimateTax(profit, region);
  assert.equal(r.incomeTax, incomeTax, `income tax on ${profit} (${region})`);
  assert.equal(r.nationalInsurance, ni, `Class 4 on ${profit} (${region})`);
}
console.log(`${cases.length} hand-worked cases match`);
