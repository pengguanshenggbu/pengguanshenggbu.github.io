document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("gp-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  /* ------------------------------------------------------------------------
     Publication Category Filters
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const pubGroups = document.querySelectorAll(".pub-group");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      pubGroups.forEach((group) => {
        const shouldShow = filter === "all" || group.dataset.category === filter;
        group.hidden = !shouldShow;
      });
    });
  });

  /* ------------------------------------------------------------------------
     BibTeX & Instances Panel Expand / Collapse
     ------------------------------------------------------------------------ */
  const panelButtons = document.querySelectorAll(".bibtex-toggle, .panel-toggle");

  panelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      if (!isExpanded) {
        const card = btn.closest(".pub-card");
        if (card) {
          card.querySelectorAll(".bibtex-toggle, .panel-toggle").forEach((otherBtn) => {
            if (otherBtn === btn) return;
            const otherId = otherBtn.getAttribute("aria-controls");
            const otherPanel = otherId ? document.getElementById(otherId) : null;
            otherBtn.setAttribute("aria-expanded", "false");
            if (otherPanel) otherPanel.hidden = true;
          });
        }
      }

      btn.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  /* ------------------------------------------------------------------------
     Copy BibTeX
     ------------------------------------------------------------------------ */
  const copyButtons = document.querySelectorAll(".copy-btn");

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  copyButtons.forEach((btn) => {
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;

      const text = codeEl.textContent || "";
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (e) {
          copied = fallbackCopy(text);
        }
      } else {
        copied = fallbackCopy(text);
      }

      if (resetTimer) {
        window.clearTimeout(resetTimer);
      }

      if (copied) {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        resetTimer = window.setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1800);
      } else {
        btn.textContent = "Failed";
        resetTimer = window.setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scrollspy for Sidebar Navigation
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".side-nav .nav-link");
  const sections = Array.from(navLinks)
    .map((link) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return null;
      return document.getElementById(href.slice(1));
    })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isActive);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });

        if (visibleRatios.size > 0) {
          let bestId = null;
          let bestTop = Infinity;
          visibleRatios.forEach((_, id) => {
            const el = document.getElementById(id);
            if (el) {
              const top = Math.abs(el.getBoundingClientRect().top - 96);
              if (top < bestTop) {
                bestTop = top;
                bestId = id;
              }
            }
          });
          if (bestId) setActiveNav(bestId);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
});
