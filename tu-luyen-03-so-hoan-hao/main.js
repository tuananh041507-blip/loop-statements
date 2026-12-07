// Tự luyện 3 – Số hoàn hảo
const nInput = document.getElementById("n");
const checkButton = document.getElementById("btn-check");
const resultElement = document.getElementById("result");

checkButton.addEventListener("click", function () {
    const n = Number(nInput.value);
    const isValid = nInput.value !== "" && Number.isInteger(n) && n >= 1;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên dương.";
        return;
    }

    let divisors = "";
    let sum = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            divisors += i + " ";
            sum += i;
        }
    }

    const isPerfect = sum === n;
    let message;
    if (n === 1) {
        message = "1 không phải số hoàn hảo (không có ước thực sự).";
    } else if (isPerfect) {
        message = n + " là số hoàn hảo vì " + divisors.trim().replace(/ /g, " + ") + " = " + sum + ".";
    } else {
        message = n + " không phải số hoàn hảo (tổng các ước thực sự = " + sum + ").";
    }

    let perfectList = "";
    let count = 0;
    for (let candidate = 2; candidate <= n; candidate++) {
        let s = 0;
        for (let d = 1; d < candidate; d++) {
            if (candidate % d === 0) s += d;
        }
        if (s === candidate) {
            perfectList += candidate + " ";
            count++;
        }
    }

    resultElement.textContent =
        message + "\n\n" +
        "Các số hoàn hảo từ 1 đến " + n + ": " +
        (count > 0 ? perfectList : "không có") +
        " (" + count + " số)";
});