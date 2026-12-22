import { describe, expect, it } from "vitest";
import { calculateSafetyRates } from "./safety-rates";

describe("TRIR & LTIFR Safety Rate Calculator", () => {
  it("computes OSHA 200k TRIR and IOGP 1M LTIFR accurately", () => {
    const res = calculateSafetyRates({
      totalHoursWorked: 500000,
      recordableIncidents: 2,
      lostTimeInjuries: 1,
      dartCases: 1,
      lostWorkdays: 10,
      ltifrBase: 1000000,
    });
    expect(res.valid).toBe(true);
    expect(res.trirOsha200k).toBe(0.8);
    expect(res.trifMillion).toBe(4);
    expect(res.ltifr).toBe(2);
    expect(res.dartRate200k).toBe(0.4);
    expect(res.severityRate).toBe(20);
  });

  it("supports OSHA 200k base for LTIFR", () => {
    const res = calculateSafetyRates({
      totalHoursWorked: 1250000,
      recordableIncidents: 3,
      lostTimeInjuries: 1,
      ltifrBase: 200000,
    });
    expect(res.valid).toBe(true);
    expect(res.trirOsha200k).toBe(0.48);
    expect(res.ltifr).toBe(0.16);
  });

  it("rejects zero or negative hours worked", () => {
    const res = calculateSafetyRates({
      totalHoursWorked: 0,
      recordableIncidents: 1,
      lostTimeInjuries: 0,
    });
    expect(res.valid).toBe(false);
  });
});
