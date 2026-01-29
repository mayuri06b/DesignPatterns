class BubbleSort {
    sort() {
        console.log(`Bubble sort Implemented`);
    }
}
class QuickSort {
    sort() {
        console.log(`Quick sort Implemented`);
    }
}

class Sorter {
    constructor(sort) {
        this._sort = sort;
    }
    setSorter(sort) {
        this._sort = sort;
    }
    sortElements() {
        this._sort.sort();
    }
}

const sorter = new Sorter(new BubbleSort);
sorter.sortElements();
sorter.setSorter(new QuickSort);
sorter.sortElements();