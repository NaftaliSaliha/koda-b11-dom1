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

const box = document.querySelector(".result");
const arr = [];

const form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = new FormData(event.target);

    arr.push(Object.fromEntries(data.entries()));

    box.replaceChildren();

    arr.forEach((e) => {
        const div = document.createElement("div");
        div.setAttribute("class", "result-container");

        e.celcius = parseInt(e.celcius);

        if (Number.isFinite(e.celcius)) {
            const celcius = document.createElement("span");
            celcius.textContent = "Celcius: " + e.celcius;

            const fahrenheit = document.createElement("span");
            fahrenheit.textContent = "Fahrenheit: " + formula.f(e.celcius);

            const kelvin = document.createElement("span");
            kelvin.textContent = "Kelvin: " + formula.k(e.celcius);

            const reamur = document.createElement("span");
            reamur.textContent = "Reamur: " + formula.r(e.celcius);

            div.append(celcius, fahrenheit, kelvin, reamur);
        } else {
            const span = document.createElement("span");
            span.textContent = "Input is invalid!";
            div.append(span);
        }

        box.append(div);
    })

    console.log(arr)
})