async function showCurrent() {
  const res = await fetch("/api/readings/current");
  const r = await res.json();
  if (!r) return;
  document.getElementById("temperature").textContent = "Temperature : " + r.temperature + " °C";
  document.getElementById("humidity").textContent = "Humidity : " + r.humidity + " %";
}

async function showTable(url, id) {
  const res = await fetch(url);
  const readings = await res.json();
  document.getElementById(id).innerHTML = readings.map(r =>
    `<tr><td>${new Date(r.timestamp).toLocaleString()}</td><td>${r.temperature}</td><td>${r.humidity}</td></tr>`
  ).join("");
}

function refresh() {
  showCurrent();
  showTable("/api/readings/last24", "last24");
  showTable("/api/readings", "all");
}

document.getElementById("fetchBtn").addEventListener("click", async () => {
  await fetch("/api/readings/fetch-now", { method: "POST" });
  refresh();
});

refresh();