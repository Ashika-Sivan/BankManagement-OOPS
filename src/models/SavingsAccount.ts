import{BankAccount} from "./BankAccount";

export class savingsAccount extends BankAccount{
    private interestRate:number;

    constructor(details:{accountNumber:number,holderName:string,balance:number,interestRate:number}){
        super(details);//inorder to call the parentConstructo
        this.interestRate=details.interestRate;
    }


    //add ineteres to the account balance
  async addInterest():Promise<void>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const interest=this.balance*(this.interestRate/100);
            this.balance+=interest
            console.log(`interest of  ₹${interest.toFixed(2)} added.New balance: ₹${this.balance}`)
            resolve()
        },1000)
    })
  }
}