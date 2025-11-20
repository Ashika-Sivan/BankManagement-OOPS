import { BankAccount } from "./BankAccount";
export class CurrentAccount extends BankAccount{
    private overdraftLimit:number;//encapsulation:keep overdrafytlimit private



    constructor(details:{accountNumber:number,holderName:string,balance:number,overdraftLimit:number}){
        super(details);
    this.overdraftLimit=details.overdraftLimit

    }

    // same name as parent’s method, but different behavior
    async withdraw(amount:number):Promise<void>{//override withdraw method from banckaccount
        return new Promise((resolve)=>{
            setTimeout(()=>{
                if(amount<=this.balance+this.overdraftLimit){
                    this.balance-=amount;
                    console.log(`withdrawn  ₹${amount}.Balance: ₹${this.balance}`);
                    
                }else{
                    console.log("withdraw exceed overdraft limit!");
                    
                }
                resolve()
            },1000)
        })
    }
    
}