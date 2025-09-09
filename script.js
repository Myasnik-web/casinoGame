const symbols = ["🍒", "🍋", "🍇", "🍊", "🔔", "⭐", "7️⃣"];
let balance = 500;
let history = [];

const spinSound = document.getElementById("spinSound");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

function getRandomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function updateHistory(entry) {
  history.unshift(entry);
  if (history.length > 5) history.pop();
  document.getElementById("historyList").innerHTML = history.map(e => `<li>${e}</li>`).join("");
}

function spin() {
    const bet = parseInt(document.getElementById("bet").value);
    const message = document.getElementById("message");
    const balanceEl = document.getElementById("balance");
    const spinBtn = document.getElementById("spinBtn");
  
    if (isNaN(bet) || bet <= 0) {
      message.textContent = "🚫 Ներդրեք ճիշտ գումար";
      return;
    }
  
    if (bet > balance) {
      message.textContent = "💸 Բավարար գումար չկա!";
      return;
    }
  
    balance -= bet;
    balanceEl.textContent = balance;
    spinBtn.disabled = true;
    message.textContent = "Պտտվում է...";
  
    spinSound.currentTime = 0;
    spinSound.play();
  
    const slotEls = [1, 2, 3].map(i => document.getElementById(`slot${i}`));
    const results = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];
  
    slotEls.forEach((slotEl, i) => {
      slotEl.innerHTML = `
        <div class="symbol" style="top: -100%">${getRandomSymbol()}</div>
        <div class="symbol" style="top: 0">${getRandomSymbol()}</div>
        <div class="symbol" style="top: 100%">${results[i]}</div>
      `;
  
      const symbols = slotEl.querySelectorAll('.symbol');
      symbols.forEach(sym => sym.style.transition = 'top 0.5s ease');
  
      setTimeout(() => {
        symbols[0].style.top = '100%';
        symbols[1].style.top = '100%';
        symbols[2].style.top = '0';
      }, 50);
    });
  
    setTimeout(() => {
      const [a, b, c] = results;
      let winnings = 0;
      let msg = "";
  
      if (a === b && b === c) {
        winnings = bet * 10;
        msg = "🎉 Ջեքփոթ! Դուք շահեցիք $" + winnings;
        winSound.play();
      } else if (a === b || b === c || a === c) {
        winnings = bet * 2;
        msg = "✅ Երկու համընկնում: Դուք շահեցիք $" + winnings;
        winSound.play();
      } else {
        msg = "😢 Դուք պարտվեցիք!";
        loseSound.play();
      }
  
      balance += winnings;
      balanceEl.textContent = balance;
      message.textContent = msg;
  
      updateHistory(`🎰 ${a} | ${b} | ${c} → ${msg}`);
      spinBtn.disabled = false;
    }, 1500);
  }
  
function pullLever() {
  const lever = document.querySelector(".lever-arm");
  const spinBtn = document.getElementById("spinBtn");

  if (!spinBtn.disabled) {
    lever.classList.add("pulled");
    setTimeout(() => {
      lever.classList.remove("pulled");
      spin();
    }, 500);
  }
}