// Bài 6 – Vẽ hình bằng dấu *
const MAX_SIZE = 20;
const shapeSelect = document.getElementById("shape");
const rowsInput = document.getElementById("rows");
const colsInput = document.getElementById("cols");
const drawButton = document.getElementById("btn-draw");
const resultElement = document.getElementById("result");
drawButton.addEventListener("click", function () {
    const shape = shapeSelect.value;
    const rows = Number(rowsInput.value);
    const cols = Number(colsInput.value);
    const needsCols = shape === "rectangle" || shape === "hollow";
    const isValidRows = Number.isInteger(rows) && rows >= 1 && rows <= MAX_SIZE;
    const isValidCols = Number.isInteger(cols) && cols >= 1 && cols <= MAX_SIZE;
    if (!isValidRows || (needsCols && !isValidCols)) {
        resultElement.textContent = "Kích thước phải là số nguyên từ 1 đến " + MAX_SIZE + ".";
    } else {
        let picture = "";
        let starCount = 0;
        switch (shape) {
            case "rectangle":   // hình chữ nhật đặc
                for (let i = 0; i < rows; i++) {
                    let line = "";
                    for (let j = 0; j < cols; j++) {
                        line += "*";
                        starCount++;
                    }
                    picture += line + "\n";
                }
                break;
            case "triangle":    // tam giác vuông: dòng i có i dấu *
                for (let i = 1; i <= rows; i++) {
                    let line = "";
                    for (let j = 1; j <= i; j++) {
                        line += "*";
                        starCount++;
                    }
                    picture += line + "\n";
                }
                break;
            case "pyramid":     // kim tự tháp: (rows - i) dấu cách + (2i - 1) dấu *
                for (let i = 1; i <= rows; i++) {
                    let line = "";
                    for (let s = 1; s <= rows - i; s++) {
                        line += " ";
                    }
                    for (let j = 1; j <= 2 * i - 1; j++) {
                        line += "*";
                        starCount++;
                    }
                    picture += line + "\n";
                }
                break;
            case "hollow":      // hình chữ nhật rỗng: chỉ vẽ viền
                for (let i = 0; i < rows; i++) {
                    let line = "";
                    for (let j = 0; j < cols; j++) {
                        const isBorder = i === 0 || i === rows - 1 || j === 0 || j === cols - 1;
                        if (isBorder) {
                            line += "*";
                            starCount++;
                        } else {
                            line += " ";
                        }
                    }
                    picture += line + "\n";
                }
                break;
        }
        resultElement.textContent = picture + "\nTổng số dấu *: " + starCount;
    }
});