export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Accepts 07..., 7... or +447... with any spacing. */
export const isUkMobile = (v: string) => /^(?:\+?44|0)?7\d{9}$/.test(v.replace(/[\s()-]/g, ""));
