

export function whatsMyType<T>(argument: T): T{
    return argument
}

const amiString = whatsMyType<String>('Hello world');
const amiNumber = whatsMyType<number>(42);
const amiBoolean = whatsMyType<boolean>(true);
const amiArray = whatsMyType<number[]>([1, 2, 3]);


console.log( amiString.split(' ') );
console.log( amiNumber.toFixed(2) );
console.log( amiBoolean.valueOf() );
console.log( amiArray.join('-') );
