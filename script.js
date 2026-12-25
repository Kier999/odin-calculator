
// Calculator variables
let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;

// Display elements
const currentDisplay = document.querySelector("#current-display");
const previousDisplay = document.querySelector("#previous-display");

// Operator symbols
const symbols = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
};

// Basic mathematical functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error";
    }

    return a / b;
}

// Perform the selected operation
function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b);

        case "-":
            return subtract(a, b);

        case "*":
            return multiply(a, b);

        case "/":
            return divide(a, b);

        default:
            return b;
    }
}

// Update the calculator display
function updateDisplay() {
    currentDisplay.textContent = currentInput;
}

// Add a number to the display
function appendNumber(number) {
    if (
        currentInput === "0" ||
        currentInput === "Error" ||
        shouldResetDisplay
    ) {
        currentInput = number;
        shouldResetDisplay = false;

        if (operator === null) {
            previousDisplay.textContent = "";
        }
    }

    else if (currentInput.length < 15) {
        currentInput += number;
    }

    updateDisplay();
}

// Add a decimal point
function appendDecimal() {
    if (shouldResetDisplay || currentInput === "Error") {
        currentInput = "0";
        shouldResetDisplay = false;

        if (operator === null) {
            previousDisplay.textContent = "";
        }
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select a mathematical operator
function chooseOperator(selectedOperator) {
    if (currentInput === "Error") {
        return;
    }

    if (operator !== null && !shouldResetDisplay) {
        calculate();

        if (currentInput === "Error") {
            return;
        }
    }

    previousInput = currentInput;
    operator = selectedOperator;

    previousDisplay.textContent =
        previousInput + " " + symbols[operator];

    shouldResetDisplay = true;
}

// Calculate the result
function calculate() {
    if (
        operator === null ||
        previousInput === "" ||
        shouldResetDisplay
    ) {
        return;
    }

    const a = Number(previousInput);
    const b = Number(currentInput);

    const result = operate(operator, a, b);

    previousDisplay.textContent =
        previousInput + " " +
        symbols[operator] + " " +
        currentInput + " =";

    if (result === "Error" || !Number.isFinite(result)) {
        currentInput = "Error";
    }

    else {
        // Reduce floating-point errors
        currentInput = String(
            Number(result.toPrecision(12))
        );
    }

    operator = null;
    previousInput = "";
    shouldResetDisplay = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetDisplay = false;

    previousDisplay.textContent = "";

    updateDisplay();
}

// Delete the last number
function deleteNumber() {
    if (currentInput === "Error") {
        clearCalculator();
        return;
    }

    if (shouldResetDisplay) {
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

// Convert a number into a percentage
function percentage() {
    if (currentInput === "Error") {
        return;
    }

    if (operator !== null && shouldResetDisplay) {
        return;
    }

    currentInput = String(
        Number((Number(currentInput) / 100).toPrecision(12))
    );

    updateDisplay();
}

// Number button events
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// Operator button events
document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// Other button events
document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

document.querySelector('[data-action="decimal"]')
    .addEventListener("click", appendDecimal);

document.querySelector('[data-action="percent"]')
    .addEventListener("click", percentage);

document.querySelector('[data-action="equals"]')
    .addEventListener("click", calculate);

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        appendNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === ".") {
        appendDecimal();
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape" || key.toLowerCase() === "c") {
        clearCalculator();
    }

    else if (key === "%") {
        percentage();
    }

    else {
        return;
    }

    event.preventDefault();
});

// Initialize calculator
clearCalculator();
