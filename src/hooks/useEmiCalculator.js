import { useState } from "react";
import { calculateEmi, validateInputs } from "../lib/emi";

const EMPTY = { amount: "", rate: "", tenure: "" };

export function useEmiCalculator(initialValues = EMPTY) {
  const [values, setValues] = useState({ ...EMPTY, ...initialValues });
  const [touched, setTouched] = useState({});

  const errors = validateInputs(values);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid
    ? calculateEmi(Number(values.amount), Number(values.rate), Number(values.tenure))
    : null;

  function updateField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function touchField(name) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  return { values, errors, touched, result, updateField, touchField };
}