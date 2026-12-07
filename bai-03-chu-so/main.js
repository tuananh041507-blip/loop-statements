// Bài 3 – Phân tích các chữ số của một số nguyên
const numberInput = document.getElementById("number");
const analyzeButton = document.getElementById("btn-analyze");
const resultElement = document.getElementById("result");
analyzeButton.addEventListener("click", function () {
    const n = Number(numberInput.value);
    const isValid = numberInput.value !== "" && Number.isInteger(n) && n >= 0;
    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên không âm.";
    } else {
        let remaining = n;
        let digitCount = 0;
        let digitSum = 0;
        let reversed = 0;
        while (remaining > 0) {
            const digit = remaining % 10;            // lấy chữ số hàng đơn vị
            digitSum += digit;
            reversed = reversed * 10 + digit;
            digitCount++;
            remaining = (remaining - digit) / 10;   // bỏ chữ số hàng đơn vị
        }
        if (n === 0) {
            digitCount = 1;   // số 0 có 1 chữ số nhưng vòng lặp không chạy lần nào
        }
        const isPalindrome = reversed === n;
        resultElement.textContent =
            "Số " + n + " có " + digitCount + " chữ số\n" +
            "Tổng các chữ số: " + digitSum + "\n" +
            "Số đảo ngược: " + reversed + "\n" +
            (isPalindrome ? "Đây là số đối xứng." : "Đây không phải số đối xứng.");
    }
});