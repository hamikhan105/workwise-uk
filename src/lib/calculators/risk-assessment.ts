export type RiskBand = "Low" | "Medium" | "High" | "Critical";

export interface RiskAssessmentInput {
  initialLikelihood: number; // 1–5
  initialSeverity: number; // 1–5
  residualLikelihood: number; // 1–5
  residualSeverity: number; // 1–5
}

export interface RiskAssessmentResult {
  initialScore: number;
  initialBand: RiskBand;
  initialAction: string;
  residualScore: number;
  residualBand: RiskBand;
  residualAction: string;
  riskReductionPercent: number;
  isAlarpAcceptable: boolean;
}

export function classifyRiskBand(score: number): { band: RiskBand; action: string } {
  if (score <= 4) {
    return {
      band: "Low",
      action: "Acceptable risk — maintain routine supervision and standard safe work practices.",
    };
  }
  if (score <= 9) {
    return {
      band: "Medium",
      action: "Tolerable with controls — brief crew in Toolbox Talk and monitor control compliance.",
    };
  }
  if (score <= 15) {
    return {
      band: "High",
      action: "High risk — requires written Permit to Work (PTW), engineering controls, and supervisor sign-off.",
    };
  }
  return {
    band: "Critical",
    action: "Unacceptable / Stop Work — do not proceed until hazard is eliminated or engineered down.",
  };
}

function clampScale(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(5, Math.round(value)));
}

export function calculateRiskAssessment(
  input: RiskAssessmentInput
): RiskAssessmentResult {
  const initL = clampScale(input.initialLikelihood);
  const initS = clampScale(input.initialSeverity);
  const resL = clampScale(input.residualLikelihood);
  const resS = clampScale(input.residualSeverity);

  const initialScore = initL * initS;
  const residualScore = resL * resS;

  const initClass = classifyRiskBand(initialScore);
  const resClass = classifyRiskBand(residualScore);

  const rawReduction =
    initialScore > 0 ? ((initialScore - residualScore) / initialScore) * 100 : 0;
  const riskReductionPercent = Math.round(Math.max(0, rawReduction) * 10) / 10;

  return {
    initialScore,
    initialBand: initClass.band,
    initialAction: initClass.action,
    residualScore,
    residualBand: resClass.band,
    residualAction: resClass.action,
    riskReductionPercent,
    isAlarpAcceptable: residualScore <= 9,
  };
}
