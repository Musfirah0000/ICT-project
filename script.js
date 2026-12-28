function showMessage() {
  document.getElementById("message").innerText =
    "Protect your digital identity. Think before you share online!";
}

function checkAnswer(correct) {
  document.getElementById("result").innerText =
    correct ? "Correct! Never share your password." : "Wrong! Never share your password with anyone.";
}