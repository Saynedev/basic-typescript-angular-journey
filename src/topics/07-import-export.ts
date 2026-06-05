import { type Product, taxCalculation } from './06-function-destructuring'


const shoppingCart: Product[] = [
    {
        description: 'Nokia A1',
        price: 150.0
    },
    {
        description: 'Table',
        price: 350.0
    }

]

const [total, tax] = taxCalculation({
    product: shoppingCart,
    tax: 0.15
});

console.log('total', total );
console.log('tax', tax );