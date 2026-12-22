/**
 * TRIR, TRIF, LTIFR, DART & Severity Rate Calculator Engine
 * References:
 *   - OSHA 29 CFR 1904 (200,000 man-hours base = 100 FTE × 40 hrs/wk × 50 wks)
 *   - IOGP / ISO GCC Oil & Gas Standard (1,000,000 man-hours base)
 * Last Verified: 2026-12-20
 */

export interface SafetyRatesInput {
  totalHoursWorked: number;
  recordableIncidents: number;
  lostTimeInjuries: number;
  dartCases?: number;
  lostWorkdays?: number;
  ltifrBase?: 1000000 | 200000;
}

export interface SafetyRatesResult {
  valid: boolean;
  error?: string;
  trirOsha200k: number;
  trifMillion: number;
  ltifr: number;
  ltifrBase: 1000000 | 200000;
  dartRate200k: number;
  severityRate: number;
  formulas: {
    trir: string;
    trif: string;
    ltifr: string;
    dart: string;
    severity: string;
  };
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateSafetyRates(input: SafetyRatesInput): SafetyRatesResult {
  const hours = Number(input.totalHoursWorked);
  const recordables = Number(input.recordableIncidents ?? 0);
  const ltis = Number(input.lostTimeInjuries ?? 0);
  const dart = Number(input.dartCases ?? 0);
  const lostDays = Number(input.lostWorkdays ?? 0);
  const ltifrBase: 1000000 | 200000 = input.ltifrBase === 200000 ? 200000 : 1000000;

  if (!Number.isFinite(hours) || hours <= 0) {
    return {
      valid: false,
      error: "Total man-hours worked must be greater than 0.",
      trirOsha200k: 0,
      trifMillion: 0,
      ltifr: 0,
      ltifrBase,
      dartRate200k: 0,
      severityRate: 0,
      formulas: { trir: "", trif: "", ltifr: "", dart: "", severity: "" },
    };
  }

  if (recordables < 0 || ltis < 0 || dart < 0 || lostDays < 0) {
    return {
      valid: false,
      error: "Incident counts and lost workdays cannot be negative.",
      trirOsha200k: 0,
      trifMillion: 0,
      ltifr: 0,
      ltifrBase,
      dartRate200k: 0,
      severityRate: 0,
      formulas: { trir: "", trif: "", ltifr: "", dart: "", severity: "" },
    };
  }

  const trirOsha200k = round2((recordables * 200000) / hours);
  const trifMillion = round2((recordables * 1000000) / hours);
  const ltifr = round2((ltis * ltifrBase) / hours);
  const dartRate200k = round2((dart * 200000) / hours);
  const severityRate = round2((lostDays * ltifrBase) / hours);

  const fmtHours = hours.toLocaleString("en-US");
  const fmtBase = ltifrBase.toLocaleString("en-US");

  return {
    valid: true,
    trirOsha200k,
    trifMillion,
    ltifr,
    ltifrBase,
    dartRate200k,
    severityRate,
    formulas: {
      trir: `(${recordables} × 200,000) ÷ ${fmtHours} = ${trirOsha200k.toFixed(2)}`,
      trif: `(${recordables} × 1,000,000) ÷ ${fmtHours} = ${trifMillion.toFixed(2)}`,
      ltifr: `(${ltis} × ${fmtBase}) ÷ ${fmtHours} = ${ltifr.toFixed(2)}`,
      dart: `(${dart} × 200,000) ÷ ${fmtHours} = ${dartRate200k.toFixed(2)}`,
      severity: `(${lostDays} × ${fmtBase}) ÷ ${fmtHours} = ${severityRate.toFixed(2)}`,
    },
  };
}
