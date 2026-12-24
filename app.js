/* =====================================================================
   Dravya Dhara Food Stuff Trading L.L.C — Dubai, UAE
   Smooth motion, responsive navigation, filtering, and trade inquiry
   ===================================================================== */

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------------
  // 1. Intro Reveal Veil (Slow In & Slow Out)
  // ------------------------------------------------------------------
  const introVeil = document.getElementById("introVeil");
  const revealSite = () => {
    document.body.classList.add("is-ready");
    if (introVeil) {
      setTimeout(() => introVeil.classList.add("is-done"), 520);
    }
  };
  if (reducedMotion) {
    document.body.classList.add("is-ready");
    if (introVeil) introVeil.remove();
  } else {
    window.addEventListener("load", () => setTimeout(revealSite, 260), { once: true });
    // Safety fallback in case an image is slow
    setTimeout(() => {
      if (!document.body.classList.contains("is-ready")) revealSite();
    }, 1100);
  }

  // ------------------------------------------------------------------
  // 2. Live Dubai Trade Desk Clock (Asia/Dubai, UTC+4)
  // ------------------------------------------------------------------
  const clockEl = document.getElementById("dubaiClock");
  const updateDubaiClock = () => {
    if (!clockEl) return;
    try {
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dubai",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.querySelector("span:last-child").textContent = `DXB ${time}`;
    } catch {
      clockEl.querySelector("span:last-child").textContent = "DXB GST+4";
    }
  };
  updateDubaiClock();
  setInterval(updateDubaiClock, 30000);

  // Set current year
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // ------------------------------------------------------------------
  // 3. Mobile Navigation Drawer (Backdrop + Escape + Scroll Lock)
  // ------------------------------------------------------------------
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const navBackdrop = document.getElementById("navBackdrop");
  const setMenuOpen = (open) => {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    if (navBackdrop) navBackdrop.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(!siteNav.classList.contains("is-open"));
    });
    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMenuOpen(false));
    }
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && siteNav.classList.contains("is-open")) setMenuOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && siteNav.classList.contains("is-open")) setMenuOpen(false);
    });
  }

  // ------------------------------------------------------------------
  // 4. Pose-to-Pose Scroll Engine: Progress, Header, Hero Parallax, Trade Arc
  // ------------------------------------------------------------------
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const heroBgImg = document.getElementById("heroBgImg");
  const routeCard = document.getElementById("routeCard");
  const routeActivePath = document.getElementById("routeActivePath");
  const routeCargo = document.getElementById("routeCargo");
  const backTopFab = document.getElementById("backTopFab");
  const backTopProgress = document.getElementById("backTopProgress");

  const ringCirc = 2 * Math.PI * 19;
  if (backTopProgress) {
    backTopProgress.style.strokeDasharray = `${ringCirc}`;
    backTopProgress.style.strokeDashoffset = `${ringCirc}`;
  }
  if (backTopFab) {
    backTopFab.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  let routeLen = 0;
  if (routeActivePath && typeof routeActivePath.getTotalLength === "function") {
    routeLen = routeActivePath.getTotalLength();
    routeActivePath.style.strokeDasharray = `${routeLen}`;
    routeActivePath.style.strokeDashoffset = `${routeLen}`;
  }

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / maxScroll));

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${pct})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 24);
    }
    if (backTopFab) {
      backTopFab.classList.toggle("is-visible", y > 380);
    }
    if (backTopProgress) {
      backTopProgress.style.strokeDashoffset = `${ringCirc * (1 - pct)}`;
    }
    if (heroBgImg && !reducedMotion && y < window.innerHeight * 1.2) {
      heroBgImg.style.transform = `scale(${1.04 + pct * 0.08}) translateY(${y * 0.1}px)`;
    }

    // Arc Path drawing (#7 Arc + #4 Pose to Pose)
    if (routeCard && routeActivePath && routeLen > 0) {
      const rect = routeCard.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh * 0.85);
      const t = Math.min(1, Math.max(0, raw));
      // Smooth cubic ease-out for cargo along arc
      const eased = 1 - Math.pow(1 - t, 3);
      routeActivePath.style.strokeDashoffset = `${routeLen * (1 - eased)}`;
      if (routeCargo) {
        const pt = routeActivePath.getPointAtLength(routeLen * eased);
        routeCargo.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
      }
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  // ------------------------------------------------------------------
  // 5. Scroll Reveal + Follow-Through Stagger & Counter Tween
  // ------------------------------------------------------------------
  const revealTargets = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Animated Counters (Timing + Slow Out)
  const counters = document.querySelectorAll(".counter-num");
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const start = Number(el.dataset.start || 0);
    const duration = 900;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(start + (target - start) * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && !reducedMotion) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  // ------------------------------------------------------------------
  // 6. Solid Drawing: 3D Perspective Tilt + Dynamic Glare on DET Card
  // ------------------------------------------------------------------
  const tiltCard = document.getElementById("heroLicenseCard");
  if (tiltCard && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const glare = tiltCard.querySelector(".tilt-card__glare");
    const maxTilt = Number(tiltCard.dataset.tilt || 12);

    tiltCard.addEventListener("pointermove", (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;

      tiltCard.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(8px)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.42), transparent 60%)`;
      }
    });

    tiltCard.addEventListener("pointerleave", () => {
      tiltCard.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  }

  // ------------------------------------------------------------------
  // 7. Exaggeration & Appeal: Magnetic Buttons + Trailing Cursor Halo
  // ------------------------------------------------------------------
  const cursorHalo = document.getElementById("cursorHalo");
  const cursorDot = document.getElementById("cursorDot");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer && !reducedMotion && cursorHalo && cursorDot) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let haloX = mouseX;
    let haloY = mouseY;

    window.addEventListener("pointermove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      cursorDot.style.opacity = "1";
      cursorHalo.style.opacity = "1";
    });

    window.addEventListener("pointerleave", () => {
      cursorDot.style.opacity = "0";
      cursorHalo.style.opacity = "0";
    });

    const loopCursor = () => {
      haloX += (mouseX - haloX) * 0.16;
      haloY += (mouseY - haloY) * 0.16;
      cursorHalo.style.left = `${haloX}px`;
      cursorHalo.style.top = `${haloY}px`;
      requestAnimationFrame(loopCursor);
    };
    requestAnimationFrame(loopCursor);

    const interactiveEls = document.querySelectorAll("a, button, .commodity-card, .tilt-card");
    interactiveEls.forEach((el) => {
      el.addEventListener("pointerenter", () => cursorHalo.classList.add("is-active"));
      el.addEventListener("pointerleave", () => cursorHalo.classList.remove("is-active"));
    });

    // Magnetic Pull
    document.querySelectorAll(".magnetic").forEach((btn) => {
      const strength = Number(btn.dataset.magnetic || 0.25);
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "translate(0px, 0px)";
      });
    });
  }

  // ------------------------------------------------------------------
  // 8. Straight-Ahead Physics: Ambient Saffron & Cardamom Dust Canvas
  // ------------------------------------------------------------------
  const canvas = document.getElementById("heroCanvas");
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    const particles = [];
    const COUNT = 34;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.clientWidth,
        y: Math.random() * canvas.clientHeight,
        r: 1.2 + Math.random() * 2.6,
        vx: 0.1 + Math.random() * 0.28,
        vy: -0.15 - Math.random() * 0.25,
        a: 0.14 + Math.random() * 0.3,
        color: i % 3 === 0 ? "29,59,47" : "184,122,30",
      });
    }

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) p.y = h + 12;
        if (p.x > w + 12) p.x = -12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // ------------------------------------------------------------------
  // 9. Commodity Filter Bar with Animated Sliding Pill
  // ------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const filterIndicator = document.getElementById("filterIndicator");
  const commodityCards = document.querySelectorAll(".commodity-card");

  const moveIndicator = (btn) => {
    if (!filterIndicator || !btn) return;
    const parent = btn.parentElement;
    const parentRect = parent.getBoundingClientRect();
    const rect = btn.getBoundingClientRect();
    filterIndicator.style.width = `${rect.width}px`;
    filterIndicator.style.transform = `translateX(${rect.left - parentRect.left + parent.scrollLeft - 5}px)`;
  };

  const activeBtn = document.querySelector(".filter-btn.is-active");
  if (activeBtn) {
    requestAnimationFrame(() => moveIndicator(activeBtn));
    window.addEventListener("resize", () => moveIndicator(document.querySelector(".filter-btn.is-active")));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      moveIndicator(btn);
      if (btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }

      const filter = btn.dataset.filter;
      let delay = 0;
      commodityCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        if (match) {
          card.classList.remove("is-hidden");
          card.animate(
            [
              { opacity: 0, transform: "translateY(14px) scale(0.96)" },
              { opacity: 1, transform: "translateY(0) scale(1)" },
            ],
            { duration: 420, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
          );
          delay += 55;
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // ------------------------------------------------------------------
  // 10. Copy to Clipboard + Toast Notification
  // ------------------------------------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2500);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const shortVal = value.split("\n")[0];
      showToast(`Copied: ${shortVal.length > 36 ? shortVal.slice(0, 36) + "…" : shortVal}`);

      // Brief tactile "Copied" button feedback
      const labelSpan = btn.querySelector("span");
      const targetEl = labelSpan || (btn.classList.contains("copy-pill") ? btn : null);
      if (targetEl && !btn.dataset.copyBusy) {
        btn.dataset.copyBusy = "1";
        const prev = targetEl.textContent;
        targetEl.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(() => {
          targetEl.textContent = prev;
          btn.classList.remove("is-copied");
          delete btn.dataset.copyBusy;
        }, 1400);
      }
    });
  });

  // ------------------------------------------------------------------
  // 12. Trade Inquiry Form Handler
  // ------------------------------------------------------------------
  const form = document.getElementById("inquiryForm");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");
  const successSummary = document.getElementById("successSummary");
  const mailtoLaunch = document.getElementById("mailtoLaunch");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form && formSuccess) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.fullName.value.trim();
      const company = form.companyName.value.trim() || "Not specified";
      const email = form.email.value.trim();
      const category = form.category.value;
      const message = form.message.value.trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        formError.textContent = "Please enter your name, a valid email address, and your inquiry details.";
        form.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(-4px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 320, easing: "ease-out" }
        );
        return;
      }

      formError.textContent = "";
      const refCode = `DD-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const subject = encodeURIComponent(`[${refCode}] Trade Inquiry — ${category}`);
      const body = encodeURIComponent(
        `Ref: ${refCode}\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nCategory: ${category}\n\nInquiry Details:\n${message}\n\n--\nSent via dravyadhara.com`
      );

      if (mailtoLaunch) {
        mailtoLaunch.href = `mailto:trade@dravyadhara.com?subject=${subject}&body=${body}`;
      }
      if (successSummary) {
        successSummary.textContent = `Reference ${refCode} prepared for ${category}. Click below to send this draft from your email client to trade@dravyadhara.com.`;
      }
      form.hidden = true;
      formSuccess.hidden = false;
      showToast(`Inquiry ${refCode} prepared`);
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        form.reset();
        form.hidden = false;
        formSuccess.hidden = true;
      });
    }
  }
})();
