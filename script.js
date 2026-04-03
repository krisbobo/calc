let num1 = 0;
let num2 = 0;
let operators = ['+', '-', '÷', 'x'];
const display = document.querySelector('.display');
const pressedOperators = document.querySelectorAll('.pressed');
const clearBtn = document.querySelector('#ac-btn');


const addition = (num1, num2) => num1 + num2;
const subtraction = (num1, num2) => num1 - num2;
const division = (num1, num2) => num1 / num2;
const multiplication = (num1, num2) => num1 * num2;

function operate(numA, arr, numB) {
  let result = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === '+') {
      result += addition(numA, numB);
    } else if (arr[i] === '-') {
      result += subtraction(numA, numB);
    } else if (arr[i] === 'x') {
      result += multiplication(numA, numB);
    } else if (arr[i] === '÷') {
      result += division(numA, numB);
    }
  }
  return result;
}