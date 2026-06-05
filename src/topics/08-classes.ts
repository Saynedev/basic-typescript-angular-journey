export class Person {
    //public name: string;
    //public address: string;

    constructor( 
        public name: string, 
        public addres: string
    ){}
}

//export class Hero extends Person {

//    constructor(
//        public alterEgo: string,
//        public age: number,
//        public realName: string
//    ){
//            super(realName, 'New York');
//     }   
//}


export class Hero {

    constructor(
        public alterEgo: string,
        public age: number,
        public realName: string,
        public person: Person
    ){

     }
}

const person = new Person('Bruce Wayne', 'Gotham');

const ironman = new Hero('Ironman', 45, 'Tony Stark', person);

