let currentInput = '0';

function updateDisplay() {
  document.getElementById('display').innerText = currentInput;
}

function clearDisplay() {
  currentInput = '0';
  updateDisplay();
}

function appendSymbol(symbol) {
  if (currentInput === '0' && !isNaN(symbol)) {
    currentInput = symbol;
  } else {
    currentInput += symbol;
  }
  updateDisplay();
}

function calculate() {
  try {
    currentInput = String(eval(currentInput));
  } catch (e) {
    currentInput = 'Erro';
  }
  updateDisplay();
}