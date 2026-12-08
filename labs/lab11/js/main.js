"use strict";

function readInteger(message, maximum) {
  let question = message;

  while (true) {
    const input = prompt(question);
    if (input === null) return null;

    const value = Number(input);
    if (/^\d+$/.test(input.trim()) && value >= 1 && value <= maximum) {
      return value;
    }

    question = `Введіть ціле число від 1 до ${maximum}.\n${message}`;
  }
}

function displayResult(id, label, text) {
  const result = document.getElementById(id);
  result.textContent = text;
  result.hidden = false;
  console.log(`${label}\n${text}`);
}

// Завдання 1. Вкладені цикли будують числа кожного рядка.
function buildDiamond(n) {
  const rows = [];
  const separator = n < 10 ? "" : " ";

  for (let level = 1; level <= n; level++) {
    const digits = [];
    for (let value = 1; value <= level; value++) {
      digits.push(value);
    }
    for (let value = level - 1; value >= 1; value--) {
      digits.push(value);
    }
    rows.push(digits.join(separator));
  }

  const width = rows[n - 1].length;
  for (let index = n - 2; index >= 0; index--) {
    rows.push(rows[index]);
  }

  return rows.map((row) => " ".repeat(Math.floor((width - row.length) / 2)) + row).join("\n");
}

// Завдання 2. Кожен доданок 1/k одночасно записуємо в ряд і додаємо до суми.
function calculateSeries(n) {
  const terms = [];
  let sum = 0;

  for (let k = 1; k <= n; k++) {
    terms.push(k === 1 ? "1" : `1/${k}`);
    sum += 1 / k;
  }

  const formattedSum = sum.toLocaleString("uk-UA", {
    maximumFractionDigits: 12,
    useGrouping: false
  });

  return `S = ${terms.join(" + ")}\nS ≈ ${formattedSum}`;
}

// Завдання 3. Цикл do...while запитує число принаймні один раз.
function playGame() {
  const secret = Math.floor(Math.random() * 20) + 1;
  const history = [];
  let hint = "";
  let guess;

  do {
    guess = readInteger(hint + "Спробуйте вгадати число від 1 до 20.", 20);
    if (guess === null) {
      history.push("Гру скасовано.");
      displayResult("game-result", "Вгадай число", history.join("\n"));
      return;
    }

    if (guess !== secret) {
      const direction = guess < secret ? "Більше" : "Менше";
      history.push(`${guess} — ${direction.toLowerCase()}`);
      hint = `${direction}.\n`;
    }
  } while (guess !== secret);

  history.push(`${guess} — правильно`);
  const message = `Ви вгадали число ${secret}. Кількість спроб — ${history.length}.`;
  history.push(message);
  displayResult("game-result", "Вгадай число", history.join("\n"));
  alert(message);
}

document.getElementById("build-diamond").addEventListener("click", () => {
  const n = readInteger("Введіть розмір ромба від 1 до 100.", 100);
  if (n !== null) displayResult("diamond-result", `Ромб (n = ${n})`, buildDiamond(n));
});

document.getElementById("calculate-series").addEventListener("click", () => {
  const n = readInteger("Введіть кількість членів ряду від 1 до 10 000.", 10000);
  if (n !== null) displayResult("series-result", `Гармонічний ряд (n = ${n})`, calculateSeries(n));
});

document.getElementById("start-game").addEventListener("click", playGame);
