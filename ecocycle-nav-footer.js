(function () {
  function injectSharedStyles() {
    if (document.getElementById("ecocycleSharedNavFooterStyles")) return;
    const style = document.createElement("style");
    style.id = "ecocycleSharedNavFooterStyles";
    style.textContent = `
      .profile-menu-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      .account-dropdown {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        min-width: 205px;
        background-color: #ffffff;
        border: 1.5px solid #cfd4cb;
        border-radius: 12px;
        box-shadow: 0 12px 28px rgba(31, 51, 10, 0.14);
        padding: 0.45rem;
        display: none;
        flex-direction: column;
        gap: 2px;
        z-index: 200;
      }
      .account-dropdown.open {
        display: flex;
      }
      .account-dropdown-header {
        padding: 0.45rem 0.7rem;
        border-bottom: 1px solid #e2e5df;
        margin-bottom: 0.25rem;
        font-size: 0.78rem;
        font-weight: 700;
        color: #525c48;
      }
      .account-dropdown-item {
        width: 100%;
        background: none;
        border: none;
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        text-align: left;
        font-size: 0.88rem;
        font-weight: 600;
        color: #141c0d;
        cursor: pointer;
        text-decoration: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: background-color 0.18s ease, color 0.18s ease;
      }
      .account-dropdown-item:hover {
        background-color: #eef3e8;
        color: #1f330a;
      }
      .account-dropdown-item.logout-btn {
        color: #b42318;
      }
      .account-dropdown-item.logout-btn:hover {
        background-color: #fef3f2;
        color: #b42318;
      }
    `;
    document.head.appendChild(style);
  }

  function getStoredUser() {
    try {
      const raw = localStorage.getItem("ecocycle_user");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function triggerToast(msg) {
    const toastEl = document.getElementById("toast");
    if (toastEl) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(triggerToast._timer);
      triggerToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2400);
    }
  }

  function initAccountDropdown() {
    const profileBtn = document.getElementById("profileBtn");
    if (!profileBtn) return;

    // Replace existing click listeners cleanly by cloning if needed
    const freshBtn = profileBtn.cloneNode(true);
    profileBtn.parentNode.replaceChild(freshBtn, profileBtn);

    let wrap = freshBtn.closest(".profile-menu-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "profile-menu-wrap";
      freshBtn.parentNode.insertBefore(wrap, freshBtn);
      wrap.appendChild(freshBtn);
    }

    let dropdown = wrap.querySelector("#ecocycleAccountDropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.id = "ecocycleAccountDropdown";
      dropdown.className = "account-dropdown";
      dropdown.setAttribute("role", "menu");
      wrap.appendChild(dropdown);
    }

    function buildMenuItems() {
      const user = getStoredUser();
      const hasAccountPage = Boolean(document.querySelector('a[href="account.html"], a[href="profile.html"]'));
      const accountHref = document.querySelector('a[href="account.html"]')
        ? "account.html"
        : (document.querySelector('a[href="profile.html"]') ? "profile.html" : "index.html");

      let html = `<div class="account-dropdown-header">${user ? `Hi, ${user.name || "Member"}` : "Guest Account"}</div>`;
      html += `<a href="index.html" class="account-dropdown-item" role="menuitem">Log In</a>`;
      html += `<a href="index.html?mode=signup" class="account-dropdown-item" role="menuitem">Sign Up</a>`;

      if (user || hasAccountPage) {
        html += `<a href="${accountHref}" class="account-dropdown-item" role="menuitem">My Account</a>`;
      }

      if (user) {
        html += `<button type="button" class="account-dropdown-item logout-btn" id="ecocycleLogoutAction" role="menuitem">Log Out</button>`;
      }

      dropdown.innerHTML = html;

      const logoutBtn = dropdown.querySelector("#ecocycleLogoutAction");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          localStorage.removeItem("ecocycle_user");
          dropdown.classList.remove("open");
          buildMenuItems();
          triggerToast("Logged out successfully.");
        });
      }
    }

    buildMenuItems();

    freshBtn.setAttribute("aria-haspopup", "menu");
    freshBtn.setAttribute("aria-expanded", "false");

    freshBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      buildMenuItems();
      const isOpen = dropdown.classList.toggle("open");
      freshBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        dropdown.classList.remove("open");
        freshBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
        freshBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initFooterLinks() {
    const routeMap = {
      "about us": "about.html",
      "about": "about.html",
      "contact": "contact.html",
      "faq": "faq.html",
      "privacy policy": "privacy.html",
      "privacy": "privacy.html"
    };

    document.querySelectorAll(".footer-links a").forEach((link) => {
      const label = (link.textContent || "").trim().toLowerCase();
      const hrefAttr = (link.getAttribute("href") || "").trim().toLowerCase();
      const mapped = routeMap[label] || (hrefAttr.startsWith("#") ? routeMap[hrefAttr.slice(1)] : null);
      if (mapped) {
        link.setAttribute("href", mapped);
        link.removeAttribute("onclick");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectSharedStyles();
    initAccountDropdown();
    initFooterLinks();
  });
})();