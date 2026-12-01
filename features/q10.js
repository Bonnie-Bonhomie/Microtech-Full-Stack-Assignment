
/**
 * 
 * Greeting function that takes a name as an argument and returns a greeting message.
 * 
 * ledger calculation logic function
 * 
 */

function greet(name) {
    return `Hello, ${name}!`;
}

function isEven(num) {
    if (num % 2 === 0) {
        return true;
    }else{
        return false;
    }
}

function calculatePrice(price, quantity) {
    let total = 0;
    total = price * quantity;
    return total;
}

console.log(greet("Temitayo"));
console.log(isEven(10));
console.log(calculatePrice(1500, 4));
