let inputElement = document.getElementById('input-js-id');
let outputElement = document.getElementById('js-output');
const btnFifteen = document.getElementById('btn-15');
const btnTwenty = document.getElementById('btn-20');
const btnTwentyFive = document.getElementById('btn-25');
let inputNum = parseInt(inputElement.value);

let themeBtn = document.getElementById('themeBtn');
let btnBar = document.getElementById('btn_icon');

inputElement.addEventListener("input", () => {
    if(inputElement.value == 0 || inputElement.value == "0") {
        return;
    } else {
        // outputElement.textContent = parseFloat(inputElement.value);
        btnFifteen.addEventListener("click", () => {
            outputElement.textContent = `\$${parseFloat(inputElement.value) * 0.15}`;
        });

        btnTwenty.addEventListener("click", () => {
            outputElement.textContent = `\$${parseFloat(inputElement.value) * 0.20}`;
        });

        btnTwentyFive.addEventListener("click", () => {
            outputElement.textContent = `\$${parseFloat(inputElement.value) * 0.25}`;
        });
    };
});

themeBtn.addEventListener("click", () => {
    btnBar.style.transform = 'translate(20px)';
    console.log("Click Worked!");
});