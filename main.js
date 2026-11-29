(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const list = value => (Array.isArray(value) ? value : []);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Mobile navigation ----------
  const closeMenu = () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  };
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) $("a", menu)?.focus();
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeMenu();
    resizeParticles();
  }, { passive: true });

  // ---------- Scroll effects ----------
  let scrollQueued = false;
  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      $("#progress").style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      const hero = $(".hero-image");
      if (hero && !reduceMotion && window.innerWidth > 800) {
        hero.style.transform = `translate3d(0,${Math.min(y * .12, 90)}px,0) scale(1.04)`;
      }
      scrollQueued = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Reveal on scroll (one shared observer, used for generated content too) ----------
  const revealObserver = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }), { threshold: .12, rootMargin: "0px 0px -35px 0px" })
    : null;
  const reveal = items => items.forEach(item =>
    revealObserver ? revealObserver.observe(item) : item.classList.add("is-visible"));

  // ---------- Releases ----------
  $("#releases").innerHTML = list(window.RELEASES).map(r => `
    <article class="release-card reveal">
      <div class="release-cover">
        ${r.cover
          ? `<img src="${esc(r.cover)}" alt="Cover artwork for ${esc(r.title)}" loading="lazy">`
          : `<span class="cover-placeholder">${esc(r.title)}</span>`}
      </div>
      <div class="release-info">
        <h3>${esc(r.title)}</h3>
        <small>${esc(r.info || "Release")}</small>
        <div class="release-links">
          ${r.spotify ? `<a href="${esc(r.spotify)}" target="_blank" rel="noopener">Spotify ↗</a>` : ""}
          ${r.youtube ? `<a href="${esc(r.youtube)}" target="_blank" rel="noopener">YouTube ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");
  reveal($$(".reveal"));

  // ---------- Videos ----------
  // YouTube IDs are exactly 11 characters; invalid entries are dropped up front so indexes always match.
  const videos = list(window.VIDEOS).filter(v => /^[\w-]{11}$/.test(v?.id));
  const player = $("#player"), thumbs = $("#thumbs"), ytLink = $("#ytLink");
  const selectVideo = (index, autoplay = false) => {
    const video = videos[index];
    $$(".video-thumb", thumbs).forEach((btn, i) => btn.setAttribute("aria-current", String(i === index)));
    ytLink.href = `https://www.youtube.com/watch?v=${video.id}`;
    ytLink.hidden = false;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&playsinline=1${autoplay ? "&autoplay=1" : ""}`;
    iframe.title = video.title || "Groupe Tighremt video";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    player.replaceChildren(iframe);
  };

  if (videos.length) {
    thumbs.innerHTML = videos.map((v, i) => `
      <button class="video-thumb" type="button" data-index="${i}" aria-current="false">
        <img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy">
        <span><b>VIDEO ${String(i + 1).padStart(2, "0")}</b>${esc(v.title || "Watch video")}</span>
      </button>`).join("");
    thumbs.addEventListener("click", e => {
      const btn = e.target.closest(".video-thumb");
      if (btn) selectVideo(Number(btn.dataset.index), true);
    });
    selectVideo(0);
  }

  // ---------- Gallery + lightbox ----------
  const gallery = list(window.GALLERY);
  const galleryRoot = $("#masonry"), lightbox = $("#lightbox"), lightboxImage = $("#lbImg");
  let activePhoto = 0, previousFocus = null;
  galleryRoot.innerHTML = gallery.length ? gallery.map((p, i) => `
    <button class="gallery-item" type="button" data-index="${i}" aria-label="Open photo: ${esc(p.alt || "Groupe Tighremt")}">
      <img src="${esc(p.src)}" alt="${esc(p.alt || "Groupe Tighremt")}" loading="lazy">
    </button>`).join("")
    : '<p class="gallery-empty">Add photographs to the GALLERY array in <code>data.js</code> to build this visual journal.</p>';
  const showPhoto = index => {
    activePhoto = (index + gallery.length) % gallery.length;
    lightboxImage.src = gallery[activePhoto].src;
    lightboxImage.alt = gallery[activePhoto].alt || "Groupe Tighremt";
    $("#lbCaption").textContent = gallery[activePhoto].alt || "";
  };
  const openLightbox = index => {
    previousFocus = document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    $("#lbClose").focus();
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    previousFocus?.focus();
  };
  galleryRoot.addEventListener("click", e => {
    const btn = e.target.closest(".gallery-item");
    if (btn) openLightbox(Number(btn.dataset.index));
  });
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showPhoto(activePhoto - 1));
  $("#lbNext").addEventListener("click", () => showPhoto(activePhoto + 1));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPhoto(activePhoto - 1);
    if (e.key === "ArrowRight") showPhoto(activePhoto + 1);
    if (e.key === "Tab") {
      const first = $("#lbClose"), last = $("#lbNext");
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Events (section and nav link hidden when empty) ----------
  const events = list(window.EVENTS);
  $("#events").hidden = $("#navEvents").hidden = !events.length;
  $("#eventList").innerHTML = events.map(ev => `
    <li><div><strong>${esc(ev.date || "Date to be announced")}</strong><br><span>${esc(ev.city || "")}${ev.venue ? ` · ${esc(ev.venue)}` : ""}</span></div>
    ${ev.link ? `<a href="${esc(ev.link)}" target="_blank" rel="noopener">Details / tickets ↗</a>` : ""}</li>`).join("");

  // ---------- Contact form (Web3Forms) ----------
  const form = $("#form"), formNote = $("#formNote"), submitBtn = $(".form-submit", form);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.access_key.value.startsWith("YOUR_")) {
      formNote.textContent = "Form not connected yet: add your Web3Forms access key in index.html.";
      return;
    }
    const label = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    formNote.textContent = "";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Request failed");
      form.reset();
      formNote.textContent = "Thank you! Your message has been sent.";
    } catch (err) {
      formNote.textContent = "Sorry, your message couldn't be sent. Please try again or contact us on Instagram.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = label;
    }
  });

  $("#year").textContent = new Date().getFullYear();

  // ---------- Hero particles (off on small screens / reduced motion) ----------
  const canvas = $("#particles"), context = canvas.getContext("2d");
  let particles = [], canvasWidth = 0, canvasHeight = 0, frame = 0;
  const particlesAllowed = () => !reduceMotion && window.innerWidth >= 600;
  function resizeParticles() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvasWidth = rect.width; canvasHeight = rect.height;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: window.innerWidth < 600 ? 12 : 32 }, () => ({
      x: Math.random() * canvasWidth, y: Math.random() * canvasHeight,
      radius: Math.random() * 1.4 + .35, speed: Math.random() * .18 + .04,
      alpha: Math.random() * .4 + .15
    }));
  }
  function drawParticles() {
    if (document.hidden || !particlesAllowed()) return;
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    particles.forEach(p => {
      p.y -= p.speed;
      if (p.y < -3) p.y = canvasHeight + 3;
      context.beginPath();
      context.fillStyle = `rgba(198,154,80,${p.alpha})`;
      context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      context.fill();
    });
    frame = requestAnimationFrame(drawParticles);
  }
  resizeParticles();
  drawParticles();
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(frame);
    drawParticles();
  });
})();