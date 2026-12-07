// Bài 7 – Mô phỏng máy ATM
const CORRECT_PIN = "1234";
const MAX_PIN_ATTEMPTS = 3;
const MONEY_STEP = 50000;          // số tiền giao dịch phải là bội của 50.000 đ
const startButton = document.getElementById("btn-start");
const resultElement = document.getElementById("result");
let balance = 2000000;             // số dư được giữ giữa các lần giao dịch
startButton.addEventListener("click", function () {
    let log = "";
    // 1. Xác thực mã PIN – do-while, tối đa 3 lần
    let pinAttempts = 0;
    let isAuthenticated = false;
    let isCancelled = false;
    do {
        const pin = prompt("Nhập mã PIN (còn " + (MAX_PIN_ATTEMPTS - pinAttempts) + " lần thử):");
        if (pin === null) {
            isCancelled = true;
            break;
        }
        pinAttempts++;
        isAuthenticated = pin === CORRECT_PIN;
    } while (!isAuthenticated && pinAttempts < MAX_PIN_ATTEMPTS);
    if (isCancelled) {
        log = "Đã huỷ giao dịch.";
    } else if (!isAuthenticated) {
        log = "Sai mã PIN " + MAX_PIN_ATTEMPTS + " lần. Thẻ bị tạm khoá.";
    } else {
        log = "Đăng nhập thành công.\n";
        // 2. Menu giao dịch – vòng lặp vô hạn có chủ đích, thoát bằng break
        while (true) {
            const choice = prompt("Chọn giao dịch:\n1. Xem số dư\n2. Rút tiền\n3. Nạp tiền\n0. Thoát");
            if (choice === null || choice === "0") {
                log += "Kết thúc giao dịch. Số dư cuối: " + balance + " đ";
                break;                       // thoát khỏi while (true)
            }
            if (choice !== "1" && choice !== "2" && choice !== "3") {
                log += "Lựa chọn không hợp lệ: " + choice + "\n";
                continue;                    // quay lại hiển thị menu
            }
            let amount;
            let isValidAmount;
            switch (choice) {
                case "1":
                    log += "Số dư hiện tại: " + balance + " đ\n";
                    break;                     // chỉ thoát khỏi switch, không thoát while
                case "2":
                    amount = Number(prompt("Nhập số tiền cần rút (bội của " + MONEY_STEP + "):"));
                    isValidAmount = Number.isInteger(amount) && amount > 0 && amount % MONEY_STEP === 0;
                    if (!isValidAmount) {
                        log += "Rút tiền thất bại: số tiền không hợp lệ.\n";
                    } else if (amount > balance) {
                        log += "Rút tiền thất bại: số dư không đủ.\n";
                    } else {
                        balance -= amount;
                        log += "Đã rút " + amount + " đ. Số dư: " + balance + " đ\n";
                    }
                    break;
                case "3":
                    amount = Number(prompt("Nhập số tiền cần nạp (bội của " + MONEY_STEP + "):"));
                    isValidAmount = Number.isInteger(amount) && amount > 0 && amount % MONEY_STEP === 0;
                    if (isValidAmount) {
                        balance += amount;
                        log += "Đã nạp " + amount + " đ. Số dư: " + balance + " đ\n";
                    } else {
                        log += "Nạp tiền thất bại: số tiền không hợp lệ.\n";
                    }
                    break;
            }
        }
    }
    resultElement.textContent = log;
});