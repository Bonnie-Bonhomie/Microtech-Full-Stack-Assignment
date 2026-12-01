
/**
 * Object logic
 * Array with object
 * 
 */

const students = [
    {name: "Ada", score: 82, course: "Web"},
    {name: "Tolu", score: 45, course: "Python"},
    {name: "Chidi", score: 91, course: "Web"},
    {name: "Bola", score: 60, course: "Python"},
];

let highScorer = [];
function getAverage(students){
    let total = 0;
    
    students.forEach((student)=>{
        total += student.score;
    });
    return total / students.length;
}

students.forEach((student)=>{
    if(student.score >= 50){
        highScorer.push(student.name);
    }
});


console.log(getAverage(students));
console.log(highScorer.join(', '));

let upperName = students.map((student)=>{
    return student.name.toUpperCase();
});

console.log(upperName);

