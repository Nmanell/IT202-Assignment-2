function reverseString() {
    let inputString = document.getElementById("reverseInput").value;
    let outputString = "";
    for (i = 0; i<inputString.length; i++) {
        outputString = inputString[i] + outputString;
    }
    document.querySelector("#reverseOutput").textContent = outputString;
}

function palindromeCheck() {
    let palindromeString = document.getElementById("palindromeInput").value;
    let palindromeOutput = true;
    let i = 0;
    let j = palindromeString.length - 1;
    while (i < palindromeString.length / 2) {
        if (palindromeString[i] != palindromeString[j]) {
            palindromeOutput = false;
        }
        i++;
        j--;
    }
    document.getElementById("palindromeOutput").textContent = palindromeOutput;
}

function calculateTip() {
    let subtotal = document.getElementById("Subtotal").value;
    let percentage = document.getElementById("Percentage").value;
    percentage = percentage / 100;
    let tip = subtotal * percentage;
    document.getElementById("Tip").textContent = "$" + tip.toFixed(2);
}