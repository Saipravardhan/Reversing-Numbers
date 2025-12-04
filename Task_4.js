function reverseNumber() {
    let input = document.getElementById("numberInput").value;
    let num = parseInt(input, 10);
    if (isNaN(num)) {
        document.getElementById("result").innerText = "Please enter a valid integer.";
        return;
    }
    let n = Math.abs(num);
    let rev = 0;
    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }
    let result = Math.sign(num) * rev;
    document.getElementById("result").innerText =`Converted Number: ${result}`;
}