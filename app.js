const increaseButtonEl = document.querySelector(".counter_button--increase");
const decreaseButtonEl = document.querySelector(".counter_button--decrease");
const resetButtonEl = document.querySelector(".counter_reset-button");
const counterValueEl = document.querySelector(".counter_value");
const messageEl = document.querySelector(".counter_message");

const MAX_VALUE = 5; // maximum number
const MIN_VALUE = 0; // optional minimum

increaseButtonEl.addEventListener("click", function () {
    let currentValue = +counterValueEl.textContent;

    if (currentValue < MAX_VALUE) {
        currentValue++;
        counterValueEl.textContent = currentValue;
        messageEl.textContent = ""; // clear message if below max
    }

    if (currentValue === MAX_VALUE) {
        messageEl.textContent = "Maximum value reached"; // show message
        increaseButtonEl.style.pointerEvents = "none";    // disable button
        increaseButtonEl.style.opacity = "0.3";          // fade button
    }
});

decreaseButtonEl.addEventListener("click", function () {
    let currentValue = +counterValueEl.textContent;

    if (currentValue > MIN_VALUE) {
        currentValue--;
        counterValueEl.textContent = currentValue;
    }

    // Re-enable increase button if below max
    if (currentValue < MAX_VALUE) {
        increaseButtonEl.style.pointerEvents = "auto";
        increaseButtonEl.style.opacity = "1";
        messageEl.textContent = "";
    }
});

resetButtonEl.addEventListener("click", function () {
    counterValueEl.textContent = 0;
    messageEl.textContent = "";
    increaseButtonEl.style.pointerEvents = "auto";
    increaseButtonEl.style.opacity = "1";
});