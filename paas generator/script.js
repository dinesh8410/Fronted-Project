// Select elements
const passBox = document.querySelector(".passbox");
const inputSlider = document.getElementById("inputslider");
const sliderValue = document.getElementById("sliderValue");
const lowercase = document.getElementById("lowercase");
const uppercase = document.getElementById("uppercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generatorBtn = document.getElementById("generatorBtn");

// Default slider value display
sliderValue.textContent = inputSlider.value;

// Update password length text when slider moves
inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});

// Character sets
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "@#$%^&*()_+~`|}{[]:;?><,./-=";

// Generate password function
function generatePassword() {
  let genPassword = "";
  let allChars = "";

  if (lowercase.checked) allChars += lowerChars;
  if (uppercase.checked) allChars += upperChars;
  if (numbers.checked) allChars += numberChars;
  if (symbols.checked) allChars += symbolChars;

  if (allChars === "") {
    alert("Please select at least one character type!");
    return;
  }

  for (let i = 0; i < inputSlider.value; i++) {
    let randomIndex = Math.floor(Math.random() * allChars.length);
    genPassword += allChars[randomIndex];
  }

  passBox.value = genPassword;
}

// Event listener for generate button
generatorBtn.addEventListener("click", generatePassword);


passBox.addEventListener("click", () => {
  if (passBox.value.length > 0) {
    navigator.clipboard.writeText(passBox.value);
    alert("Password copied to clipboard!");
  }
});

