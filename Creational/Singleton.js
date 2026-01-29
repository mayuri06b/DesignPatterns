// const singleton = (function (){
//     const secretInformation = "Top Secret Data";
//     const name = "SingletonInstance";
//     const getName = () => name;
//     return {
//         getName
//     }
// }());

// eager Initialization

// console.log(singleton.secretInformation);
// console.log(singleton.name);
// console.log(singleton.getName());

// const a = singleton;
// const b = singleton;
// console.log(a === b);


// lazy Initialization
const singleton = (function () {
    let instance;

    function createInstance() {
        const secretInformation = "Top Secret Data";
        const name = "SingletonInstance";
        const getName = () => name;
        return {
            getName
        };
    }

    return {
        getInstance: function () {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
}());

const instance1 = singleton.getInstance();
const instance2 = singleton.getInstance();

console.log(instance1 === instance2); // true
