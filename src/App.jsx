import { EmiCalculator } from "./components/EmiCalculator";

export default function App() {
  return (
    <main className="page">
      <EmiCalculator initialValues={{ amount: "500000", rate: "8.5", tenure: "60" }} />
    </main>
  );
}