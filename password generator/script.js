let inputslider = document.getElementById("inputSlider");
let slidervalue = document.getElementById("sliderValue");
let passbox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genbtn = document.getElementById("generatorBtn");




slidervalue.textContent = inputslider.value;
inputslider.addEventListener('input', () => {
  slidervalue.textContent = inputslider.value;
});


genbtn.addEventListener('click', () => {
  passbox.value = generatePassword();
});

let upperchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerchars = "abcdefghijklmnopqrstuvwxyz";
let allnumbers = "0123456789";
let allsymbols = "~!@#$%^&*";

function generatePassword() {
  let genpass = "";
  let allchars = "";

  allchars += lowercase.checked ? lowerchars: "";
  allchars += uppercase.checked ? upperchars : "";
  allchars += numbers.checked ? allnumbers : "";
  allchars += symbols.checked ? allsymbols : "";

  if (allchars == "" || allchars.length == 0){
    return genpass;
  }
  let i = 1;
  while (i <= inputslider.value) {
    genpass += allchars.charAt(Math.floor(Math.random() * allchars.length));
    i++;
  }
  
  return genpass;
}