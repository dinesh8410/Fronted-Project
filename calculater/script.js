
const inputBox = document.getElementById("inputBox");

// Get all buttons inside calculator
const buttons = document.querySelectorAll(".calculator button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "AC") {
            // Clear everything
            inputBox.value = "";
        } else if (value === "DEL") {
            // Delete last character
            inputBox.value = inputBox.value.slice(0, -1);
        } else if (value === "=") {
            // Evaluate expression
            try {
                // Replace % with /100 for percentage calculations
                const expression = inputBox.value.replace(/%/g, "/100");
                inputBox.value = eval(expression);
            } catch (error) {
                inputBox.value = "Error";
            }
        } else {
            // Append number/operator to input
            inputBox.value += value;
        }
    });
});
