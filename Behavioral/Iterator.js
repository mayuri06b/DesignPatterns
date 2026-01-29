// Iterator
class NameCollection {
    constructor(names) {
        this.names = names;
    }
    createIterator() {
        return new Iterator(this);
    }
}

class Iterator {
    constructor(collection) {
        this.collection = collection;
        this.index = 0;
    }
    next() {
        return this.collection.names[this.index++];
    }
    hasNext() {
        return this.index < this.collection.names.length;
    }
}

const collection = new NameCollection(['Sa', 'Re', 'Ga', 'Ma']);
const iter = collection.createIterator();
while(iter.hasNext()) {
    console.log(iter.next());
}