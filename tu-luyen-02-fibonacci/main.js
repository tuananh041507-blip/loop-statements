// Tự luyện 2 – Dãy Fibonacci
const nInput = document.getElementById("n");
const showButton = document.getElementById("btn-show");
const resultElement = document.getElementById("result");

showButton.addEventListener("click", function () {
    const n = Number(nInput.value);
    const isValid = nInput.value !== "" && Number.isInteger(n) && n >= 1 && n <= 50;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên từ 1 đến 50.";
        return;
    }

    let list = "";
    let sum = 0;
    for (let i = 1, f1 = 1, f2 = 1; i <= n; i++) {
        const current = i === 1 ? 1 : (i === 2 ? 1 : f1 + f2);
        list += current + (i < n ? ", " : "");
        sum += current;
        if (i >= 2) {
            f1 = f2;
            f2 = current;
        }
    }

    resultElement.textContent =
        "Dãy Fibonacci (" + n + " số hạng):\n" + list + "\n\n" +
        "Tổng: " + sum;
});