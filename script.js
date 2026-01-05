const dateInput = document.getElementById("date");
const goalInput = document.getElementById("goal");
const doneInput = document.getElementById("done");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const totalGoalEl = document.getElementById("totalGoal");
const totalDoneEl = document.getElementById("totalDone");

const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");

const ctx = document.getElementById("productionChart");

let records = JSON.parse(localStorage.getItem("records")) || [];
let filteredRecords = [...records];
let chart;

addBtn.addEventListener("click", addRecord);

function addRecord() {
  const date = dateInput.value;
  const goal = Number(goalInput.value);
  const done = Number(doneInput.value);

  if (!date || !goal || !done) return;

  records.push({ date, goal, done });
  save();
  applyFilter();

  dateInput.value = "";
  goalInput.value = "";
  doneInput.value = "";
}

function removeRecord(index) {
  records.splice(index, 1);
  save();
  applyFilter();
}

function applyFilter() {
  const start = startDateInput.value;
  const end = endDateInput.value;

  filteredRecords = records.filter(r => {
    if (start && r.date < start) return false;
    if (end && r.date > end) return false;
    return true;
  });

  render();
}

function render() {
  tableBody.innerHTML = "";

  let totalGoal = 0;
  let totalDone = 0;

  filteredRecords.forEach((r, index) => {
    const diff = r.done - r.goal;
    totalGoal += r.goal;
    totalDone += r.done;

    const tr = document.createElement("tr");
    if (diff < 0) tr.classList.add("negative");

    tr.innerHTML = `
      <td>${r.date}</td>
      <td>${r.goal}</td>
      <td>${r.done}</td>
      <td>${diff}</td>
      <td><button onclick="removeRecord(${index})">X</button></td>
    `;

    tableBody.appendChild(tr);
  });

  totalGoalEl.textContent = totalGoal;
  totalDoneEl.textContent = totalDone;

  renderChart();
}

function renderChart() {
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: filteredRecords.map(r => r.date),
      datasets: [
        {
          label: "Meta",
          data: filteredRecords.map(r => r.goal),
        },
        {
          label: "Realizado",
          data: filteredRecords.map(r => r.done),
        }
      ]
    }
  });
}

function save() {
  localStorage.setItem("records", JSON.stringify(records));
}

applyFilter();
