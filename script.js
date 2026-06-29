const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "AC") {

            display.value = "";

        }

        else if (value === "DEL") {

            display.value = display.value.slice(0, -1);

        }

        else if (value === "=") {

            try {

                display.value = eval(display.value);

            }

            catch {

                display.value = "Error";

                setTimeout(() => {

                    display.value = "";

                }, 1000);

            }

        }

        else {

            display.value += value;

        }

    });

});

// Keyboard Support

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {

        display.value += key;

    }

    else if (key === "Enter") {

        try {

            display.value = eval(display.value);

        }

        catch {

            display.value = "Error";

            setTimeout(() => {

                display.value = "";

            }, 1000);

        }

    }

    else if (key === "Backspace") {

        display.value = display.value.slice(0, -1);

    }

    else if (key === "Escape") {

        display.value = "";

    }

});