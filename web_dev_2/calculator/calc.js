// this gets all the number buttons
const numberButton = document.querySelectorAll('.numbers');
const display = document.getElementsByClassName("input")[0];
const operators = document.querySelectorAll('.op');
const equalButton = document.getElementsByClassName("equal_to")[0];
const clearButton = document.getElementsByClassName("clear")[0];
const piButton = document.getElementsByClassName("pi")[0];
const dotButton = document.getElementsByClassName("dot")[0];
const sinButton = document.getElementsByClassName("sin")[0];
const radButton = document.getElementsByClassName("rad")[0];
const modeIndicator = document.getElementsByClassName("mode-indicator")[0];

var prevOp = '';
var firstNum = 0;
var dotCount = 0;
var isRad = false;
var angle = null;

clearButton.addEventListener("click", () => { 
    display.value = "0";
    prevOp = '';
    firstNum = 0;
    secondNum = 0;
});

// this iterate through the list of number buttons
numberButton.forEach(button => {
    // this adds a click event listener to each button
    button.addEventListener("click", (e) => {
        // just to test
        if (display.value === "0") {
            display.value = e.target.innerHTML;
        } else {
            display.value = display.value + e.target.innerHTML;
        }
    });
});

// 
operators.forEach(operatorButton => {
    operatorButton.addEventListener("click", (e) => {
        op = e.target.innerHTML;
        if (display.value.includes('+') ||
            display.value.includes('-') ||
            display.value.includes('x') ||
            display.value.includes('÷') ||
            display.value.includes('%') ||
            display.value.includes('^')) {
            display.value = display.value.split().map(str => str.replaceAll(prevOp, op))
            prevOp = op;
        } else {
            firstNum = parseFloat(display.value);
            display.value = display.value + op;
            prevOp = op;
        }
    });
});

piButton.addEventListener("click", () => { 
    if (display.value === "0") {
        display.value = Math.PI;
    } else {
        if (prevOp === '') {
            alert("Please select an operator first");
        } else {
            display.value = display.value + Math.PI;
        }
    }
});

radButton.addEventListener("click", () => {
    isRad = !isRad;
    modeIndicator.innerHTML = isRad ? "DEG" : "RAD";
 });

sinButton.addEventListener("click", () => {
    if (angle === null) {
        angle = display.value;
    }

    let result;
    if (isRad) { 
        if (angle === '0') {
            // radians to degrees conversion
            result = Math.sin(0 * Math.PI / 180)
            display.value = "sin(" + angle + ") = " + result.toFixed(4);
        } else {
            ;
            result = Math.sin(parseFloat(angle) * Math.PI / 180);
            display.value = "sin(" + angle + ") = " + result.toFixed(4);
        }
    } else {
        if (angle === '0') {
            //  radians
            result = Math.sin(0);
            display.value = "sin(" + angle + ") = " + result.toFixed(4);
        } else {
            result = Math.sin(parseFloat(angle));
            display.value = "sin(" + angle + ") = " + result.toFixed(4);
        }
    }
 })

dotButton.addEventListener("click", () => { 
    if (dotCount === 0) {
        display.value = display.value + '.';
        dotCount = dotCount + 1;
    } else {
        if (prevOp === '') {
            alert("You can't use more than one decimal point in a number");
        } else {
            if (prevOp !== '' && dotCount === 1) {
                display.value = display.value + '.';
                dotCount = dotCount + 1;
            }
        }
    }
});

equalButton.addEventListener("click", () => { 
    let startIndex = display.value.indexOf(prevOp) + 1;
    let endIndex = display.value.length;
    secondNum = parseFloat(display.value.slice(startIndex, endIndex));

    switch (prevOp) {
        case '+':
            display.value = firstNum + secondNum;
            break;
        case '-':
            display.value = firstNum - secondNum;
            break;
        case 'x':
            display.value = firstNum * secondNum;
            break;
        case '÷':
            display.value = firstNum / secondNum;
            break;
        case '%':
            display.value = firstNum % secondNum;
            break;
        case '^':
            display.value = firstNum ** secondNum;
            break;
        default:
            break;
    }
    
});


