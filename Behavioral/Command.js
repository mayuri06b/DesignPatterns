class Bulb {
    turnOn() {
        console.log(`Lights On !!`);
    }
    turnOff() {
        console.log(`Lights Off !!`);
    }
}

// Interface -> execute , undo, redo
class TurnOn {
    constructor(bulb) {
        this.bulb = bulb;
    }
    execute() {
        this.bulb.turnOn();
    }
    undo() {
        this.bulb.turnOff();
    }
    redo() {
        this.execute();
    }
}

class TurnOff {
    constructor(bulb) {
        this.bulb = bulb;
    }
    execute() {
        this.bulb.turnOff();
    }
    undo() {
        this.bulb.turnOn();
    }
    redo() {
        this.execute();
    }
}

class RemoteControl  {
    submit(command) {
        command.execute();
    }
}

const bulb = new Bulb();
const turnOn = new TurnOn(bulb);
const turnOff = new TurnOff(bulb);

const remote = new RemoteControl();
remote.submit(turnOn);
remote.submit(turnOff);