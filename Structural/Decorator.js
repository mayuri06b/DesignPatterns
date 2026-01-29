class Coffee {
    getCost() {
        this.cost = 50;
        return this.cost;
    }
    getDescription() {
        this.description = `Simple Coffee`;
        return this.description;
    }
}

class MilkCoffee {
    constructor(coffee) {
        this.coffee = coffee;
    }
    getCost() {
        return this.coffee.getCost() + 25;
    }
    getDescription() {
        return this.coffee.getDescription() + `+Milk`;
    }
}

class FilterCoffee {
    constructor(coffee) {
        this.coffee = coffee;
    }
    getCost() {
        return this.coffee.getCost() + 50;
    }
    getDescription() {
        return this.coffee.getDescription() + `+Filter`;
    }
}

let coffee = new Coffee();

console.log(coffee.getCost() + ' ' + coffee.getDescription());
coffee = new MilkCoffee(coffee);

console.log(coffee.getCost() + ' ' + coffee.getDescription());
coffee = new FilterCoffee(coffee);

console.log(coffee.getCost() + ' ' + coffee.getDescription());