export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  tenure: { min: 1, max: 360 },
};

export function calculateEmi(principal, annualRatePercent, months) {
  const monthlyRate = annualRatePercent / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    const growth = Math.pow(1 + monthlyRate, months);
    emi = (principal * monthlyRate * growth) / (growth - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalInterest, totalPayment };
}

function checkField(raw, { min, max, label, integer = false }) {
  if (String(raw).trim() === "") return `${label} is required`;

  const value = Number(raw);
  if (!Number.isFinite(value)) return `${label} must be a number`;
  if (integer && !Number.isInteger(value)) return `${label} must be a whole number`;
  if (value < min || value > max) {
    return `${label} must be between ${min.toLocaleString("en-IN")} and ${max.toLocaleString("en-IN")}`;
  }
  return null;
}

export function validateInputs({ amount, rate, tenure }) {
  const errors = {};

  const amountError = checkField(amount, { ...LIMITS.amount, label: "Loan amount" });
  if (amountError) errors.amount = amountError;

  const rateError = checkField(rate, { ...LIMITS.rate, label: "Interest rate" });
  if (rateError) errors.rate = rateError;

  const tenureError = checkField(tenure, { ...LIMITS.tenure, label: "Tenure", integer: true });
  if (tenureError) errors.tenure = tenureError;

  return errors;
}