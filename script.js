const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentDisplay.textContent = currentInput;
    previousDisplay.textContent = previousInput;
}

function appendNumber(number) {
    if (shouldResetScreen) {
        currentInput = "0";
        shouldResetScreen = false;
    }

    if (number === "." && currentInput.includes(".")) return;

    if (number === "." && currentInput === "0") {
        currentInput = "0.";
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldResetScreen = true;

    updateDisplay();
}

function calculate() {
    if (operator === null || shouldResetScreen) return;

    const first = parseFloat(previousInput);
    const second = parseFloat(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            if (second === 0) {
                currentInput = "Error";
                previousInput = "";
                operator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;
        case "%":
            result = first % second;
            break;
    }

    currentInput = String(Number(result.toPrecision(12)));
    previousInput = "";
    operator = null;
    shouldResetScreen = true;

    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldResetScreen) return;

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

function changeSign() {
    if (currentInput === "0" || currentInput === "Error") return;

    currentInput = String(parseFloat(currentInput) * -1);
    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

actionButtons.forEach(button => {
    button.addEventListener("click", () => {
        switch (button.dataset.action) {
            case "clear":
                clearCalculator();
                break;
            case "delete":
                deleteNumber();
                break;
            case "calculate":
                calculate();
                break;
            case "sign":
                changeSign();
                break;
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    } else if (event.key === ".") {
        appendNumber(".");
    } else if (["+", "-", "*", "/", "%"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();