import { describe, it, expect } from "vitest";
import { calculateEmi, validateInputs } from "./emi";

describe("calculateEmi", () => {
  it("matches a known EMI", () => {
    expect(calculateEmi(100000, 12, 12).emi).toBeCloseTo(8884.88, 2);
  });

  it("handles a zero interest rate", () => {
    const { emi, totalInterest } = calculateEmi(120000, 0, 12);
    expect(emi).toBe(10000);
    expect(totalInterest).toBe(0);
  });
});

describe("validateInputs", () => {
  it("accepts valid input", () => {
    expect(validateInputs({ amount: "500000", rate: "8.5", tenure: "60" })).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateInputs({ amount: "", rate: "", tenure: "" });
    expect(Object.keys(errors)).toEqual(["amount", "rate", "tenure"]);
  });

  it("rejects a fractional tenure", () => {
    const errors = validateInputs({ amount: "500000", rate: "8.5", tenure: "12.5" });
    expect(errors.tenure).toBe("Tenure must be a whole number");
  });

  it("rejects text in a number field", () => {
    const errors = validateInputs({ amount: "12abc", rate: "8.5", tenure: "12" });
    expect(errors.amount).toBe("Loan amount must be a number");
  });
});