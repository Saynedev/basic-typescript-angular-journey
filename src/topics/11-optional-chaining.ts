export interface Passenger{
    name: string;
    children?: string[];
}

const passenger1: Passenger = {
    name: "Santiago"
}

const passenger2: Passenger = {
    name: "Santiago",
    children: ['Sara', 'Santi'],
}

const printChildren = ( passenger: Passenger) => {

    //const howManyChildren = passenger.children?.length || 0;
    const howManyChildren = passenger.children!.length;


    console.log(passenger.name,howManyChildren);

    return howManyChildren;
}

printChildren( passenger1 );
printChildren( passenger2 );
