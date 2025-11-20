"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(details) {
        this.accountNumber = details.accountNumber;
        this.holderName = details.holderName;
        this.balance = details.balance;
    }
    async deposite(amount) {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.balance += amount;
                console.log(`deposited ${amount}.New balance:₹${this.balance}`);
                resolve();
            }, 1000);
        });
    }
    async withdraw(amount) {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (amount <= this.balance) {
                    this.balance -= amount;
                    console.log(`Withdrawn ₹${amount}. Remaining balance: ₹${this.balance}`);
                }
                else {
                    console.log("Insufficient fund !");
                }
                resolve();
            }, 1000);
        });
    }
    async getBalance() {
        console.log(`current balance ${this.balance}`);
    }
}
exports.BankAccount = BankAccount;
