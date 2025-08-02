function appendValue(val) {
  document.getElementById("display").value += val;
}

function calculate() {
  try {
    const result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
  } catch {
    alert("Invalid expression");
    clearDisplay();
  }
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function showAlert() {
  alert("You clicked the alert button!");
}
