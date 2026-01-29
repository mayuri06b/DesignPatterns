class Account {
    // main method which shifts responsiblity
    setNext(account) {
        this.successor = account;
    }
    canPay(amount) {
        return this.balance >= amount;
    }
    
    pay(amount) {
        if(this.canPay(amount)) {
            console.log(`Ammount is paid by : ${this.name}`);
        } else if(this.successor) {
            console.log(`Will be handled by ${this.successor.name}`);
            this.successor.pay(amount);
        } else {
            console.log(`Ammount can't be paid !!`);
        }
    }
}

class Bank extends Account {
    constructor(balance) {
        super();
        this.name = 'Bank';
        this.balance = balance;
    }
}

class PhonePay extends Account {
    constructor(balance) {
        super();
        this.name = 'PhonePay';
        this.balance = balance;
    }
}

class Bitcoin extends Account {
    constructor(balance) {
        super();
        this.name = 'Bitcoin';
        this.balance = balance;
    }
}

const bank = new Bank(100);
const phonePay = new PhonePay(200);
const bitCoin = new Bitcoin(300);

bank.setNext(phonePay);
phonePay.setNext(bitCoin);

bank.pay(350);