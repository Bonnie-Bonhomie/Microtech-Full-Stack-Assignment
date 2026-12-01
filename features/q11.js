/**
 * Array Functions
 * Filtering
 * Mappings
 */

let studentNames = ["John", "Jane", "Jack", "Jill", "James", "Jenny"];

studentNames.push("Jerry"); // Add a new student name to the end of the array
console.log(studentNames);

studentNames.shift(0,1); 
// Remove the last student name from the array
console.log(studentNames);

studentNames.forEach((name) => {
  console.log(name);
});

let score = [45, 78, 90, 62, 55];

let filterdScore = score.filter((s)=>{
    return s >= 50;
})

console.log(filterdScore);

let bonusScore = score.map((s)=>{
    return s + 5;
});

function calculateAverage(arr){
    let total = 0;
    arr.forEach((s)=>{
        total += s;
    });
    return total / arr.length;
}

console.log(bonusScore);
console.log(calculateAverage(bonusScore));
