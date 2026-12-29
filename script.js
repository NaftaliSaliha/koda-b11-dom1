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

const box = $(".result");
const arr = [];

const form = $("form");
form.on("submit", function (event) {
    event.preventDefault();

    const data = Object.fromEntries(new URLSearchParams($(this).serialize()).entries());
    arr.push(data);
    box.empty();

    arr.forEach((e) => {
        const div = $("<div>");
        div.addClass("result-container");

        e.celcius = parseInt(e.celcius);

        if (Number.isFinite(e.celcius)) {
            const celcius = $("<span>");
            celcius.text("Celcius: " + e.celcius);

            const fahrenheit = $("<span>");
            fahrenheit.text("Fahrenheit: " + formula.f(e.celcius));

            const kelvin = $("<span>");
            kelvin.text("Kelvin: " + formula.k(e.celcius));

            const reamur = $("<span>");
            reamur.text("Reamur: " + formula.r(e.celcius));

            div.append(celcius, fahrenheit, kelvin, reamur);
        } else {
            const span = $("<span>");
            span.text("Input is invalid!");
            div.append(span);
        }

        box.append(div);
    })
})