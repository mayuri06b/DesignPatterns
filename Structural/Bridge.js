class Circle {
    constructor(theme) {
        this.theme = theme;
    }
    makeCircle(){
        console.log(`This is a ${this.theme.getTheme()} Circle`);
    }
}

class Square {
    constructor(theme) {
        this.theme = theme;
    }
    makeSquare(){
        console.log(`This is a ${this.theme.getTheme()} Square`);
    }
}

// Theme -> inteface

class Red {
    getTheme() {
        return 'red';
    }
}

class Blue {
    getTheme() {
        return 'blue';
    }
}

// Usage 
const redTheme = new Red();
const Shape = new Circle(redTheme);
Shape.makeCircle();