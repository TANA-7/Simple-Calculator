const display = document.getElementById("display");
const acBtn = document.getElementById("AC-btn");
const powerBtn = document.getElementById("power-btn");
const percentBtn = document.getElementById("percent-btn");
const divideBtn = document.getElementById("divide-btn");
const multiBtn = document.getElementById("multi-btn");
const minusBtn = document.getElementById("minus-btn");
const plusBtn = document.getElementById("plus-btn");
const dotBtn = document.getElementById("dot-btn");
const plusMinusBtn = document.getElementById("plus-minus-btn");
const equalBtn = document.getElementById("equal-btn");
const num0 = document.getElementById("num0");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");
const num4 = document.getElementById("num4");
const num5 = document.getElementById("num5");
const num6 = document.getElementById("num6");
const num7 = document.getElementById("num7");
const num8 = document.getElementById("num8");
const num9 = document.getElementById("num9");
const numbers = [num0, num1, num2, num3, num4, num5, num6, num7, num8, num9];

let number1 = "";
let number2 = "";
let currentOperation = "";
let sum = 0;

numbers.forEach((btn, index) => {
  btn.addEventListener("click", () => numClick(index));
});
function numClick(num) {
    if (num === "." && display.innerText.includes(".")) return;

    if (display.innerText === "0" && num !== ".") {
        display.innerText = num;
    } else {
        display.innerText += num;
    }

    if (currentOperation === "") {
        number1 += num.toString();
    } else {
        number2 += num.toString();
    }
}


dotBtn.addEventListener("click", () => numClick("."));

acBtn.addEventListener("click", () => {
  display.textContent = "0";
  sum = 0;
  currentOperation = "";
  number1 = "";
  number2 = "";
});

plusBtn.addEventListener("click", () => {
    number1 = display.textContent;
    currentOperation = "+";
    display.textContent = "0";
});

minusBtn.addEventListener("click", () => {
    number1 = display.textContent;
    currentOperation = "-";
    display.textContent = "0";
});

multiBtn.addEventListener("click", () => {
    number1 = display.textContent;
    currentOperation = "*";
    display.textContent = "0";
});

divideBtn.addEventListener("click", () => {
    number1 = display.textContent;
    currentOperation = "/";
    display.textContent = "0";
});

powerBtn.addEventListener("click", () => {
    number1 = display.textContent;
    currentOperation = "^";
    display.textContent = "0";
});

plusMinusBtn.addEventListener("click", () => {
  if (display.textContent !== "0") {
    if (display.textContent.startsWith("-")) {
      display.textContent = display.textContent.slice(1);
    } else {
      display.textContent = "-" + display.textContent;
    }

    if (currentOperation === "") {
      number1 = display.textContent;
    } else {
      number2 = display.textContent;
    }
  }
});
percentBtn.addEventListener("click", () => {
  if (currentOperation === "") {
    number1 = (parseFloat(number1) / 100).toString();
    display.textContent = number1;
  } else {
    number2 = (parseFloat(number2) / 100).toString();
    display.textContent = number2;
  }
});

equalBtn.addEventListener("click", () => {
    if (number1 === "" || number2 === "") return;

    const n1 = parseFloat(number1);
    const n2 = parseFloat(number2);

    switch (currentOperation) {
        case "+":
            sum = n1 + n2;
            break;
        case "-":
            sum = n1 - n2;
            break;
        case "*":
            sum = n1 * n2;
            break;
        case "/":
            sum = n2 !== 0 ? n1 / n2 : "Error";
            break;
        case "^":
            sum = Math.pow(n1, n2);
            break;
    }

    display.textContent = sum;
    number1 = sum.toString();
    number2 = "";
    currentOperation = "";
});

