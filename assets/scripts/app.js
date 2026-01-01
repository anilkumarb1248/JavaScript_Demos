// We can import default exports with any name
import apiKey from "./utils.js";
// We should use the same names for named exports
import { apiKey1, apiKey2, findSum } from "./utils.js";
// We can also imports all at once as below
//import apiKey, { apiKey1, apiKey2, findSum } from "./utils.js";

console.log("JavaScript code from app.js file");
console.log(apiKey);
console.log(apiKey1);
console.log(apiKey2);
console.log(findSum(10, 20));

// ******* Grouping multiple exports into one object
console.log("Grouping multiple exports into one object");
import * as util from "./utils.js";
console.log(util.default);
console.log(util.apiKey1);
console.log(util.apiKey2);
console.log(util.findSum(10, 20));

// ****** Using alias names while importing
// We can only use alias names for named export, for default exports we already can use any name we want.
console.log("Using alias names while importing");

import key, {
  apiKey1 as key1,
  apiKey2 as key2,
  findSum as sum,
} from "./utils.js";
console.log(key);
console.log(key1);
console.log(key2);
console.log(sum(10, 20));

// ********* Arrow functions with object return

const sumNumbers = () => 2 + 3;
console.log(sumNumbers());
// const userObj = () => {name: "anil", age: 35} // braces will treat as object curly braces, not object
const userObj = () => ({ name: "anil", age: 35 }); // Need to wrap it in the paranthesis
console.log(userObj());

// map method
const names = ["anil", "Manasvi", "Hithiksha", "Shreetan"];

const index = names.findIndex((name) => name === "Hithiksha");
console.log("Index at: ", index);

const added1 = names.map((item) => item + "1");
console.log(added1);
const namesObjects = names.map((item) => ({ name: item }));
console.log(namesObjects);
console.log(JSON.stringify(namesObjects));

// ********** Array Destructuring

const nameArray = ["Anil", "Bndari"];
// const firstName = nameArray[0];
// const lastName = nameArray[1];
// console.log(firstName + " " + lastName);

// With Array Destructuring
const [firstName, lastName] = nameArray;
console.log(firstName + " " + lastName);

// ********** Object Destructuring
const user = { name: "Anil", age: 35 };

// const name = user.name;
// const age = user.age;
// console.log(name + " - " + age);

// We have to use the same user object keys for object destructuring
const { name, age } = user;
console.log(name + " - " + age);

// We can also give alias names
const { name: personName, age: personAge } = user;

console.log(personName + " - " + personAge);

// ** destructuring in function parameters

function userWithoutDestructuring(user) {
  console.log(user.name);
  console.log(user.age);
}
const user1 = { name: "Anil", age: 35 };
userWithoutDestructuring(user1);

function userWitDestructuring({ name, age }) {
  console.log(name);
  console.log(age);
}
userWitDestructuring(user1);

// ******** Array ... Spread Operator
const firstArray = ["A", "B", "C"];
const secondArray = ["D", "E", "F"];

// const combinedArray = [firstArray, secondArray];
// console.log(combinedArray); // If we do so, the new array will have inner arrays

const combinedArray = [...firstArray, ...secondArray];
console.log(combinedArray); // ['A', 'B', 'C', 'D', 'E', 'F']

const object1 = { name: "Anil", age: "35" };
const object2 = { salary: 100000, email: "anil@gmail.com" };

// const combinedObject = { object1, object2 };
// console.log(combinedObject);

const combinedObject = { ...object1, ...object2 };
console.log(combinedObject);
// {name: 'Anil', age: '35', salary: 100000, email: 'anil@gmail.com'}

const adminObject = { isAdmin: true, ...object1, ...object2 };
console.log(adminObject);
//{isAdmin: true, name: 'Anil', age: '35', salary: 100000, email: 'anil@gmail.com'}

// const userInput = prompt("Enter some data");
// console.log(userInput);
