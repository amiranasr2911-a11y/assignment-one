
"use strict";
// Question 1
const str = "123";
const result = Number(str) + 7;
console.log(result); 


// Question 2

function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return value;
}

console.log(checkFalsy(0)); 


// Question 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
}

// Question 4

const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers); 



// Question 5

function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

console.log(mergeArrays(array1, array2)); 



// Question 6
function getDayOfWeek(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day number";
  }
}

console.log(getDayOfWeek(2));



// Question 7
const strings = ["a", "ab", "abc"];

const lengths = strings.map((str) => str.length);

console.log(lengths); 


// Question 8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else if (num % 3 === 0) {
    return "Divisible by 3 only";
  } else if (num % 5 === 0) {
    return "Divisible by 5 only";
  } else {
    return "Not divisible by 3 or 5";
  }
}

console.log(checkDivisible(15)); 



// Question 9
const square = (num) => num * num;

console.log(square(5)); 



// Question 10
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}

const person = { name: 'John', age: 25 };

console.log(formatPerson(person)); 




// Question 11

function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sumAll(1, 2, 3, 4, 5)); 




// Question 12
function findLargest(arr) {
  return Math.max(...arr);
}

console.log(findLargest([1, 3, 7, 2, 4])); 




// Question 13

function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

delayedSuccess().then((message) => {
  console.log(message); 
});




// Question 14
function getKeys(obj) {
  return Object.keys(obj);
}

const data = { name: "John", age: 30 };
console.log(getKeys(data));




// Question 15
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));








