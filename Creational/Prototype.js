class Sheep {
    constructor(name, color, age) {
        this.name = name;
        this.color = color;
        this.age = age;
    }
    // getters and setters 
    getColor(){
        return this.color;
    }
    setColor(color){
        this.color = color;
    }
    getAge(){
        return this.age;
    }
    setAge(age){
        this.age = age;
    }
    getName(){
        return this.name;
    }
    setName(name){
        this.name = name;
    }
    // clone method for copying from an existing object
}

class SheepPrototype{
    constructor(proto){
        this.prototype = proto;
    }
    clone(){
        return new Sheep(this.prototype.name, this.prototype.color, this.prototype.age)
    }
}

// usage 
const originalSheep = new Sheep('Dolly', 'White', 4);
const sheepPrototype = new SheepPrototype(originalSheep);

const clonnedSheep1 = sheepPrototype.clone();
clonnedSheep1.setName('Dolly Clone 1');
clonnedSheep1.setAge(2);

console.log(originalSheep);
console.log(clonnedSheep1);