"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savingsAccount = void 0;
const BankAccount_1 = require("./BankAccount");
class savingsAccount extends BankAccount_1.BankAccount {
    constructor(details) {
        super(details); //inorder to call the parentConstructo
        this.interestRate = details.interestRate;
    }
    //add ineteres to the account balance
    async addInterest() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const interest = this.balance * (this.interestRate / 100);
                this.balance += interest;
                console.log(`interest of  ₹${interest.toFixed(2)} added.New balance: ₹${this.balance}`);
                resolve();
            }, 1000);
        });
    }
}
exports.savingsAccount = savingsAccount;
