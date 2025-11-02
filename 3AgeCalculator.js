const age = parseFloat(prompt('What is your age?'));
const years = parseFloat(prompt('Add a years (number): '));

console.log(`In ${years} years time, I turn from ${age} to ${age + years}`);

// Challenge
console.log('Challenge Question');
const age2 = parseFloat(prompt('What is your age?'));
const years2 = parseFloat(prompt('Add a number: '));
const currentYears = parseFloat(prompt('What is current year?'));

console.log(
  `In ${years2} years time, I turn from ${age2} to ${age2 + years2} in ${
    currentYears + years2
  }`
);