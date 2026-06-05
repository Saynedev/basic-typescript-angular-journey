function classDecorator<T extends {new (...args:any[]): {}}>(
    constructor: any
){
    return class extends constructor {
        newProperty = 'New property';
        hello = 'override';
    }
}



class SuperClass {
    public myProperty: string = 'SAbc123';

    print(){
        console.log('Hello world');
    }
}

console.log( SuperClass)

const myClass = new SuperClass();
myClass.print();

