// product : multiple payment methods makePayment as the method inteface 

class CreditCardPayment {
    makePayment() {
        console.log("Payment made using Credit Card.");
    }
}

class UpiPayment {
    makePayment() {
        console.log("Payment made using UPI.");
    }
}

class NetbankingPayment {
    makePayment() {
        console.log("Payment made using Netbanking.");
    }
}

// factory major class 
class PaymentFactory {
    static createPaymentMethod(method) {
        switch (method) {
            case 'CREDIT_CARD':
                return new CreditCardPayment();
            case 'UPI':
                return new UpiPayment();
            case 'NETBANKING':
                return new NetbankingPayment();
            default:
                throw new Error('Invalid payment method');
        }
    }
}

const payment1 = PaymentFactory.createPaymentMethod('CREDIT_CARD');
payment1.makePayment(); // Payment made using Credit Card.

const payment2 = PaymentFactory.createPaymentMethod('UPI');
payment2.makePayment(); // Payment made using UPI.

const payment3 = PaymentFactory.createPaymentMethod('NETBANKING');
payment3.makePayment(); // Payment made using Netbanking.
