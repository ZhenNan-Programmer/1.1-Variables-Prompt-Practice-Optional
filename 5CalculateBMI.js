// BMI (Body Mass Index
const height = prompt('Height: ');
const weight = prompt('Weight: ');

const bmi = weight / height ** 2;
// const bmi = weight / height * height;
console.log(`Your BMI is ${bmi}`);