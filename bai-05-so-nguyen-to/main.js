// Bài 5 – Số nguyên tố
const MAX_N = 1000;
const numberInput = document.getElementById("number");
const checkButton = document.getElementById("btn-check");
const resultElement = document.getElementById("result");
checkButton.addEventListener("click", function () {
    const n = Number(numberInput.value);
    const isValid = numberInput.value !== "" && Number.isInteger(n) && n >= 0 && n <= MAX_N;
    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên từ 0 đến " + MAX_N + ".";
    } else {
        // 1. Kiểm tra n có phải số nguyên tố không – dùng break
        let isPrime = n >= 2;
        let smallestDivisor = 0;
        for (let divisor = 2; divisor * divisor <= n; divisor++) {
            if (n % divisor === 0) {
                isPrime = false;
                smallestDivisor = divisor;
                break;                    // đã tìm thấy ước, không cần kiểm tra tiếp
            }
        }
        let checkText;
        if (isPrime) {
            checkText = n + " là số nguyên tố.";
        } else if (n < 2) {
            checkText = n + " không phải số nguyên tố (số nguyên tố phải từ 2 trở lên).";
        } else {
            checkText = n + " không phải số nguyên tố (chia hết cho " + smallestDivisor + ").";
        }
        // 2. Liệt kê các số nguyên tố từ 2 đến n – dùng continue và vòng lặp lồng nhau
        let primeList = "";
        let primeCount = 0;
        for (let candidate = 2; candidate <= n; candidate++) {
            if (candidate > 2 && candidate % 2 === 0) {
                continue;                 // bỏ qua số chẵn lớn hơn 2
            }
            let isCandidatePrime = true;
            for (let d = 3; d * d <= candidate; d += 2) {
                if (candidate % d === 0) {
                    isCandidatePrime = false;
                    break;
                }
            }
            if (isCandidatePrime) {
                primeList += candidate + " ";
                primeCount++;
            }
        }
        resultElement.textContent =
            checkText + "\n\n" +
            "Có " + primeCount + " số nguyên tố từ 2 đến " + n + ":\n" + primeList;
    }
});