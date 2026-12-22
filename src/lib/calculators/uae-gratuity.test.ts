import { describe, expect, it } from "vitest";
import { calculateUaeGratuity } from "./uae-gratuity";

describe("UAE End-of-Service Gratuity Calculator (Decree-Law No. 33 of 2021)", () => {
  it("returns 0 AED when effective service is less than 1 year", () => {
    const res = calculateUaeGratuity({
      monthlyBasicSalaryAed: 10000,
      years: 0,
      months: 10,
    });
    expect(res.valid).toBe(true);
    expect(res.eligible).toBe(false);
    expect(res.totalGratuityAed).toBe(0);
  });

  it("calculates 21 days per year for service up to 5 years", () => {
    // 10,000 / 30 * 21 * 3 = 21,000 AED
    const res = calculateUaeGratuity({
      monthlyBasicSalaryAed: 10000,
      years: 3,
    });
    expect(res.valid).toBe(true);
    expect(res.eligible).toBe(true);
    expect(res.totalGratuityAed).toBe(21000);
    expect(res.isCapped).toBe(false);
  });

  it("calculates 21 days for first 5 years + 30 days beyond 5 years", () => {
    // Tier 1: (10000/30)*21*5 = 35,000; Tier 2: (10000/30)*30*2 = 20,000 => 55,000 AED
    const res = calculateUaeGratuity({
      monthlyBasicSalaryAed: 10000,
      years: 7,
    });
    expect(res.valid).toBe(true);
    expect(res.tier1GratuityAed).toBe(35000);
    expect(res.tier2GratuityAed).toBe(20000);
    expect(res.totalGratuityAed).toBe(55000);
  });

  it("enforces the 2-year basic salary statutory cap", () => {
    // 10,000 * 24 = 240,000 AED cap
    const res = calculateUaeGratuity({
      monthlyBasicSalaryAed: 10000,
      years: 30,
    });
    expect(res.valid).toBe(true);
    expect(res.isCapped).toBe(true);
    expect(res.totalGratuityAed).toBe(240000);
  });

  it("deducts unpaid leave days from effective service", () => {
    const res = calculateUaeGratuity({
      monthlyBasicSalaryAed: 12000,
      years: 1,
      unpaidLeaveDays: 30,
    });
    expect(res.valid).toBe(true);
    expect(res.eligible).toBe(false);
    expect(res.totalGratuityAed).toBe(0);
  });
});
