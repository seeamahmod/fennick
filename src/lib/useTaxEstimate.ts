import { useMemo, useState } from "react";
import type { Region } from "../data/tax-rates";
import { estimateTax } from "./tax";

export function useTaxEstimate(initialProfit = 48_000) {
  const [profit, setProfit] = useState(initialProfit);
  const [region, setRegion] = useState<Region>("ruk");
  const result = useMemo(() => estimateTax(profit, region), [profit, region]);
  return { profit, region, result, onProfit: setProfit, onRegion: setRegion };
}
