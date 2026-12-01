/**
 * Mutiplcation table 
 */

function multiplicationTable(n) {

    let mul = 1;
    for (let i = 1; i <= 12; i++) {
        let row = '';   
        mul = n * i;
        row += `${n} x ${i} = ${mul}`;
        console.log(row);

    }
}

multiplicationTable(15);