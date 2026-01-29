class Organization {
    constructor() {
        this.members = [];
    }
    addMembers(emp) {
        this.members.push(emp);
    }
    removeMembers() {
        this.members.pop();
    }
    getNetSalary() {
        let totalSalary = 0;
        this.members.forEach(mem => totalSalary += mem.getSalary());
        return totalSalary;
    }
}

class Developer {
    constructor(salary) {
        this.salary = salary;
    }
    getSalary() {
        return this.salary;
    }
}

class Designer {
    constructor(salary) {
        this.salary = salary;
    }
    getSalary() {
        return this.salary;
    }
}

// Usage 
const emp1 = new Developer(600);
const emp2 = new Designer(200);

const humC = new Organization();
humC.addMembers(emp1);
humC.addMembers(emp2);

console.log(`Total Salary: ${humC.getNetSalary()}`);
