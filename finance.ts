export namespace Finance {
  export class LoanCalculator {
    calculateMonthlyPayment(
      amount: number,
      annualRate: number,
      months: number,
    ): number {
      const monthlyRate = annualRate / 12 / 100;
      const mathPower = Math.pow(1 + monthlyRate, months);
      return parseFloat(
        ((amount * (monthlyRate * mathPower)) / (mathPower - 1)).toFixed(2),
      );
    }
  }

  export class TaxCalculator {
    calculateIncomeTax(income: number, taxRatePercent: number = 18): number {
      return parseFloat(((income * taxRatePercent) / 100).toFixed(2));
    }
  }
}
