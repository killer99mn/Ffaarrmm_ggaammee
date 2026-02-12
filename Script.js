let coins = 500;
let plots = 2;
let water = 10;
let goal = 1000;
let animals = [];

function updateUI() {
  document.getElementById("coins").textContent = coins;
  document.getElementById("plots").textContent = plots;
  document.getElementById("water").textContent = water;
}

function createFarm() {
  const farm = document.getElementById("farm");
  for (let i = 0; i < 6; i++) {
    const plot = document.createElement("div");
    plot.className = "plot";
    plot.dataset.stage = i < plots ? "0" : "";
    if (i >= plots) plot.classList.add("for-sale");
    farm.appendChild(plot);
  }
}

function plant() {
  document.querySelectorAll(".plot").forEach(plot => {
    if (plot.dataset.stage === "0" && !plot.classList.contains("for-sale") && water > 0) {
      plot.dataset.stage = "1";
      water--;
    }
  });
  updateUI();
}

function harvest() {
  document.querySelectorAll(".plot").forEach(plot => {
    if (plot.dataset.stage === "2") {
      coins += 50;
      plot.dataset.stage = "0";
    }
  });
  updateUI();
  checkGoal();
}

function buyPlot() {
  const forSale = document.querySelector(".plot.for-sale");
  if (forSale && coins >= 100) {
    forSale.classList.remove("for-sale");
    forSale.dataset.stage = "0";
    coins -= 100;
    plots++;
    updateUI();
    checkGoal();
  }
}

function buyWater() {
  if (coins >= 20) {
    coins -= 20;
    water += 5;
    updateUI();
  }
}

function addAnimal() {
  if (coins >= 150) {
    coins -= 150;
    animals.push("🐄");
    updateUI();
  }
}

function checkGoal() {
  if (coins >= goal && plots >= 5) {
    alert("🎉 تبریک! هدف بازی رو کامل کردی!");
  }
}

function growPlants() {
  document.querySelectorAll(".plot").forEach(plot => {
    if (plot.dataset.stage === "1") {
      plot.dataset.stage = "2";
    }
  });
}

function payTax() {
  if (coins >= 50) {
    coins -= 50;
  } else {
    alert("💸 ورشکست شدی! پول مالیات نداری!");
  }
  updateUI();
}

function toggleDayNight() {
  const el = document.getElementById("daytime");
  el.textContent = el.textContent === "روز" ? "شب" : "روز";
}

setInterval(growPlants, 30000); // رشد گیاه هر ۳۰ ثانیه
setInterval(payTax, 60000);     // مالیات هر ۶۰ ثانیه
setInterval(toggleDayNight, 45000); // شب و روز هر ۴۵ ثانیه

createFarm();
updateUI();
