const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function simulate(event) {
  event?.preventDefault();
  const initial = Number(document.querySelector("#initial").value) || 0;
  const monthly = Number(document.querySelector("#monthly").value) || 0;
  const rate = (Number(document.querySelector("#rate").value) || 0) / 100;
  const months = Math.max(1, Number(document.querySelector("#months").value) || 1);
  let balance = initial;
  const series = [balance];
  for (let month = 1; month <= months; month++) {
    balance = balance * (1 + rate) + monthly;
    series.push(balance);
  }
  const invested = initial + monthly * months;
  document.querySelector("#invested").textContent = brl.format(invested);
  document.querySelector("#final").textContent = brl.format(balance);
  document.querySelector("#interest").textContent = brl.format(balance - invested);
  const max = Math.max(...series);
  document.querySelector("#chart").innerHTML = series.map((value) => `<span class="bar" style="height:${Math.max(3, (value / max) * 100)}%"></span>`).join("");
}

document.querySelector("#form").addEventListener("submit", simulate);
simulate();
