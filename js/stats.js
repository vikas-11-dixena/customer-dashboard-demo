// stats.js
const API = "http://localhost:3000/customers";

async function fetchCustomers() {
  const res = await fetch(API);
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
}

function showSummary(customers) {
  document.getElementById("total-customers").textContent = customers.length;
  const sorted = customers.slice().sort((a, b) => {
    if (a.createdAt && b.createdAt)
      return new Date(b.createdAt) - new Date(a.createdAt);
    return b.id - a.id;
  });
  document.getElementById("most-recent").textContent = sorted.length
    ? `${sorted[0].name} (${new Date(
        sorted[0].createdAt || Date.now()
      ).toLocaleDateString()})`
    : "—";
}

function showRecent(customers) {
  const container = document.getElementById("recent-list");
  if (!container) return;
  if (!customers.length) {
    container.innerHTML = '<p class="small">No customers yet.</p>';
    return;
  }
  const sorted = customers
    .slice()
    .sort((a, b) => {
      if (a.createdAt && b.createdAt)
        return new Date(b.createdAt) - new Date(a.createdAt);
      return b.id - a.id;
    })
    .slice(0, 5);

  container.innerHTML = sorted
    .map(
      (c) => `
    <div class="customer-row">
      <div class="customer-info">
        <div class="avatar">${(c.name || "")
          .split(" ")
          .map((s) => s[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()}</div>
        <div>
          <div><strong>${c.name}</strong></div>
          <div class="small">${c.email}</div>
        </div>
      </div>
      <div class="small">${
        c.createdAt ? new Date(c.createdAt).toLocaleString() : ""
      }</div>
    </div>
  `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const customers = await fetchCustomers();
    showSummary(customers);
    showRecent(customers);
  } catch (err) {
    document.getElementById(
      "summary-list"
    ).innerHTML = `<li class="small">Error: ${err.message}</li>`;
    document.getElementById(
      "recent-list"
    ).innerHTML = `<p class="small">Error loading recent customers.</p>`;
  }
});
