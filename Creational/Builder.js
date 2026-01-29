// Buiilder design Pattern example of Burger construction 

class Burger  {
    constructor(builder) {
        this.size = builder.size;
        this.cheeze = builder.cheeze || false;
        this.pepperoni = builder.pepperoni || false;
        this.lettuce = builder.lettuce || false;
        this.tomato = builder.tomato || false;
    }
}

class BurgerBuilder {
    constructor(size) {
        this.size = size;
    }
    addCheeze() {
        this.cheeze = true;
        return this;
    }
    addPepperoni() {
        this.pepperoni = true;
        return this;
    }       
    addLettuce() {
        this.lettuce = true;
        return this;
    }       
    addTomato() {
        this.tomato = true;
        return this;
    }
     build() {
        return new Burger(this);
     }
}

// Usage 
let burger = new BurgerBuilder(14)
                .addCheeze()
                .addLettuce()
                .addTomato()
                .build();   

console.log(burger);
/*
Burger {
  size: 14,
  cheeze: true,
  pepperoni: false,
  lettuce: true,
  tomato: true
}
*/  