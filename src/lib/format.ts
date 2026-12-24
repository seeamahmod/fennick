const whole = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const pence = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

/** £48,000 */
export const pounds = (n: number) => whole.format(n);
/** £1,240.00 */
export const poundsPence = (n: number) => pence.format(n);
export const percent = (n: number, digits = 0) => `${(n * 100).toFixed(digits)}%`;
