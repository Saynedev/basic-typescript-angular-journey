export interface Product {
    description: string
    price: number
}

const phone: Product = {
    description: 'Nokia A1',
    price: 150.0
}
const { description: phoneDescription, price: phonePrice } = phone;

const table: Product = {
    description: 'Table',
    price: 350.0
}
const { description: tableDescription, price: tablePrice } = table;

interface taxCalculationOptions {
    product: Product[];
    tax: number;
}

export function taxCalculation( options: taxCalculationOptions ): [number, number] {

    const { product, tax } = options;

    let total = 0;
    product.forEach( ({ price }) => {
        total += price;
    });

    return [total, total * tax];
}

const shoppingCart = [phone, table];
const tax = 0.15;

const [total, taxAmount] = taxCalculation({
    product: shoppingCart,
    tax,
})



console.log('total', total );
console.log('total', taxAmount );

console.log('phone price:', phonePrice);
console.log('phone description:', phoneDescription);


console.log('table price:', tablePrice);
console.log('table description:', tableDescription);


export {};