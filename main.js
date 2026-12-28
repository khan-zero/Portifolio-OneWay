(() => {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        closeDrawer();
        navToggle.focus();
      }
    });
  }

  // Header scroll state (hide on scroll down, reveal on scroll up) + active section highlight
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  let lastScrollY = window.scrollY;

  const updateScrollState = () => {
    const currentY = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", currentY > 30);

      const drawerOpen = mobileDrawer && !mobileDrawer.hidden;
      if (drawerOpen || currentY <= 90) {
        header.classList.remove("is-hidden");
      } else if (currentY > lastScrollY + 6) {
        header.classList.add("is-hidden");
      } else if (currentY < lastScrollY - 6) {
        header.classList.remove("is-hidden");
      }
    }

    lastScrollY = currentY;

    const scrollPos = currentY + 140;
    let currentId = "";
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    for (const link of navLinks) {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${currentId}`);
    }
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Scroll-triggered reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // FAQ accordion
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;

      faqButtons.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        if (other.nextElementSibling) {
          other.nextElementSibling.hidden = true;
        }
      });

      if (!expanded && answer) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "coding@one-way.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2200);
    });
  }

  // Project inquiry form (static mailto composition with feedback)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const email = document.getElementById("clientEmail").value.trim();
      const checkedScope = contactForm.querySelector('input[name="scope"]:checked');
      const scope = checkedScope ? checkedScope.value : "Project Inquiry";
      const brief = document.getElementById("projectBrief").value.trim();

      const subject = encodeURIComponent(`[OneWay Coding Inquiry] ${scope} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nScope: ${scope}\n\nProject Brief:\n${brief}`
      );

      formStatus.textContent = "Opening your email client with your project brief...";
      window.location.href = `mailto:coding@one-way.com?subject=${subject}&body=${body}`;
    });
  }
})();
