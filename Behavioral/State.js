const defaultTransform = i => i;
const upperTransform = i => i.toUpperCase();
const lowerTransform = i => i.toLowerCase();

class Editor {
    constructor(transform) {
        this._transform = transform;
    }
    type(words) {
        console.log(this._transform(words));
    }
    setTransform(transform){
        this._transform = transform;
    }// change state
}

const editor = new Editor(defaultTransform);
editor.type('Hellow !!');

editor.setTransform(upperTransform);
editor.type('Hellow !!');

editor.setTransform(lowerTransform);
editor.type('Hellow !!');

editor.setTransform(defaultTransform);
editor.type('Hellow !!');