import { AccountDetails } from "../interfaces/AccountInterface";


export class BankAccount{
    protected accountNumber:number;
    protected holderName:string;
    protected balance: number;




    constructor(details:AccountDetails){
        this.accountNumber=details.accountNumber;
        this.holderName=details.holderName;
        this.balance=details.balance


    }

    async deposite(amount:number):Promise<void>{
        return new Promise((resolve)=>{
            setTimeout(()=>{
                this.balance+=amount;
                console.log(`deposited ${amount}.New balance:₹${this.balance}`);
                resolve();
                
            },1000)

        });
    }

    async withdraw(amount:number):Promise<void>{
        return new Promise((resolve)=>{
            setTimeout(()=>{
                if(amount<=this.balance){
                    this.balance-=amount
                    console.log(`Withdrawn ₹${amount}. Remaining balance: ₹${this.balance}`);
                    
                }else{
                    console.log("Insufficient fund !");
                    
                }
                resolve()
            },1000)
        })
    }
    async getBalance():Promise<void>{
        console.log(`current balance ${this.balance}`);
        
    }

}