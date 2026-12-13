import { useId } from "react";
import { NumberField } from "./NumberField";
import { useEmiCalculator } from "../hooks/useEmiCalculator";
import { formatINR } from "../lib/format";
import styles from "./EmiCalculator.module.css";

const FIELDS = [
  { name: "amount", label: "Loan amount (₹)", inputMode: "decimal" },
  { name: "rate", label: "Interest rate (% per year)", inputMode: "decimal" },
  { name: "tenure", label: "Tenure (months)", inputMode: "numeric" },
];

export function EmiCalculator({ initialValues }) {
  const uid = useId();
  const { values, errors, touched, result, updateField, touchField } =
    useEmiCalculator(initialValues);

  return (
    <section className={styles.card} aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className={styles.title}>
        Loan EMI Calculator
      </h2>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()} noValidate>
        {FIELDS.map((field) => (
          <NumberField
            key={field.name}
            id={`${uid}-${field.name}`}
            label={field.label}
            inputMode={field.inputMode}
            value={values[field.name]}
            onChange={(value) => updateField(field.name, value)}
            onBlur={() => touchField(field.name)}
            error={touched[field.name] ? errors[field.name] : undefined}
          />
        ))}
      </form>

      <div className={styles.results} aria-live="polite">
        {result ? (
          <dl>
            <div className={styles.row}>
              <dt>Monthly EMI</dt>
              <dd className={styles.emi}>{formatINR(result.emi)}</dd>
            </div>
            <div className={styles.row}>
              <dt>Total interest</dt>
              <dd>{formatINR(result.totalInterest)}</dd>
            </div>
            <div className={styles.row}>
              <dt>Total payable</dt>
              <dd>{formatINR(result.totalPayment)}</dd>
            </div>
          </dl>
        ) : (
          <p className={styles.placeholder}>Enter valid loan details to see your EMI.</p>
        )}
      </div>
    </section>
  );
}