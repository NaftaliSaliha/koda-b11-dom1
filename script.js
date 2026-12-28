const formula = {
    f: (c) => {
        return c * 9 / 5 + 32
    },

    k: (c) => {
        return c + 273.15
    },

    r: (c) => {
        return c * 4 / 5
    }
}

const box = document.querySelector(".box");

const form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const div = document.createElement("div");
    div.setAttribute("class", "result-container");

    const celcius = document.createElement("span");
    celcius.textContent = "Celcius: " + event.target.celcius.value;

    const fahrenheit = document.createElement("span");
    fahrenheit.textContent = "Fahrenheit: " + formula.f(event.target.celcius.value);

    const kelvin = document.createElement("span");
    kelvin.textContent = "Kelvin: " + formula.k(event.target.celcius.value);

    const reamur = document.createElement("span");
    reamur.textContent = "Reamur: " + formula.r(event.target.celcius.value);

    div.append(celcius, fahrenheit, kelvin, reamur);

    box.append(div);
})