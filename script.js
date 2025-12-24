const runBtn = document.getElementById("run-btn");
const ctx = document.getElementById("diskChart");

let chart;

runBtn.onclick = () => {
  const req = document.getElementById("requests").value
    .split(",").map(Number);
  const head = Number(document.getElementById("head").value);
  const algo = document.getElementById("algorithm").value;

  let sequence = [];

  if (algo === "FCFS") sequence = fcfs(req, head);
  if (algo === "SSTF") sequence = sstf(req, head);
  if (algo === "SCAN") sequence = scan(req, head);
  if (algo === "CSCAN") sequence = cscan(req, head);

  render(sequence);
};

function fcfs(req, head) {
  return [head, ...req];
}

function sstf(req, head) {
  let seq = [head];
  let pending = [...req];
  let current = head;

  while (pending.length) {
    pending.sort((a, b) => Math.abs(a - current) - Math.abs(b - current));
    current = pending.shift();
    seq.push(current);
  }
  return seq;
}

function scan(req, head) {
  const left = req.filter(r => r < head).sort((a,b)=>b-a);
  const right = req.filter(r => r >= head).sort((a,b)=>a-b);
  return [head, ...right, ...left];
}

function cscan(req, head) {
  const left = req.filter(r => r < head).sort((a,b)=>a-b);
  const right = req.filter(r => r >= head).sort((a,b)=>a-b);
  return [head, ...right, ...left];
}

function render(seq) {
  let total = 0;
  const tbody = document.getElementById("result-table");
  tbody.innerHTML = "";

  for (let i = 1; i < seq.length; i++) {
    const seek = Math.abs(seq[i] - seq[i - 1]);
    total += seek;
    tbody.innerHTML += `<tr><td>${i}</td><td>${seq[i]}</td><td>${seek}</td></tr>`;
  }

  document.getElementById("total-seek").innerText = total;
  document.getElementById("avg-seek").innerText = (total / (seq.length - 1)).toFixed(2);

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: seq.map((_, i) => i),
      datasets: [{
        label: "Head Movement",
        data: seq
      }]
    }
  });
}
