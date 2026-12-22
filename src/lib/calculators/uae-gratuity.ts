/**
 * UAE End-of-Service Gratuity Calculator Engine
 * Legal Reference: UAE Federal Decree-Law No. 33 of 2021 (Article 51)
 *                  & Cabinet Resolution No. 1 of 2022 (effective 2 Feb 2022)
 * Last Verified: 2026-12-20
 */

export interface UaeGratuityInput {
  monthlyBasicSalaryAed: number;
  years: number;
  months?: number;
  days?: number;
  unpaidLeaveDays?: number;
}

export interface UaeGratuityResult {
  valid: boolean;
  error?: string;
  eligible: boolean;
  dailyBasicWageAed: number;
  effectiveServiceYears: number;
  yearsTier1: number;
  yearsTier2: number;
  tier1GratuityAed: number;
  tier2GratuityAed: number;
  uncappedGratuityAed: number;
  statutoryCapAed: number;
  isCapped: boolean;
  totalGratuityAed: number;
  formulaSteps: string[];
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateUaeGratuity(input: UaeGratuityInput): UaeGratuityResult {
  const basic = Number(input.monthlyBasicSalaryAed);
  const years = Number(input.years || 0);
  const months = Number(input.months || 0);
  const days = Number(input.days || 0);
  const unpaidDays = Number(input.unpaidLeaveDays || 0);

  if (!Number.isFinite(basic) || basic <= 0) {
    return {
      valid: false,
      error: "Monthly basic salary must be greater than 0 AED.",
      eligible: false,
      dailyBasicWageAed: 0,
      effectiveServiceYears: 0,
      yearsTier1: 0,
      yearsTier2: 0,
      tier1GratuityAed: 0,
      tier2GratuityAed: 0,
      uncappedGratuityAed: 0,
      statutoryCapAed: 0,
      isCapped: false,
      totalGratuityAed: 0,
      formulaSteps: [],
    };
  }

  if (years < 0 || months < 0 || days < 0 || unpaidDays < 0) {
    return {
      valid: false,
      error: "Service duration and unpaid leave cannot be negative.",
      eligible: false,
      dailyBasicWageAed: 0,
      effectiveServiceYears: 0,
      yearsTier1: 0,
      yearsTier2: 0,
      tier1GratuityAed: 0,
      tier2GratuityAed: 0,
      uncappedGratuityAed: 0,
      statutoryCapAed: 0,
      isCapped: false,
      totalGratuityAed: 0,
      formulaSteps: [],
    };
  }

  // Exact pro-rata continuous service after deducting unpaid leave days
  const rawYears = years + months / 12 + days / 365;
  const effectiveServiceYears = Math.max(0, rawYears - unpaidDays / 365);
  const dailyBasicWage = basic / 30;
  const statutoryCap = basic * 24;

  if (effectiveServiceYears < 1) {
    return {
      valid: true,
      eligible: false,
      dailyBasicWageAed: round2(dailyBasicWage),
      effectiveServiceYears: round2(effectiveServiceYears),
      yearsTier1: 0,
      yearsTier2: 0,
      tier1GratuityAed: 0,
      tier2GratuityAed: 0,
      uncappedGratuityAed: 0,
      statutoryCapAed: round2(statutoryCap),
      isCapped: false,
      totalGratuityAed: 0,
      formulaSteps: [
        `Daily Basic Wage = ${basic.toLocaleString("en-US")} / 30 = ${round2(dailyBasicWage).toLocaleString("en-US")} AED/day`,
        `Effective Continuous Service = ${round2(effectiveServiceYears)} years (< 1 year minimum required under Article 51)`,
        `Statutory Gratuity = 0 AED`,
      ],
    };
  }

  const yearsTier1 = Math.min(effectiveServiceYears, 5);
  const yearsTier2 = Math.max(0, effectiveServiceYears - 5);

  const tier1Raw = dailyBasicWage * 21 * yearsTier1;
  const tier2Raw = dailyBasicWage * 30 * yearsTier2;
  const uncappedRaw = tier1Raw + tier2Raw;
  const isCapped = uncappedRaw > statutoryCap;
  const totalRaw = isCapped ? statutoryCap : uncappedRaw;

  const steps: string[] = [
    `Daily Basic Wage = ${basic.toLocaleString("en-US")} ÷ 30 = ${round2(dailyBasicWage).toLocaleString("en-US")} AED`,
    `First ${round2(yearsTier1)} yrs (21 days/yr) = ${round2(dailyBasicWage).toLocaleString("en-US")} × 21 × ${round2(yearsTier1)} = ${round2(tier1Raw).toLocaleString("en-US")} AED`,
  ];

  if (yearsTier2 > 0) {
    steps.push(
      `Remaining ${round2(yearsTier2)} yrs (30 days/yr) = ${round2(dailyBasicWage).toLocaleString("en-US")} × 30 × ${round2(yearsTier2)} = ${round2(tier2Raw).toLocaleString("en-US")} AED`
    );
  }

  if (isCapped) {
    steps.push(
      `2-Year Statutory Cap Applied = ${basic.toLocaleString("en-US")} × 24 = ${round2(statutoryCap).toLocaleString("en-US")} AED (capped from ${round2(uncappedRaw).toLocaleString("en-US")} AED)`
    );
  } else {
    steps.push(
      `Total Gratuity = ${round2(totalRaw).toLocaleString("en-US")} AED (within 2-year statutory cap of ${round2(statutoryCap).toLocaleString("en-US")} AED)`
    );
  }

  return {
    valid: true,
    eligible: true,
    dailyBasicWageAed: round2(dailyBasicWage),
    effectiveServiceYears: round2(effectiveServiceYears),
    yearsTier1: round2(yearsTier1),
    yearsTier2: round2(yearsTier2),
    tier1GratuityAed: round2(tier1Raw),
    tier2GratuityAed: round2(tier2Raw),
    uncappedGratuityAed: round2(uncappedRaw),
    statutoryCapAed: round2(statutoryCap),
    isCapped,
    totalGratuityAed: round2(totalRaw),
    formulaSteps: steps,
  };
}
