
let score = 150;
let grade = '';

if (score > 100 || score < 0) {
    console.log('Invalid score');
} else if (score >= 70) {
    grade = 'A';
} else if (score >= 50) {
    grade = 'B';
} else {
    grade = 'C';
}

console.log(`Your score is ${score} and your grade is ${grade}.`);

function checkOddEven(num) {
    if (typeof num !== 'number') {
        console.log('Please provide a valid number.');
        return;
    }
    if (num % 2 === 0) {
        console.log(`${num} is an even number.`);
    } else {
        console.log(`${num} is an odd number.`);
    }
}

checkOddEven(25);