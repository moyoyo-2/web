const previousScreen = document.getElementById(`previous`);
const currentScreen = document.getElementById(`current`);
const buttons = document.querySelectorAll(`button`);

let currentInput = `0`;
let previousInput = ``;
let operation = null;
let resetScreen = false;

buttons.forEach(button => {
    button.addEventListener(`click`, () => {

        if (button.hasAttribute("data-number")) {
            appendNumber(button.getAttribute("data-number"));
        } else if (button.hasAttribute("data-action")) {
            handleAction(button.getAttribute("data-action"));
        }
        updateDisplay();
    });
});

function appendNumber(number) {
    if (currentInput === "0" || resetScreen) {
        currentInput = number;
        resetScreen = false;
    } else {
        if (number === "." && currentInput.includes(".")) {
            return;
        }
        currentInput += number;
    }
}

const actionHandlers = {
    clear: () => {
        currentInput = "0";
        previousInput = "";
        operation = null;
        resetScreen = false;
    },
    delete: () => {
        if (currentInput.length === 1 || resetScreen) {
            currentInput = "0";
        } else {
            currentInput = currentInput.slice(0, -1);
        }
    },
    percent: () => {
        currentInput = String(parseFloat(currentInput) / 100);
    },
    add: () => chooseOperation("add"),
    subtract: () => chooseOperation("subtraction"),
    multiply: () => chooseOperation("multiply"),
    divide: () => chooseOperation("divide"),
    calculate: () => compute()
};

function handleAction(action) {
    if (actionHandlers[action]) {
        actionHandlers[action] ();
    }
}

function chooseOperation(op) {
    if (currentInput === "") {
        return;
    }
    if (previousInput !== "") {
        compute();
    }
    operation = op;
    previousInput = currentInput;
    resetScreen = true;
}

const mathOperation = {
    add: (prev, current) =>  prev + current,
    subtract:  (prev, current) => prev - current,
    multiply: (prev, current) => prev * current,
    divide: (prev, current) => {
        if (current === 0) {
            return "Error";
        }
        return prev / current; 
    }
};

function compute() {
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
   if (
    isNaN(prev) ||
    isNaN(current) ||
    !mathOperation[operation]
   ) {
    return;
   }

   const calculation = mathOperation[operation](prev, current);
   currentInput = String(calculation);
   previousInput = "";
   operation = null;
   resetScreen = true;
}

function getDisplayNumber(number) {
    if (number === "Error") {
        return "Error";
    }
    const stringNumber = number.toString();
    const parts = stringNumber.split(".");
    const integerPart = parts[0];
    const decimalPart = parts[1];

    const integerDigits = parseFloat(integerPart);
    let integerDisplay;

    if (isNaN(integerDigits)) {
        integerDisplay = "";
    } else {
        integerDisplay = integerDigits.toLocaleString("en", {
            maximumFractionDigits: 0
        });
    }
    if (decimalPart !== undefined) {
        return `${integerDisplay}.${decimalPart}`;
    }
    return integerDisplay;
}

function updateDisplay() {
    currentScreen.textContent = getDisplayNumber(currentInput);
    if (operation !== null) {
        const operatorSymbols = {
            add: "+",
            subtract: "-",
            multiply: "x",
            divide: "/"
        };
        const previousInputStr = getDisplayNumber(previousInput);
        previousScreen.textContent = 
        `${previousInputStr} ${operatorSymbols[operation]}`;
    } else {
        previousScreen.textContent = "";
    }
}