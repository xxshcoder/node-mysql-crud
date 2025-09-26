const API_URL = "http://localhost:5000/api/employees";

const form = document.getElementById("employeeForm");
const list = document.getElementById("employeeList");

async function loadEmployees() {
  try {
    const res = await fetch(API_URL);
    const employees = await res.json();
    list.innerHTML = "";
    employees.forEach((emp) => {
      const li = document.createElement("li");
      li.textContent = `${emp.name} — ${emp.position} — $${emp.salary}`;
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.onclick = async () => {
        await fetch(`${API_URL}/${emp.id}`, { method: "DELETE" });
        loadEmployees();
      };
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const position = document.getElementById("position").value.trim();
  const salary = parseFloat(document.getElementById("salary").value);
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, position, salary }),
    });
    form.reset();
    loadEmployees();
  } catch (err) {
    console.error(err);
  }
});

loadEmployees();
