/**
 * UK tax figures for one tax year, kept in one place.
 *
 * Sources, checked on 24 December 2026:
 * - Income Tax bands and personal allowance: https://www.gov.uk/income-tax-rates
 *   and https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past
 * - Scottish bands: https://www.gov.uk/scottish-income-tax
 * - Class 4 National Insurance: https://www.gov.uk/self-employed-national-insurance-rates
 * - Simplified expenses: https://www.gov.uk/simpler-income-tax-simplified-expenses
 */

export type Region = "ruk" | "scotland";

/** `upTo` is the top of the band in taxable income, after the personal allowance. */
export type Band = { name: string; rate: number; upTo: number };

export const TAX_YEAR = "2026/27";

export const personalAllowance = {
  amount: 12_570,
  /** Above this income the allowance falls by £1 for every £2 earned. */
  taperStart: 100_000,
};

export const incomeTaxBands: Record<Region, Band[]> = {
  ruk: [
    { name: "Basic rate", rate: 0.2, upTo: 37_700 },
    { name: "Higher rate", rate: 0.4, upTo: 125_140 },
    { name: "Additional rate", rate: 0.45, upTo: Infinity },
  ],
  scotland: [
    { name: "Starter rate", rate: 0.19, upTo: 3_967 },
    { name: "Basic rate", rate: 0.2, upTo: 16_956 },
    { name: "Intermediate rate", rate: 0.21, upTo: 31_092 },
    { name: "Higher rate", rate: 0.42, upTo: 62_430 },
    { name: "Advanced rate", rate: 0.45, upTo: 125_140 },
    { name: "Top rate", rate: 0.48, upTo: Infinity },
  ],
};

export const class4 = {
  lowerProfitsLimit: 12_570,
  upperProfitsLimit: 50_270,
  mainRate: 0.06,
  upperRate: 0.02,
};

export const regions: { id: Region; label: string; longLabel: string }[] = [
  { id: "ruk", label: "England, Wales & NI", longLabel: "England, Wales and Northern Ireland" },
  { id: "scotland", label: "Scotland", longLabel: "Scotland" },
];

/** Flat rates a sole trader can claim instead of working out actual costs. */
export const simplifiedExpenses = {
  carFirstMiles: 10_000,
  carFirstRate: 0.55,
  carAfterRate: 0.25,
  motorcycleRate: 0.24,
  /** Monthly flat rate by hours worked at home. */
  home: [
    { minHours: 101, perMonth: 26, label: "101 hours or more" },
    { minHours: 51, perMonth: 18, label: "51 to 100 hours" },
    { minHours: 25, perMonth: 10, label: "25 to 50 hours" },
  ],
};

export const govSources = [
  { label: "Income Tax rates and Personal Allowances", href: "https://www.gov.uk/income-tax-rates" },
  { label: "Income Tax in Scotland", href: "https://www.gov.uk/scottish-income-tax" },
  { label: "Self-employed National Insurance rates", href: "https://www.gov.uk/self-employed-national-insurance-rates" },
];
