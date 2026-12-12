
const display = document.querySelector("#result");
const buttons = document.querySelectorAll("button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let waitingForNumber = false;

function updateDisplay() {
    display.textContent = currentValue;
}

function calculate() {
    const a = Number(previousValue);
    const b = Number(currentValue);

    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                currentValue = "Erro";
                previousValue = null;
                operator = null;
                waitingForNumber = true;
                updateDisplay();
                return;
            }
            result = a / b;
            break;
    }

    currentValue = String(Number(result.toPrecision(10)));
    previousValue = null;
    operator = null;
    waitingForNumber = true;

    updateDisplay();
}

function handleButton(button) {
    const number = button.dataset.number;
    const action = button.dataset.action;
    const selectedOperator = button.dataset.operator;

    if (number !== undefined) {
    if (currentValue === "Erro") {
        currentValue = "0";
    }

    if (waitingForNumber) {
        currentValue = number;
        waitingForNumber = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else if (currentValue.length < 12) {
        currentValue += number;
    }
}
    else if (action === "clear") {
        currentValue = "0";
        previousValue = null;
        operator = null;
        waitingForNumber = false;
    }

    else if (action === "decimal") {
        if (waitingForNumber) {
            currentValue = "0";
            waitingForNumber = false;
        }

        if (!currentValue.includes(".")) {
            currentValue += ".";
        }
    }

    else if (action === "sign") {
        if (currentValue !== "0" && currentValue !== "Erro") {
            currentValue = String(Number(currentValue) * -1);
        }
    }

    else if (action === "percent") {
        currentValue = String(Number(currentValue) / 100);
    }

    else if (selectedOperator) {
        if (operator && !waitingForNumber) {
            calculate();
        }

        previousValue = currentValue;
        operator = selectedOperator;
        waitingForNumber = true;
    }

    else if (action === "equals") {
        if (operator && previousValue !== null) {
            calculate();
        }
    }

    updateDisplay();
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        handleButton(button);
    });
});
