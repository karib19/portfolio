document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. PROJECT DATA (Verified from repository & CV)
     ======================================================================== */
  const projects = [
    {
      id: "blogsphere",
      title: "BlogSphere",
      type: "Full Stack",
      year: "2026",
      image: "Images/blog.png",
      alt: "BlogSphere full-stack blogging platform screenshot showing articles and filters",
      summary:
        "A full-stack publishing platform built on 30+ Django REST endpoints with JWT refresh rotation, OTP verification, nested comments, and optimized PostgreSQL queries.",
      overview:
        "BlogSphere is an end-to-end blogging platform engineered for both writers and readers. It combines a responsive React frontend with a hardened Django REST Framework backend, covering account verification, content workflows, social engagement, and production query performance.",
      highlights: [
        "Built 30+ REST API endpoints with JWT authentication (refresh rotation & token blacklisting), OTP email verification, and Google login.",
        "Hardened user-generated content with server-side XSS sanitization (Bleach) and rate-limited authentication endpoints.",
        "Implemented drafts, scheduled posts, nested comments with replies, likes, bookmarks, a follow system, and notifications.",
        "Eliminated N+1 queries with select_related/prefetch_related and co-located backend and Neon PostgreSQL to lower latency."
      ],
      technologies: ["React", "Vite", "Tailwind CSS", "Django REST Framework", "PostgreSQL (Neon)", "Cloudinary", "Brevo"],
      github: "https://github.com/karib19/Blog-Project",
      live: "https://blog-project-mu-one.vercel.app/"
    },
    {
      id: "spendly",
      title: "Spendly — Expense Tracker",
      type: "Full Stack",
      year: "2026",
      image: "Images/spendly.png",
      alt: "Spendly bilingual personal finance dashboard displaying balances and monthly budgets",
      summary:
        "Bilingual (English & Bangla) personal finance app for tracking income, category budgets, and spending insights with Recharts and PWA support.",
      overview:
        "Spendly helps users manage everyday finances in either English or Bangla with BDT currency formatting. It tracks income, expenses, and monthly budget limits by category while protecting user financial data with JWT authentication.",
      highlights: [
        "Full bilingual interface supporting English and Bangla with dark mode and BDT currency formatting.",
        "Tracks income, expenses, and category-level budgets with search, filtering, and interactive Recharts visualizations.",
        "Installable as a Progressive Web App (PWA) for mobile-friendly daily tracking.",
        "Secured backend API backed by Django REST Framework, JWT auth, and PostgreSQL (Neon)."
      ],
      technologies: ["React", "Vite", "Tailwind CSS", "Recharts", "Django REST Framework", "PostgreSQL (Neon)", "JWT"],
      github: "https://github.com/karib19/spendly",
      live: "https://spendly-karib20.vercel.app/login"
    },
    {
      id: "lms",
      title: "Learning Management System",
      type: "Full Stack",
      year: "2026",
      image: "Images/LMS.png",
      alt: "Learning Management System screenshot displaying available programming courses",
      summary:
        "Role-based learning platform for admins, instructors, and students with course creation, enrollment, lesson progress, quizzes, and reviews.",
      overview:
        "A full-stack LMS designed around strict role-based permissions. Instructors manage courses and lessons, students enroll and track progress through quizzes, and backend policies enforce who can create content or leave verified reviews.",
      highlights: [
        "Three-role architecture supporting Admin, Instructor, and Student workflows from a single API.",
        "Enforced instructor-only course/lesson creation and enrolled-only reviews directly inside the Django REST API.",
        "Includes course enrollment, lesson progress tracking, quizzes, and student course reviews.",
        "Deployed across Vercel (frontend) and Render (Gunicorn + WhiteNoise) with Neon PostgreSQL."
      ],
      technologies: ["React", "Vite", "Tailwind CSS", "Django REST Framework", "PostgreSQL (Neon)", "JWT", "Gunicorn", "WhiteNoise"],
      github: "https://github.com/karib19/LMS_project",
      live: "https://lms-rosy-alpha-76.vercel.app/"
    },
    {
      id: "task-manager",
      title: "Task Manager",
      type: "Frontend",
      year: "2026",
      image: "Images/task_manager.png",
      alt: "Task Manager app interface showing task creation and completion summary",
      summary:
        "Lightweight client-side task organizer focused on clarity — add, complete, reopen, and review daily progress with persistent local storage.",
      overview:
        "A focused frontend productivity app designed for distraction-free task tracking. Pending items remain visible at the top while completed tasks move neatly below, and all data persists automatically in the browser.",
      highlights: [
        "Clean summary metrics for total, completed, and pending tasks updated immediately on every action.",
        "Automatic persistence using browser localStorage with zero account or backend friction.",
        "Responsive card layout tuned for fast scanning on both desktop and mobile screens."
      ],
      technologies: ["React", "Vite", "Tailwind CSS", "localStorage"],
      github: "https://github.com/karib19/task_manager_app",
      live: "https://karib19.github.io/task_manager_app/"
    },
    {
      id: "weather-hub",
      title: "Weather Hub",
      type: "Frontend",
      year: "2026",
      image: "Images/weather_app.png",
      alt: "Weather Hub application displaying live weather conditions and air quality for Dhaka",
      summary:
        "Real-time weather dashboard displaying current conditions, air quality metrics (PM2.5, PM10, O3), search autocomplete, and 5-day forecasts.",
      overview:
        "Weather Hub consumes WeatherAPI via Axios to present atmospheric conditions in a clear, readable layout — combining core weather metrics like humidity, wind speed, UV index, and dew point with particulate air quality data.",
      highlights: [
        "City search with location autocomplete and quick recent-search chips.",
        "Displays current temperature, feels-like reading, humidity, wind, pressure, UV index, visibility, and dew point.",
        "Includes air quality breakdown (PM2.5, PM10, O3) alongside a 5-day forecast."
      ],
      technologies: ["React", "Axios", "WeatherAPI", "JavaScript"],
      github: "https://github.com/karib19/weather_app-project",
      live: "https://karib19.github.io/weather_app-project/"
    }
  ];

  /* ========================================================================
     2. HELPER UTILITIES
     ======================================================================== */
  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const toastEl = document.getElementById("toast");
  let toastTimer;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => {
      toastEl.classList.add("is-visible");
    });

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        toastEl.hidden = true;
      }, 250);
    }, 2600);
  };

  /* ========================================================================
     3. THEME TOGGLE (Light Paper default + Dark Charcoal)
     ======================================================================== */
  const themeToggle = document.getElementById("theme-toggle");

  const applyTheme = (theme) => {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.classList.toggle("dark", resolved === "dark");

    if (themeToggle) {
      const nextMode = resolved === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
      themeToggle.setAttribute("aria-pressed", String(resolved === "dark"));
    }
  };

  const initialTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
    });
  }

  /* ========================================================================
     4. NAVBAR SCROLL STATE, MOBILE MENU & SCROLL-SPY
     ======================================================================== */
  const navbar = document.getElementById("navbar");
  const menuButton = document.getElementById("menu-button");
  const navLinksContainer = document.getElementById("primary-nav");
  const navAnchors = Array.from(document.querySelectorAll("[data-nav-link]"));

  const updateNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };

  updateNavbarScroll();
  window.addEventListener("scroll", updateNavbarScroll, { passive: true });

  const closeMobileMenu = () => {
    if (!navLinksContainer || !menuButton) return;
    navLinksContainer.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  };

  if (menuButton && navLinksContainer) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navLinksContainer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        navLinksContainer.classList.contains("open") &&
        !navLinksContainer.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMobileMenu();
    });
  }

  // Active nav indicator based on scroll position
  const sections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ========================================================================
     5. PROJECT COUNTS, FILTERING & CASE STUDY RENDERING
     ======================================================================== */
  const projectsList = document.getElementById("projects-list");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

  const projectCountEl = document.querySelector("[data-project-count]");
  const countAllEl = document.querySelector("[data-count-all]");
  const countFullStackEl = document.querySelector("[data-count-fullstack]");
  const countFrontendEl = document.querySelector("[data-count-frontend]");

  const fullStackCount = projects.filter((p) => p.type === "Full Stack").length;
  const frontendCount = projects.filter((p) => p.type === "Frontend").length;

  if (projectCountEl) projectCountEl.textContent = String(projects.length);
  if (countAllEl) countAllEl.textContent = String(projects.length);
  if (countFullStackEl) countFullStackEl.textContent = String(fullStackCount);
  if (countFrontendEl) countFrontendEl.textContent = String(frontendCount);

  let activeFilter = "all";
  let lastTriggerEl = null;
  let activeDrawerIndex = 0;

  const renderProjects = (filter, animate = false) => {
    if (!projectsList) return;

    const visibleProjects =
      filter === "all"
        ? projects
        : projects.filter((project) => project.type === filter);

    projectsList.innerHTML = visibleProjects
      .map((project, idx) => {
        const globalIndex = projects.findIndex((p) => p.id === project.id);
        const isFeatured =
          (filter === "all" || filter === "Full Stack") && idx === 0;
        const numberLabel = String(globalIndex + 1).padStart(2, "0");

        const keyPointsHTML = isFeatured
          ? `<ul class="project-key-points">
              ${project.highlights
                .slice(0, 3)
                .map((point) => `<li>${escapeHTML(point)}</li>`)
                .join("")}
            </ul>`
          : "";

        const stackTags = project.technologies
          .slice(0, isFeatured ? 5 : 4)
          .map((tech) => `<li>${escapeHTML(tech)}</li>`)
          .join("");

        return `
          <article
            class="project-card${isFeatured ? " is-featured" : ""}${animate ? " is-entering" : ""}"
            style="${animate ? `animation-delay: ${idx * 55}ms` : ""}"
          >
            <button
              type="button"
              class="project-media"
              data-open-drawer="${globalIndex}"
              aria-label="Inspect ${escapeHTML(project.title)} case study"
            >
              <img
                src="${escapeHTML(project.image)}"
                alt="${escapeHTML(project.alt)}"
                loading="eager"
                decoding="async"
                width="1920"
                height="1080"
              />
            </button>

            <div class="project-body">
              <div class="project-meta">
                <span class="project-index">${numberLabel} / ${String(projects.length).padStart(2, "0")}</span>
                <span class="project-kind">${escapeHTML(project.type)}</span>
              </div>

              <h3 class="project-title">
                <button
                  type="button"
                  class="project-title-btn"
                  data-open-drawer="${globalIndex}"
                >
                  ${escapeHTML(project.title)}
                </button>
              </h3>

              <p class="project-summary">${escapeHTML(project.summary)}</p>

              ${keyPointsHTML}

              <ul class="project-stack" aria-label="Technologies used">
                ${stackTags}
              </ul>

              <div class="project-footer">
                <button
                  type="button"
                  class="text-link project-case-btn"
                  data-open-drawer="${globalIndex}"
                >
                  Case study <span aria-hidden="true">&rarr;</span>
                </button>

                <div class="project-external-links">
                  <a
                    href="${escapeHTML(project.github)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-link"
                  >
                    Code <span aria-hidden="true">&#8599;</span>
                  </a>
                  <a
                    href="${escapeHTML(project.live)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-link"
                  >
                    Live <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };

  renderProjects(activeFilter, false);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextFilter = button.getAttribute("data-filter") || "all";
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      renderProjects(activeFilter, true);
    });
  });

  /* ========================================================================
     6. ACCESSIBLE CASE STUDY DRAWER
     ======================================================================== */
  const drawerBackdrop = document.getElementById("project-drawer");
  const drawerCloseBtn = document.getElementById("drawer-close");
  const drawerPrevBtn = document.getElementById("drawer-prev");
  const drawerNextBtn = document.getElementById("drawer-next");

  const drawerIndexEl = document.getElementById("drawer-index");
  const drawerTypeEl = document.getElementById("drawer-type");
  const drawerImageEl = document.getElementById("drawer-image");
  const drawerTitleEl = document.getElementById("drawer-title");
  const drawerSubtitleEl = document.getElementById("drawer-subtitle");
  const drawerOverviewEl = document.getElementById("drawer-overview");
  const drawerHighlightsEl = document.getElementById("drawer-highlights");
  const drawerTagsEl = document.getElementById("drawer-tags");
  const drawerLiveLink = document.getElementById("drawer-live-link");
  const drawerGithubLink = document.getElementById("drawer-github-link");
  const drawerBodyEl = drawerBackdrop?.querySelector(".drawer-body");

  const populateDrawer = (index) => {
    const safeIndex = ((index % projects.length) + projects.length) % projects.length;
    activeDrawerIndex = safeIndex;
    const project = projects[safeIndex];

    if (drawerIndexEl) {
      drawerIndexEl.textContent = `${String(safeIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    }
    if (drawerTypeEl) drawerTypeEl.textContent = project.type;
    if (drawerImageEl) {
      drawerImageEl.src = project.image;
      drawerImageEl.alt = project.alt;
    }
    if (drawerTitleEl) drawerTitleEl.textContent = project.title;
    if (drawerSubtitleEl) drawerSubtitleEl.textContent = project.summary;
    if (drawerOverviewEl) drawerOverviewEl.textContent = project.overview;

    if (drawerHighlightsEl) {
      drawerHighlightsEl.innerHTML = project.highlights
        .map((item) => `<li>${escapeHTML(item)}</li>`)
        .join("");
    }

    if (drawerTagsEl) {
      drawerTagsEl.innerHTML = project.technologies
        .map((tech) => `<li>${escapeHTML(tech)}</li>`)
        .join("");
    }

    if (drawerLiveLink) drawerLiveLink.href = project.live;
    if (drawerGithubLink) drawerGithubLink.href = project.github;
    if (drawerBodyEl) drawerBodyEl.scrollTop = 0;
  };

  const openDrawer = (index, triggerEl) => {
    if (!drawerBackdrop) return;
    lastTriggerEl = triggerEl || document.activeElement;
    populateDrawer(index);
    drawerBackdrop.hidden = false;
    document.body.classList.add("drawer-open");

    requestAnimationFrame(() => {
      drawerBackdrop.classList.add("is-open");
      drawerCloseBtn?.focus();
    });
  };

  const closeDrawer = () => {
    if (!drawerBackdrop || drawerBackdrop.hidden) return;
    drawerBackdrop.classList.remove("is-open");
    document.body.classList.remove("drawer-open");

    setTimeout(() => {
      drawerBackdrop.hidden = true;
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }, 260);
  };

  if (projectsList) {
    projectsList.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-drawer]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-open-drawer"));
      if (Number.isNaN(idx)) return;
      openDrawer(idx, trigger);
    });
  }

  drawerCloseBtn?.addEventListener("click", closeDrawer);

  drawerBackdrop?.addEventListener("click", (event) => {
    if (event.target === drawerBackdrop) closeDrawer();
  });

  drawerPrevBtn?.addEventListener("click", () => populateDrawer(activeDrawerIndex - 1));
  drawerNextBtn?.addEventListener("click", () => populateDrawer(activeDrawerIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (drawerBackdrop && !drawerBackdrop.hidden) {
        closeDrawer();
      } else {
        closeMobileMenu();
      }
      return;
    }

    if (drawerBackdrop && !drawerBackdrop.hidden) {
      if (event.key === "ArrowLeft") {
        populateDrawer(activeDrawerIndex - 1);
      } else if (event.key === "ArrowRight") {
        populateDrawer(activeDrawerIndex + 1);
      }
    }
  });

  /* ========================================================================
     7. COPY EMAIL BUTTON
     ======================================================================== */
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = copyBtn?.querySelector("[data-copy-label]");
  let copyResetTimer;

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "prokarib@gmail.com";

      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (e) {
        copied = false;
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch (e) {
          copied = false;
        }
        tempInput.remove();
      }

      if (copied) {
        copyBtn.classList.add("is-copied");
        if (copyLabel) copyLabel.textContent = "Copied";
        showToast(`Copied ${email} to clipboard`);

        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (copyLabel) copyLabel.textContent = "Copy";
        }, 2200);
      } else {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ========================================================================
     8. CONTACT FORM (EmailJS when configured, graceful mailto fallback)
     ======================================================================== */
  const contactForm = document.getElementById("contact-form");
  const contactSubmit = document.getElementById("contact-submit");
  const formStatus = document.getElementById("form-status");

  const EMAILJS_PUBLIC_KEY = "PUBLIC_KEY";
  const EMAILJS_SERVICE_ID = "SERVICE_ID";
  const EMAILJS_TEMPLATE_ID = "TEMPLATE_ID";
  const RECIPIENT_EMAIL = "prokarib@gmail.com";

  const isEmailJsConfigured =
    EMAILJS_PUBLIC_KEY !== "PUBLIC_KEY" &&
    EMAILJS_SERVICE_ID !== "SERVICE_ID" &&
    EMAILJS_TEMPLATE_ID !== "TEMPLATE_ID";

  if (window.emailjs && isEmailJsConfigured) {
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = contactForm.from_name.value.trim();
      const email = contactForm.from_email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !subject || !message) {
        if (formStatus) {
          formStatus.textContent = "Please fill in all fields before sending.";
          formStatus.className = "form-status error";
        }
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        if (formStatus) {
          formStatus.textContent = "Please enter a valid email address.";
          formStatus.className = "form-status error";
        }
        contactForm.from_email.focus();
        return;
      }

      // Graceful fallback when EmailJS keys are still placeholders
      if (!window.emailjs || !isEmailJsConfigured) {
        const body = `Hi Karib,\n\n${message}\n\n— ${name} (${email})`;
        const mailtoUrl =
          `mailto:${RECIPIENT_EMAIL}` +
          `?subject=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(body)}`;

        if (formStatus) {
          formStatus.className = "form-status success";
          formStatus.innerHTML =
            `Your message is ready to send — <a href="${escapeHTML(mailtoUrl)}">open it in your email app</a> or copy <strong>${escapeHTML(RECIPIENT_EMAIL)}</strong>.`;
        }
        return;
      }

      const originalHTML = contactSubmit?.innerHTML;
      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.innerHTML = "Sending...";
      }
      if (formStatus) {
        formStatus.textContent = "Sending your message...";
        formStatus.className = "form-status";
      }

      try {
        await window.emailjs.sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          contactForm
        );

        if (formStatus) {
          formStatus.textContent = "Thanks! Your message has been sent successfully.";
          formStatus.className = "form-status success";
        }
        contactForm.reset();
        showToast("Message sent successfully");
      } catch (error) {
        console.error("EmailJS error:", error);
        if (formStatus) {
          formStatus.innerHTML =
            `Could not send automatically. Please email <a href="mailto:${RECIPIENT_EMAIL}">${RECIPIENT_EMAIL}</a> directly.`;
          formStatus.className = "form-status error";
        }
      } finally {
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.innerHTML = originalHTML || "Send message";
        }
      }
    });
  }

  /* ========================================================================
     9. SCROLL REVEAL
     ======================================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ========================================================================
     10. FOOTER YEAR
     ======================================================================== */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
