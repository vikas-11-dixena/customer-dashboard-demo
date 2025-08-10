// main.js - injects the sidebar and handles toggle state
(function () {
  const sidebarContainer = document.getElementById("sidebar-container");
  if (!sidebarContainer) return;

  const pathname = window.location.pathname.split("/").pop() || "index.html";
  const active = pathname;

  const sidebarHTML = `
    <aside class="sidebar">
      <div class="brand">
        <div class="logo">CD</div>
        <h3>Customer Dashboard</h3>
      </div>

      <nav class="nav">
        <a href="index.html" class="${
          active === "index.html" ? "active" : ""
        }"><span class="icon">🏠</span> <span class="text">Home</span></a>
        <a href="customers.html" class="${
          active === "customers.html" ? "active" : ""
        }"><span class="icon">👥</span> <span class="text">Customers</span></a>
        <a href="stats.html" class="${
          active === "stats.html" ? "active" : ""
        }"><span class="icon">📊</span> <span class="text">Stats</span></a>
      </nav>

      <div class="toggle-row">
        <button id="sidebar-toggle" class="toggle-btn" title="Toggle sidebar">⬅️</button>
        <small class="small">Collapse</small>
      </div>
    </aside>
  `;
  sidebarContainer.innerHTML = sidebarHTML;

  const toggleBtn = document.getElementById("sidebar-toggle");
  const saved = localStorage.getItem("sidebarCollapsed") === "1";
  if (saved) document.body.classList.add("sidebar-collapsed");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-collapsed");
    const collapsed = document.body.classList.contains("sidebar-collapsed");
    localStorage.setItem("sidebarCollapsed", collapsed ? "1" : "0");
  });
})();
