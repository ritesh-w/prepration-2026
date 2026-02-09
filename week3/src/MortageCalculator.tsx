import React, { useState } from "react";

const MortageCalculator = () => {
  const [inputData, setInputData] = useState({
    principal: 0,
    interestRate: 0,
    loanTerm: 0,
  });

  const [errors, setErrors] = useState({
    principal: "",
    interestRate: "",
    loanTerm: "",
  });

  const [mortageValue, setMortageValue] = useState(null);

  const { principal, interestRate, loanTerm } = inputData;

  const resetErrors = () => {
    setErrors({
      principal: "",
      interestRate: "",
      loanTerm: "",
    });
  };

  const handleInputChange = (name, value) => {
    resetErrors();
    setInputData({ ...inputData, [name]: Number(value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !principal ||
      !interestRate ||
      !loanTerm ||
      !Number(principal) ||
      !Number(interestRate) ||
      !Number(loanTerm)
    ) {
      setErrors({
        principal: principal ? "" : "Principal is required",
        interestRate: interestRate ? "" : "Interest rate is required",
        loanTerm: loanTerm ? "" : "Loan term is required",
      });
      return;
    }
    const monthlyInterestRate = interestRate / 12 / 100;
    const numberOfPayments = loanTerm * 12;
    const monthlyPayment =
      (principal *
        (monthlyInterestRate *
          Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    setMortageValue(monthlyPayment.toFixed(2));
  };

  return (
    <div>
      <h1>Mortgage Calculator</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Principal:
          <input
            type="number"
            value={principal}
            onChange={(e) => handleInputChange("principal", e.target.value)}
          />
          {errors.principal && (
            <span className="error">{errors.principal}</span>
          )}
        </label>
        <label>
          Interest Rate (%):
          <input
            type="number"
            value={interestRate}
            onChange={(e) => handleInputChange("interestRate", e.target.value)}
          />
          {errors.interestRate && (
            <span className="error">{errors.interestRate}</span>
          )}
        </label>
        <label>
          Loan Term (years):
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => handleInputChange("loanTerm", e.target.value)}
          />
          {errors.loanTerm && <span className="error">{errors.loanTerm}</span>}
        </label>
        <button type="submit">Calculate</button>
      </form>
      {mortageValue && <p>Monthly Payment: ${mortageValue}</p>}
    </div>
  );
};

export default MortageCalculator;
