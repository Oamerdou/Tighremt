// logic for the Tighremt website, including mobile navigation, 
// scroll effects, content reveal, music releases, video selector,
//  gallery lightbox, events and concerts, contact form, and decorative particles

(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));

  // Mobile navigation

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
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) closeMenu();
    resizeParticles();
  }, { passive: true });

  // Scroll effects are passive and throttled by requestAnimationFrame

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

  // Reveal content as it enters the viewport

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Music releases

  const releases = Array.isArray(window.RELEASES) ? window.RELEASES : [];
  $("#releases").innerHTML = releases.map((release, index) => `
    <article class="release-card reveal">
      <div class="release-cover">
        ${release.cover
          ? `<img src="${esc(release.cover)}" alt="Cover artwork for ${esc(release.title)}" loading="lazy">`
          : `<span class="cover-placeholder">${esc(release.title)}</span>`}
      </div>
      <div class="release-info">
        <h3>${esc(release.title)}</h3>
        <small>${esc(release.info || "Release")}</small>
        <div class="release-links">
          ${release.spotify ? `<a href="${esc(release.spotify)}" target="_blank" rel="noopener">Spotify ↗</a>` : ""}
          ${release.apple_music ? `<a href="${esc(release.apple_music)}" target="_blank" rel="noopener">Apple Music ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");
  $$(".release-card.reveal").forEach(item => {
    if (!("IntersectionObserver" in window) || reduceMotion) item.classList.add("is-visible");
    else revealObserverObserve(item);
  });

  function revealObserverObserve(item) {
    if (window.__tighremtRevealObserver) window.__tighremtRevealObserver.observe(item);
    else item.classList.add("is-visible");
  }
 
  window.__tighremtRevealObserver = null;

  // EPs, clips, covers, line-up and concerts

  const list = name => Array.isArray(window[name]) ? window[name] : [];
  $("#eps").innerHTML = list("EPS").map(ep => `
    <article class="ep-card">
      <img src="${esc(ep.cover)}" alt="Cover artwork for ${esc(ep.title)}" loading="lazy">
      <div class="ep-body">
        <span class="ep-meta">${esc(ep.meta)}</span>
        <h4>${esc(ep.title)}</h4>
        <p>${esc(ep.text)}</p>
        <ol class="tracklist">${(ep.tracks || []).map(track => `<li>${esc(track)}</li>`).join("")}</ol>
        ${ep.link ? `<a class="under-link" href="${esc(ep.link)}" target="_blank" rel="noopener">Listen <span>↗</span></a>` : ""}
      </div>
    </article>`).join("");
  $("#clips").innerHTML = list("CLIPS").map(clip => `
    <article class="clip"><time>${esc(clip.year)}</time><h3>${esc(clip.title)}</h3><p>${esc(clip.credits)}</p></article>`).join("");
  $("#covers").innerHTML = list("COVERS").map(item => `
    <article class="clip"><h3>${esc(item.title)}</h3><p>${esc(item.credits)}</p></article>`).join("");
  $("#members").innerHTML = list("MEMBERS").map(member => `
    <article class="member">
      <img src="${esc(member.photo)}" alt="${esc(member.name)}, ${esc(member.role)}" loading="lazy">
      <div><h3>${esc(member.name)}</h3><p>${esc(member.role)}</p></div>
    </article>`).join("");
  $("#concerts").innerHTML = list("CONCERTS").map(group => `
    <div class="concert-year"><b>${esc(group.year)}</b>
      <ul>${group.shows.map(show => `<li><strong>${esc(show.name)}</strong><span>${esc(show.place)}</span></li>`).join("")}</ul>
    </div>`).join("");

  // Video selector

  const videos = Array.isArray(window.VIDEOS) ? window.VIDEOS : [];
  const player = $("#player"), thumbs = $("#thumbs");
  const validVideoId = id => /^[a-zA-Z0-9_-]{6,}$/.test(String(id || ""));
  const playVideo = (video, autoplay = false) => {
    if (!validVideoId(video.id)) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}${autoplay ? "?autoplay=1" : ""}`;
    iframe.title = video.title || "Groupe Tighremt video";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    player.replaceChildren(iframe);
  };
  if (videos.length) {
    const firstValid = videos.find(video => validVideoId(video.id));
    if (firstValid) playVideo(firstValid);
    thumbs.innerHTML = videos.map((video, index) => `
      <button class="video-thumb" type="button" data-index="${index}" aria-current="${video === firstValid ? "true" : "false"}">
        <img src="https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg" alt="" loading="lazy">
        <span><b>VIDEO ${String(index + 1).padStart(2, "0")}</b>${esc(video.title || "Watch video")}</span>
      </button>`).join("");
    thumbs.addEventListener("click", event => {
      const button = event.target.closest(".video-thumb");
      if (!button) return;
      const video = videos[Number(button.dataset.index)];
      if (!video || !validVideoId(video.id)) return;
      playVideo(video, true);
      $$(".video-thumb", thumbs).forEach(item => item.setAttribute("aria-current", String(item === button)));
    });
  }

  // Gallery with keyboard navigation

  const gallery = Array.isArray(window.GALLERY) ? window.GALLERY : [];
  const galleryRoot = $("#masonry"), lightbox = $("#lightbox"), lightboxImage = $("#lbImg");
  let activePhoto = 0, previousFocus = null;
  galleryRoot.innerHTML = gallery.length ? gallery.map((photo, index) => `
    <button class="gallery-item" type="button" data-index="${index}" aria-label="Open photo: ${esc(photo.alt || "Groupe Tighremt")}">
      <img src="${esc(photo.src)}" alt="${esc(photo.alt || "Groupe Tighremt")}" loading="lazy">
    </button>`).join("") : '<p class="gallery-empty">Add photographs to the GALLERY array in <code>data.js</code> to build this visual journal.</p>';
  const showPhoto = index => {
    if (!gallery.length) return;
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
  galleryRoot.addEventListener("click", event => {
    const button = event.target.closest(".gallery-item");
    if (button) openLightbox(Number(button.dataset.index));
  });
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showPhoto(activePhoto - 1));
  $("#lbNext").addEventListener("click", () => showPhoto(activePhoto + 1));
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;
    if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
    if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
    if (event.key === "Tab") {
      const controls = [$("#lbClose"), $("#lbPrev"), $("#lbNext")];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Events & concerts
  const events = Array.isArray(window.EVENTS) ? window.EVENTS : [];
  if (events.length) {
    $("#events").hidden = false;
    $("#navEvents").hidden = false;
    $("#eventList").innerHTML = events.map(event => `
      <li><div><strong>${esc(event.date || "Date to be announced")}</strong><br><span>${esc(event.city || "")}${event.venue ? ` · ${esc(event.venue)}` : ""}</span>${event.note ? `<span class="event-note">${esc(event.note)}</span>` : ""}</div>
      ${event.link ? `<a href="${esc(event.link)}" target="_blank" rel="noopener">Details / tickets ↗</a>` : ""}</li>`).join("");
  } else {
    $("#events").hidden = true;
    $("#navEvents").hidden = true;
  }

  // Contact form: until a Formspree ID is set, send through the visitor's email app.

  const form = $("#form"), formNote = $("#formNote");
  const BOOKING_EMAIL = "jawimanagement@gmail.com";
  if (form && form.getAttribute("action")?.includes("YOUR_FORM_ID")) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const lines = [`Name: ${data.get("name")}`, `Email: ${data.get("email")}`];
      if (data.get("organization")) lines.push(`Organization: ${data.get("organization")}`);
      lines.push("", data.get("message"));
      const body = lines.join("\n");
      window.location.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(data.get("subject") || "Message from the website")}&body=${encodeURIComponent(body)}`;
      formNote.textContent = "Your email app should now open with your message ready to send. If nothing happens, write to " + BOOKING_EMAIL + ".";
      formNote.setAttribute("role", "status");
    });
  }

  $("#year").textContent = new Date().getFullYear();

  // Lightweight decorative particles, disabled on small screens and reduced-motion devices

  const canvas = $("#particles"), context = canvas?.getContext("2d");
  let particles = [], canvasWidth = 0, canvasHeight = 0, animationFrame = 0;
  function resizeParticles() {
    if (!canvas || !context) return;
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
    if (!context || reduceMotion || document.hidden || window.innerWidth < 600) return;
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    particles.forEach(particle => {
      particle.y -= particle.speed;
      if (particle.y < -3) particle.y = canvasHeight + 3;
      context.beginPath();
      context.fillStyle = `rgba(198,154,80,${particle.alpha})`;
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    animationFrame = requestAnimationFrame(drawParticles);
  }
  resizeParticles();
  if (!reduceMotion && window.innerWidth >= 600) drawParticles();
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(animationFrame);
    if (!document.hidden && !reduceMotion && window.innerWidth >= 600) drawParticles();
  });
})();