class AirplaneMediator {
    sendNotification(user, message) {
        const time = new Date();
        console.log(`Mesage sent by: ${user.getName()} at ${time}`);
        console.log(message);
    }
}

class User {
    constructor(name, mediator) {
        this.name = name;
        this.mediator = mediator;
    }
    getName() {
        return this.name;
    }
    send(message) {
        this.mediator.sendNotification(this, message);
    }
}

const airline = new AirplaneMediator();

const indigo = new User('Indigo', airline);
const spicejet = new User('Spice Jet', airline);

indigo.send('Flight take off');
spicejet.send('Landed');