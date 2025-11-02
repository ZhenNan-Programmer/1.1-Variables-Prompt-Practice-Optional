// BMI (Body Mass Index
const height = prompt('What is your height (metres)? ');
const weight = prompt('What is your weight (kg)? ');
const floatHeight = parseFloat(height);
const floatWeight = parseFloat(weight);

const bmi = parseFloat(floatWeight / floatHeight ** 2);
// const bmi = parseFloat(floatWeight / (floatHeight * floatHeight));
console.log(`Your BMI is ${bmi.toFixed(1)}`);
