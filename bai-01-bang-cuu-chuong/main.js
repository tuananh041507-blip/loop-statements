// Bài 1 – Bảng cửu chương
const numberInput = document.getElementById("number");
const showButton = document.getElementById("btn-show");
const resultElement = document.getElementById("result");
showButton.addEventListener("click", function () {
    if (numberInput.value === "") {
        resultElement.textContent = "Vui lòng nhập một số.";
    } else {
        const n = Number(numberInput.value);
        let table = "";
        for (let i = 1; i <= 10; i++) {
            const product = n * i;
            table += n + " x " + i + " = " + product + "\n";
        }
        resultElement.textContent = table;
    }
});