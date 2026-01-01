let numbers = [1, 2, 3, 4, 5];

//Find the sum of all numbers
let initialValue = 5;
let sumOfDigits = numbers.reduce(function (
  total,
  currentValue,
  currentIndex,
  arr
) {
  let message = `Total: ${total}, Current Value: ${currentValue}, Current Index: ${currentIndex}`;
  console.log(message);
  return total + currentValue;
},
initialValue);

console.log("Numbers: " + numbers);
console.log("Sum of Digits: " + sumOfDigits);
