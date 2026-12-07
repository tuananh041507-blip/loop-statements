// Bài 2 – Tổng dãy số và các cặp số đối xứng
const numberInput = document.getElementById("number");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const n = Number(numberInput.value);
    const isValid = numberInput.value !== "" && Number.isInteger(n) && n >= 1;
    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên lớn hơn hoặc bằng 1.";
    } else {
        // 1. Tính tổng 1 + 2 + ... + n bằng vòng lặp for
        let sum = 0;
        for (let i = 1; i <= n; i++) {
            sum += i;
        }
        // 2. Ghép các cặp số đối xứng: dùng dấu phẩy trong for
        let pairs = "";
        for (let left = 1, right = n; left < right; left++, right--) {
            pairs += left + " + " + right + " = " + (left + right) + "\n";
        }
        const isOdd = n % 2 === 1;
        const middleText = isOdd ? "Số đứng giữa (không có cặp): " + (n + 1) / 2 + "\n" : "";
        resultElement.textContent =
            "Tổng 1 + 2 + ... + " + n + " = " + sum + "\n" +
            "Kiểm tra bằng công thức n(n + 1) / 2 = " + (n * (n + 1)) / 2 + "\n\n" +
            "Các cặp số đối xứng:\n" + pairs + middleText;
    }
});