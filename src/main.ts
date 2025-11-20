import * as readline from "readline";


import { BankAccount} from "./models/BankAccount";
import { savingsAccount } from "./models/SavingsAccount";
import { CurrentAccount } from "./models/CurrentAccount";

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,

});


function askQuestion (query:string):Promise<string>{
    return new Promise((resolve)=>rl.question(query,resolve))
}


function parseNumber(input:string,field:string):number{
    const num=Number(input);
    if(isNaN(num)){
        throw new Error(` Invalid input for ${field}. Please enter a valid number.`)
    }
    return num
}

function parseString(input: string, field: string): string {
    const trimmed = input.trim();
    if (trimmed === "" || !/^[A-Za-z\s]+$/.test(trimmed)) {
        throw new Error(`Invalid input for ${field}. Please enter letters only.`);
    }
    return trimmed;
}



async function main(){
    try{
         console.log("Welcome to TPS Bank");

    
   

    const name = parseString(
    await askQuestion("Enter account holder name: "),
    "Account Holder Name"
);
    const accNum = parseNumber(
    await askQuestion("Enter account number: "),
    "Account Number"
);
    const balance = parseNumber(
    await askQuestion("Enter initial balance: "),
    "Initial Balance"
);
  const accType = parseString(
    await askQuestion("Enter account type (savings/current): "),
    "Account Type"
);


    let account;
    if(accType.toLowerCase()==='savings'){
        const interestRate=parseFloat(await askQuestion("Enter interest rate:"));
        account=new savingsAccount({accountNumber:accNum,holderName:name,balance,interestRate})

    }else if (accType.toLowerCase()==="current"){
          const overdraft = parseFloat(await askQuestion("Enter overdraft limit: "));
          account=new CurrentAccount({accountNumber:accNum,holderName:name,balance,overdraftLimit:overdraft})

    }else{
          throw new Error(" Invalid account type. Must be 'savings' or 'current'.");
    }


    const deptAmount=parseFloat(await askQuestion("Enter deposite amount:"))
    await account.deposite(deptAmount);

    const withdrawAmount=parseFloat(await askQuestion("Enter withdrawal amount:"));
    await account.withdraw(withdrawAmount);

    if(account instanceof savingsAccount){//if it is saving account,apply ineteres
        await account.addInterest();
    }
    await account.getBalance()
    
    
}catch(error:any){
    console.log(error.message);
    
    }finally{
        rl.close();
    }
}
main();