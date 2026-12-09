const zero = document.getElementById("0");
const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const display = document.getElementById("display-res");
const addbtn = document.getElementById("addbtn");
const subtractbtn = document.getElementById("subtractbtn");
const multiplybtn = document.getElementById("multiplybtn");
const dividebtn = document.getElementById("dividebtn");
const numbtns = [zero, one, two, three, four, five, six, seven, eight, nine];
const operatorbtns = [addbtn, subtractbtn, multiplybtn, dividebtn];
const equalbtn = document.getElementById("equaltobtn");
const clearbtn = document.getElementById("clear");

let numA = null;
let numB = null;
let operator;

numbtns.forEach((numbtn) => {
  numbtn.addEventListener("click", () => {
    if (numA !== null) {
      numB = numbtn.id;
      display.innerText = numB;
      console.log("NumB val:", numB);
    } else {
      numA = numbtn.id;
      display.innerText = numA;
      console.log("NumA val:", numA);
    }
  });
});

operatorbtns.forEach((operatorbtn) => {
  operatorbtn.addEventListener("click", () => {
    operator = operatorbtn.innerText;
    display.innerText = operator;
    console.log("operator val:", operator);
  });
});

equalbtn.addEventListener("click", () => {
  let result = operate(numA, operator, numB);
  display.innerText = result;
});

clearbtn.addEventListener("click", () => {
  display.innerText = "";
});

function add(operandA, operandB) {
  const sum = Number(operandA) + Number(operandB);
  console.log(sum);
  return sum;
}

function subtract(operandA, operandB) {
  const diff = operandA - operandB;
  console.log(diff);
  return diff;
}
function multiply(operandA, operandB) {
  const product = operandA * operandB;
  console.log(product);
  return product;
}
function divide(operandA, operandB) {
  if (operandB != 0) {
    const res = operandA / operandB;
    console.log("DIVIDE:", res);
    return res;
  }
}
function operate(num1, operator, num2) {
  if (operator == "+") {
    return add(num1, num2);
  } else if (operator == "-") {
    return subtract(num1, num2);
  } else if (operator == "*") {
    return multiply(num1, num2);
  } else {
    return divide(num1, num2);
  }
}
