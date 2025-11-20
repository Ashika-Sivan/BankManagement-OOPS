"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentAccount = void 0;
const BankAccount_1 = require("./BankAccount");
class CurrentAccount extends BankAccount_1.BankAccount {
    constructor(details) {
        super(details);
        this.overdraftLimit = details.overdraftLimit;
    }
    // same name as parent’s method, but different behavior
    async withdraw(amount) {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (amount <= this.balance + this.overdraftLimit) {
                    this.balance -= amount;
                    console.log(`withdrawn  ₹${amount}.Balance: ₹${this.balance}`);
                }
                else {
                    console.log("withdraw exceed overdraft limit!");
                }
                resolve();
            }, 1000);
        });
    }
}
exports.CurrentAccount = CurrentAccount;
