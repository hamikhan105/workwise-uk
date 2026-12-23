import { describe, expect, it } from "vitest";
import { calculateRiskAssessment, classifyRiskBand } from "./risk-assessment";

describe("5x5 Risk Assessment Calculator", () => {
  it("classifies risk bands accurately across the 1–25 scale", () => {
    expect(classifyRiskBand(3).band).toBe("Low");
    expect(classifyRiskBand(6).band).toBe("Medium");
    expect(classifyRiskBand(12).band).toBe("High");
    expect(classifyRiskBand(20).band).toBe("Critical");
  });

  it("computes initial, residual scores, reduction percentage, and ALARP status", () => {
    const res = calculateRiskAssessment({
      initialLikelihood: 4,
      initialSeverity: 5,
      residualLikelihood: 2,
      residualSeverity: 3,
    });
    expect(res.initialScore).toBe(20);
    expect(res.initialBand).toBe("Critical");
    expect(res.residualScore).toBe(6);
    expect(res.residualBand).toBe("Medium");
    expect(res.riskReductionPercent).toBe(70);
    expect(res.isAlarpAcceptable).toBe(true);
  });

  it("clamps out-of-range scale values safely to 1..5", () => {
    const res = calculateRiskAssessment({
      initialLikelihood: 99,
      initialSeverity: 0,
      residualLikelihood: -3,
      residualSeverity: 10,
    });
    expect(res.initialScore).toBe(5);
    expect(res.residualScore).toBe(5);
  });
});
