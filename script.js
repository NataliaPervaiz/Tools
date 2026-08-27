let counterValue = 0;

const counterEl = document.getElementById("counterVal");

function changeCounter(delta) {

    counterValue += delta;

    counterEl.textContent = counterValue;
}

function resetCounter() {

    counterValue = 0;

    counterEl.textContent = counterValue;
}


function updateClock() {

    const now = new Date();

    const pad = function (n) {
        return String(n).padStart(2, "0");
    };

    document.getElementById("clockTime").textContent =
        `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    document.getElementById("clockDate").textContent =
        now.toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

updateClock();

setInterval(updateClock, 1000);


function randomColor() {

    const hex =
        "#" +
        Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0")
            .toUpperCase();

    document.getElementById("colorBox").style.background = hex;

    document.getElementById("colorLabel").textContent = hex;
}

randomColor();


let calcCurrent = "0";

let calcPrevious = null;

let calcOperator = null;

let calcResetNext = false;

const calcScreen =
    document.getElementById("calcScreen");


function calcRender() {

    calcScreen.textContent = calcCurrent;
}


function calcNum(n) {

    if (calcResetNext) {

        calcCurrent = "0";

        calcResetNext = false;
    }

    if (
        n === "." &&
        calcCurrent.includes(".")
    ) {

        return;
    }

    calcCurrent =
        calcCurrent === "0" && n !== "."
            ? n
            : calcCurrent + n;

    calcRender();
}


function calcOp(op) {

    if (
        calcOperator &&
        !calcResetNext
    ) {

        calcEquals();
    }

    calcPrevious = calcCurrent;

    calcOperator = op;

    calcResetNext = true;
}


function calcEquals() {

    if (
        calcOperator === null ||
        calcPrevious === null
    ) {

        return;
    }

    const a = parseFloat(calcPrevious);

    const b = parseFloat(calcCurrent);

    let result;

    switch (calcOperator) {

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

            result =
                b === 0
                    ? "Error"
                    : a / b;

            break;
    }

    calcCurrent = String(result);

    calcOperator = null;

    calcPrevious = null;

    calcResetNext = true;

    calcRender();
}


function calcClear() {

    calcCurrent = "0";

    calcPrevious = null;

    calcOperator = null;

    calcResetNext = false;

    calcRender();
}


function calcBackspace() {

    calcCurrent =
        calcCurrent.length > 1
            ? calcCurrent.slice(0, -1)
            : "0";

    calcRender();
}


function calcPercent() {

    calcCurrent =
        String(
            parseFloat(calcCurrent) / 100
        );

    calcRender();
}


const todoInput =
    document.getElementById("todoInput");

const todoList =
    document.getElementById("todoList");


function addTodo() {

    const text =
        todoInput.value.trim();

    if (!text) {

        return;
    }

    const li =
        document.createElement("li");

    const span =
        document.createElement("span");

    span.textContent = text;

    span.onclick = function () {

        li.classList.toggle("done");
    };


    const del =
        document.createElement("button");

    del.textContent = "Remove";

    del.onclick = function () {

        li.remove();
    };


    li.appendChild(span);

    li.appendChild(del);

    todoList.appendChild(li);

    todoInput.value = "";

    todoInput.focus();
}


todoInput.addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Enter") {

            addTodo();
        }

    }
);


let swElapsed = 0;

let swTimer = null;

let swRunning = false;

const swDisplay =
    document.getElementById("swDisplay");


function swFormat(ms) {

    const centis =
        Math.floor((ms % 1000) / 10);

    const secs =
        Math.floor(ms / 1000) % 60;

    const mins =
        Math.floor(ms / 60000);

    const pad = function (n) {

        return String(n).padStart(2, "0");
    };

    return `${pad(mins)}:${pad(secs)}.${pad(centis)}`;
}


function swStart() {

    if (swRunning) {

        return;
    }

    swRunning = true;

    const startTime =
        Date.now() - swElapsed;

    swTimer =
        setInterval(function () {

            swElapsed =
                Date.now() - startTime;

            swDisplay.textContent =
                swFormat(swElapsed);

        }, 10);
}


function swStop() {

    swRunning = false;

    clearInterval(swTimer);
}


function swReset() {

    swRunning = false;

    clearInterval(swTimer);

    swElapsed = 0;

    swDisplay.textContent =
        swFormat(0);
}


function generatePassword() {

    const length =
        parseInt(
            document.getElementById("pwLength").value,
            10
        );

    const useUpper =
        document.getElementById("pwUpper").checked;

    const useNumbers =
        document.getElementById("pwNumbers").checked;

    const useSymbols =
        document.getElementById("pwSymbols").checked;


    let chars =
        "abcdefghijklmnopqrstuvwxyz";


    if (useUpper) {

        chars +=
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }


    if (useNumbers) {

        chars +=
            "0123456789";
    }


    if (useSymbols) {

        chars +=
            "!@#$%^&*()_+-=[]{}";
    }


    let pw = "";


    for (
        let i = 0;
        i < length;
        i++
    ) {

        pw +=
            chars.charAt(
                Math.floor(
                    Math.random() *
                    chars.length
                )
            );
    }


    document.getElementById("pwOutput")
        .textContent = pw;
}


function calcBMI() {

    const heightCm =
        parseFloat(
            document.getElementById("bmiHeight").value
        );

    const weightKg =
        parseFloat(
            document.getElementById("bmiWeight").value
        );

    const resultEl =
        document.getElementById("bmiResult");


    if (
        !heightCm ||
        !weightKg ||
        heightCm <= 0 ||
        weightKg <= 0
    ) {

        resultEl.textContent =
            "Please enter valid height and weight.";

        return;
    }


    const heightM =
        heightCm / 100;


    const bmi =
        weightKg /
        (heightM * heightM);


    let category;


    if (bmi < 18.5) {

        category = "Underweight";

    } else if (bmi < 25) {

        category = "Normal weight";

    } else if (bmi < 30) {

        category = "Overweight";

    } else {

        category = "Obese";
    }


    resultEl.textContent =
        `BMI: ${bmi.toFixed(1)} — ${category}`;
}


function toggleTheme() {

    const body =
        document.body;

    const themeButton =
        document.getElementById("themeToggle");


    body.classList.toggle("bright-mode");


    if (
        body.classList.contains("bright-mode")
    ) {

        themeButton.textContent =
            "🌙 Night";

    } else {

        themeButton.textContent =
            "☀️ Bright";
    }
}