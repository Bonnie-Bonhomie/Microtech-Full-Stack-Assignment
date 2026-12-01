
function sumTo(lastNum) {
    let sum = 0;
    for (let i = 1; i <= lastNum; i++) {
        sum += i;
    }
    return sum;
}

function sumEvenNumbers(lastNum) {
    let sum = 0;
    for (let i = 1; i <= lastNum; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

console.log(sumTo(5));
console.log(sumTo(100));
console.log(sumEvenNumbers(100));
