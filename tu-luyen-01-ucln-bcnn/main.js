// Tự luyện 1 – UCLN và BCNN
const aInput = document.getElementById("a");
const bInput = document.getElementById("b");
const calcButton = document.getElementById("btn-calc");
const resultElement = document.getElementById("result");

calcButton.addEventListener("click", function () {
    const a = Number(aInput.value);
    const b = Number(bInput.value);
    const isValid =
        aInput.value !== "" && bInput.value !== "" &&
        Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= 1;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập hai số nguyên dương.";
        return;
    }
    let x = a;
    let y = b;
    while (y !== 0) {
        const r = x % y;
        x = y;
        y = r;
    }
    const ucln = x;
    const bcnn = (a * b) / ucln;
    resultElement.textContent =
        "UCLN(" + a + ", " + b + ") = " + ucln + "\n" +
        "BCNN(" + a + ", " + b + ") = " + bcnn;
});