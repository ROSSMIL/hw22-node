import { capitalize, reverseString } from "./stringUtils";
import { Finance } from "./finance";
import { UserManagement } from "./userManagement";
import { generateFibonacci, generatePrimeNumbers } from "./sequenceUtils";

// Тест Задания 1
console.log("--- Задание 1: Модули для строк ---");
console.log("Capitalize 'typescript':", capitalize("typescript"));
console.log("Reverse 'node.js':", reverseString("node.js"));

// Тест Задания 2
console.log("\n--- Задание 2: Пространство имен Finance ---");
const loanCalc = new Finance.LoanCalculator();
console.log(
  `Ежемесячный платеж по кредиту: $${loanCalc.calculateMonthlyPayment(10000, 12, 12)}`,
);
const taxCalc = new Finance.TaxCalculator();
console.log(`Налог на доход: $${taxCalc.calculateIncomeTax(5000, 18)}`);

// Тест Задания 3
console.log("\n--- Задание 3: Вложенные пространства имен ---");
const admin = new UserManagement.Admin.AdminUser(
  "Иван Иванов",
  "ivan@test.com",
);
console.log(`Создан админ: ${admin.name}, Super: ${admin.isSuperAdmin}`);
admin.setSuperAdminStatus(true);

// Тест Задания 4
console.log("\n--- Задание 4: Числовые последовательности ---");
console.log("Первые 10 чисел Фибоначчи:", generateFibonacci(10));
console.log("Простые числа до 30:", generatePrimeNumbers(30));
