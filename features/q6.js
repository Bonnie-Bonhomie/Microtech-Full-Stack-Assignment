

function reverseWords(sentence){
  rev =  sentence.split(' ');
  console.log(rev.length);
  rev.reverse();
  
    return rev.join(' ');
}


console.log(reverseWords('I love javascript'));
console.log(reverseWords('Hello Big World'));


