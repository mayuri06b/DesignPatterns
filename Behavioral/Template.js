class Template {
    create(){
        this.color();
        this.assemble();
        this.features();
    }
}

class IosMobile extends Template {
    color () {
        console.log(`Color is Red`);
    }
    assemble() {
        console.log(`Iphone Assembled`);
    }
    features() {
        console.log(`Ios Features added`);
    }
}


class AndroidMobile extends Template {
    color () {
        console.log(`Color is Blue`);
    }
    assemble() {
        console.log(`Andriod Assembled`);
    }
    features() {
        console.log(`Andriod Features added`);
    }
}

const phone1 = new AndroidMobile();
phone1.create();