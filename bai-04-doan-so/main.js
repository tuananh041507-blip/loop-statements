// Bài 4 – Trò chơi đoán số
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;
const MAX_ATTEMPTS = 7;
const startButton = document.getElementById("btn-start");
const resultElement = document.getElementById("result");
startButton.addEventListener("click", function () {
    const secret = Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;   // 1..100
    let attempts = 0;
    let guess;
    let hint = "";
    let log = "";
    let isCancelled = false;
    do {
        const answer = prompt(
            hint + "Đoán số từ " + MIN_NUMBER + " đến " + MAX_NUMBER +
            " (lượt " + (attempts + 1) + "/" + MAX_ATTEMPTS + "):"
        );
        if (answer === null) {        // người chơi bấm Cancel
            isCancelled = true;
            break;
        }
        guess = Number(answer);
        const isValidGuess = answer.trim() !== "" && Number.isInteger(guess) &&
            guess >= MIN_NUMBER && guess <= MAX_NUMBER;
        if (!isValidGuess) {
            hint = "Giá trị không hợp lệ! ";
            continue;                   // không tính lượt, hỏi lại
        }
        attempts++;
        if (guess < secret) {
            hint = guess + " nhỏ quá! ";
            log += "Lượt " + attempts + ": " + guess + " → nhỏ hơn số bí mật\n";
        } else if (guess > secret) {
            hint = guess + " lớn quá! ";
            log += "Lượt " + attempts + ": " + guess + " → lớn hơn số bí mật\n";
        } else {
            log += "Lượt " + attempts + ": " + guess + " → chính xác\n";
        }
    } while (guess !== secret && attempts < MAX_ATTEMPTS);
    let finalMessage;
    if (isCancelled) {
        finalMessage = "Bạn đã dừng chơi. Số bí mật là " + secret + ".";
    } else if (guess === secret) {
        finalMessage = "Chúc mừng! Bạn đoán đúng số " + secret + " sau " + attempts + " lượt.";
    } else {
        finalMessage = "Hết lượt! Số bí mật là " + secret + ".";
    }
    resultElement.textContent = log + finalMessage;
});