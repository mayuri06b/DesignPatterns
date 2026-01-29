class EditorMomento {
    constructor(content)  {
        this._content = content;
    }
    getContent() {
        return this._content;
    }
}

class Editor {
    constructor(){
        this.content = '';
    }
    type(words) { 
        this.content += `${words}`;
    }
    restore (momento){
        this.content = momento.getContent();
    }
    save() {
        return new EditorMomento(this.content);
    }
}

const editor = new Editor();
editor.type('Hello1');
const momento1 = editor.save();
console.log(momento1.getContent());