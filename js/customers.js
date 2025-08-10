// customers.js
const API = "http://localhost:3000/customers";

async function apiGet() {
  const res = await fetch(API);
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
}
async function apiPost(customer) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  if (!res.ok) throw new Error("Failed to add customer");
  return res.json();
}
async function apiDelete(id) {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete customer");
  return true;
}

/* Render helpers */
function avatarText(name) {
  return (name || "")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function renderCustomersList(customers) {
  const container = document.getElementById("customers-list");
  if (!container) return;
  if (!customers || customers.length === 0) {
    container.innerHTML = `<p class="small">No customers yet.</p>`;
    return;
  }

  const html = customers
    .map(
      (c) => `
    <div class="customer-row" data-id="${c.id}">
      <div class="customer-info">
        <div class="avatar">${avatarText(c.name)}</div>
        <div>
          <div><strong>${c.name}</strong></div>
          <div class="small">${c.email} ${c.phone ? " • " + c.phone : ""}</div>
        </div>
      </div>
      <div>
        <small class="small">${
          c.createdAt ? new Date(c.createdAt).toLocaleString() : ""
        }</small>
        <button class="btn-danger" data-id="${c.id}">Delete</button>
      </div>
    </div>
  `
    )
    .join("");
  container.innerHTML = html;
}

async function loadAndRender() {
  try {
    const customers = await apiGet();
    // sort by createdAt desc if exists else by id
    customers.sort((a, b) => {
      if (a.createdAt && b.createdAt)
        return new Date(b.createdAt) - new Date(a.createdAt);
      return b.id - a.id;
    });
    renderCustomersList(customers);
  } catch (err) {
    document.getElementById(
      "customers-list"
    ).innerHTML = `<p class="small">Error loading customers: ${err.message}</p>`;
  }
}

/* Form handling */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("add-customer-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();

      if (!name || !email) {
        alert("Name and email are required.");
        return;
      }

      const newCustomer = {
        name,
        email,
        phone,
        createdAt: new Date().toISOString(),
      };

      try {
        await apiPost(newCustomer);
        form.reset();
        loadAndRender();
      } catch (err) {
        alert("Error adding customer: " + err.message);
      }
    });
  }

  // Delete via event delegation
  document
    .getElementById("customers-list")
    ?.addEventListener("click", async (ev) => {
      const btn = ev.target.closest("button[data-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-id");
      if (!id) return;
      if (!confirm("Delete this customer?")) return;
      try {
        await apiDelete(id);
        loadAndRender();
      } catch (err) {
        alert("Error deleting: " + err.message);
      }
    });

  // initial load
  loadAndRender();
});
