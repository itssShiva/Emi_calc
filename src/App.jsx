import { useState } from "react";

function App() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10);
  const [tenure, setTenure] = useState(5);
  const [unit, setUnit] = useState("years");

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [error, setError] = useState("");

  function calculateEMI() {
    // Input validation
    if (amount <= 0 || amount === "") {
      setError("Please enter a valid loan amount.");
      return;
    }

    if (rate < 0 || rate > 100 || rate === "") {
      setError("Please enter a valid interest rate.");
      return;
    }

    if (tenure <= 0 || tenure === "") {
      setError("Please enter a valid loan tenure.");
      return;
    }

    // Convert years into months
    let months = Number(tenure);

    if (unit === "years") {
      months = months * 12;
    }

    if (months > 600) {
      setError("Maximum loan tenure is 600 months.");
      return;
    }

    setError("");

    // Calculate monthly interest rate
    let monthlyRate = rate / 12 / 100;

    let monthlyEMI;

    // If interest rate is zero
    if (monthlyRate === 0) {
      monthlyEMI = amount / months;
    } else {
      let factor = Math.pow(1 + monthlyRate, months);

      monthlyEMI = (amount * monthlyRate * factor) / (factor - 1);
    }

    // Calculate total payment and interest
    let total = monthlyEMI * months;
    let interest = total - amount;

    // Update results
    setEmi(monthlyEMI);
    setTotalPayment(total);
    setTotalInterest(interest);
  }

  const inputClasses =
    "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 transition-colors duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold text-slate-800">
          Loan EMI Calculator
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Calculate your monthly loan EMI easily.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={inputClasses}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className={inputClasses}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Loan Tenure
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                className={inputClasses}
              />

              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="mt-1.5 w-32 shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 transition-colors duration-150 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
        </div>

        <button
          onClick={calculateEMI}
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800"
        >
          Calculate EMI
        </button>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Monthly EMI: ₹{emi.toFixed(2)}
          </h2>

          <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Total Interest</span>
              <span className="font-medium text-slate-800">
                ₹{totalInterest.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Total Payment</span>
              <span className="font-medium text-slate-800">
                ₹{totalPayment.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
