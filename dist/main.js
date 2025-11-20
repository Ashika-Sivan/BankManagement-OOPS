"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const SavingsAccount_1 = require("./models/SavingsAccount");
const CurrentAccount_1 = require("./models/CurrentAccount");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function askQuestion(query) {
    return new Promise((resolve) => rl.question(query, resolve));
}
function parseNumber(input, field) {
    const num = Number(input);
    if (isNaN(num)) {
        throw new Error(` Invalid input for ${field}. Please enter a valid number.`);
    }
    return num;
}
function parseString(input, field) {
    if (isNaN(Number(input)) || input.trim() === "") {
        throw new Error(`Invalid input for ${field}. Please enter a valid string.`);
    }
    return input.trim();
}
async function main() {
    try {
        console.log("Welcome to TPS Bank");
        const name = await askQuestion("Enter account holder name:");
        const accNum = parseInt(await askQuestion("Enter account number:"));
        const balance = parseFloat(await askQuestion("Enter initial balance:"));
        const accType = await askQuestion("Enter account type(savings/current):");
        let account;
        if (accType.toLowerCase() === 'savings') {
            const interestRate = parseFloat(await askQuestion("Enter interest rate:"));
            account = new SavingsAccount_1.savingsAccount({ accountNumber: accNum, holderName: name, balance, interestRate });
        }
        else if (accType.toLowerCase() === "current") {
            const overdraft = parseFloat(await askQuestion("Enter overdraft limit: "));
            account = new CurrentAccount_1.CurrentAccount({ accountNumber: accNum, holderName: name, balance, overdraftLimit: overdraft });
        }
        else {
            throw new Error(" Invalid account type. Must be 'savings' or 'current'.");
        }
        const deptAmount = parseFloat(await askQuestion("Enter deposite amount:"));
        await account.deposite(deptAmount);
        const withdrawAmount = parseFloat(await askQuestion("Enter withdrawal amount:"));
        await account.withdraw(withdrawAmount);
        if (account instanceof SavingsAccount_1.savingsAccount) { //if it is saving account,apply ineteres
            await account.addInterest();
        }
        await account.getBalance();
    }
    catch (error) {
        console.log(error.message);
    }
    finally {
        rl.close();
    }
}
main();
