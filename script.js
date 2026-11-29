const display = document.getElementById('display');
const historyEl = document.getElementById('history');
let expression = '';
let lastAnswer = 0;

document.querySelector('.keys').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, value } = button.dataset;

  if (action === 'clear') {
    expression = '';
    display.value = '0';
    historyEl.textContent = '';
    return;
  }
  if (action === 'delete') {
    expression = expression.slice(0, -1);
    display.value = expression || '0';
    return;
  }
  if (action === 'calculate') {
    calculate();
    return;
  }
  if (value) {
    expression += value;
    display.value = expression.replaceAll('sqrt', '√').replaceAll('*', '×').replaceAll('/', '÷');
  }
});

function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error('Invalid factorial');
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function calculate() {
  if (!expression) return;
  try {
    let exp = expression
      .replace(/π/g, 'Math.PI')
      .replace(/\be\b/g, 'Math.E')
      .replace(/\bAns\b/g, `(${lastAnswer})`)
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/sin\(/g, 'Math.sin(Math.PI/180*')
      .replace(/cos\(/g, 'Math.cos(Math.PI/180*')
      .replace(/tan\(/g, 'Math.tan(Math.PI/180*')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/\^/g, '**')
      .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    exp = exp.replace(/(\d+(?:\.\d+)?)!/g, 'factorial($1)');
    if (!/^[0-9+\-*/().,\sA-Za-z]*$/.test(exp)) throw new Error('Invalid input');
    const result = Function('factorial', `"use strict"; return (${exp});`)(factorial);
    if (typeof result !== 'number' || !Number.isFinite(result)) throw new Error('Math error');
    historyEl.textContent = expression + ' =';
    lastAnswer = result;
    expression = String(Number(result.toPrecision(12)));
    display.value = expression;
  } catch {
    display.value = 'Error';
    expression = '';
  }
}

document.addEventListener('keydown', (event) => {
  if (/^[0-9.+\-*/()%()]$/.test(event.key)) {
    expression += event.key;
    display.value = expression;
  } else if (event.key === 'Enter' || event.key === '=') {
    event.preventDefault(); calculate();
  } else if (event.key === 'Backspace') {
    expression = expression.slice(0, -1); display.value = expression || '0';
  } else if (event.key === 'Escape') {
    expression = ''; display.value = '0'; historyEl.textContent = '';
  }
});
