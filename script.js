/* ==========================================================
   Bhevin's Portfolio — script.js
   Powers themes, likes, fun facts, filters, lightbox,
   and smooth scroll animations.
   ========================================================== */

// ========== FOOTER YEAR ==========
const yearSpot = document.getElementById("year");
if (yearSpot) {
  yearSpot.textContent = new Date().getFullYear();
}


// ========== "SAY HELLO" BUTTON ==========
const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");
const greetings = [
  "Hello! I like to eat bananas!",
  "Hey there! Welcome to my portfolio!",
  "Hi! Thanks for checking out my code!",
  "Yo! Try clicking the Themes button in the corner!"
];
let greetingIndex = 0;

if (helloButton && helloMessage) {
  helloButton.addEventListener("click", function () {
    helloMessage.textContent = greetings[greetingIndex];
    greetingIndex = (greetingIndex + 1) % greetings.length;
  });
}


// ========== THEMES (WITH COLLAPSIBLE PICKER) ==========
const themeToggle = document.getElementById("theme-toggle");
const themeBox = document.getElementById("theme-box");
const themeButtons = document.querySelectorAll(".theme-box button[data-theme]");

function setTheme(themeName) {
  document.body.className = themeName;
  localStorage.setItem("bhevin-theme", themeName);

  themeButtons.forEach(function (btn) {
    const isActive = btn.getAttribute("data-theme") === themeName;
    btn.classList.toggle("active-theme", isActive);
  });
}

const savedTheme = localStorage.getItem("bhevin-theme") || "";
setTheme(savedTheme);

themeButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    setTheme(btn.getAttribute("data-theme"));
  });
});

if (themeToggle && themeBox) {
  themeToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    const isOpen = !themeBox.hidden;
    themeBox.hidden = isOpen;
    themeToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  // Close theme picker when clicking outside it
  document.addEventListener("click", function (event) {
    if (!themeBox.hidden && !themeBox.contains(event.target) && event.target !== themeToggle) {
      themeBox.hidden = true;
      themeToggle.setAttribute("aria-expanded", "false");
    }
  });
}


// ========== LIKE BUTTON & VERCEL API SYNC ==========
let likes = Number(localStorage.getItem("bhevin-likes")) || 0;

const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");

function updateLikeUI(newLikes, shouldBump) {
  likes = newLikes;
  if (likeCount) {
    likeCount.textContent = likes;
    if (shouldBump) {
      likeCount.classList.remove("bump");
      void likeCount.offsetWidth; // restart animation
      likeCount.classList.add("bump");
    }
  }
  localStorage.setItem("bhevin-likes", likes);
  if (likeButton && likes >= 10) {
    likeButton.textContent = "❤️ Loved it!";
  }
}

updateLikeUI(likes, false);

async function fetchLikes() {
  try {
    const res = await fetch("/api/likes");
    if (res.ok) {
      const data = await res.json();
      if (typeof data.likes === "number" && data.likes !== likes) {
        updateLikeUI(data.likes, false);
      }
    }
  } catch (err) {
    // Running locally without Vercel API; localStorage fallback is used
  }
}

fetchLikes();
setInterval(fetchLikes, 3000);

function celebrateMilestone(count) {
  const banner = document.createElement("div");
  banner.className = "milestone-banner";
  banner.textContent = "🎉 " + count + " Likes! Awesome!";
  document.body.appendChild(banner);
  setTimeout(function () {
    banner.remove();
  }, 2400);

  const emojis = ["🎉", "✨", "💜", "⭐", "🔥", "🎊"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.appendChild(piece);
    setTimeout(function () {
      piece.remove();
    }, 2600);
  }
}

if (likeButton) {
  likeButton.addEventListener("click", async function () {
    const nextLikes = likes + 1;
    updateLikeUI(nextLikes, true);
    if (nextLikes > 0 && nextLikes % 10 === 0) {
      celebrateMilestone(nextLikes);
    }
    try {
      const res = await fetch("/api/likes", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.likes === "number") {
          updateLikeUI(data.likes, false);
        }
      }
    } catch (err) {
      // Running locally without Vercel API; localStorage fallback is used
    }
  });
}


// ========== RANDOM FUN FACTS (NO IMMEDIATE REPEATS) ==========
const funFacts = [
  "I can solve a Rubik's cube",
  "My favourite food is pizza",
  "I once stayed up until midnight coding",
  "I like to play with Lego",
  "I have a dog — his name is Snoopy"
];

const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");
let lastFactIndex = -1;

if (factButton && factText) {
  factButton.addEventListener("click", function () {
    let randomIndex = Math.floor(Math.random() * funFacts.length);
    if (funFacts.length > 1 && randomIndex === lastFactIndex) {
      randomIndex = (randomIndex + 1) % funFacts.length;
    }
    lastFactIndex = randomIndex;

    // Restart the gentle rise animation on each new fact
    factText.style.animation = "none";
    void factText.offsetWidth;
    factText.style.animation = "";
    factText.textContent = funFacts[randomIndex];
  });
}


// ========== IMAGE LIGHTBOX (CLICK OR ESCAPE TO CLOSE) ==========
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(img) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  if (lightboxCaption) {
    lightboxCaption.textContent = img.alt;
  }
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".slide-item img").forEach(function (img) {
  img.addEventListener("click", function () {
    openLightbox(img);
  });
});

if (lightbox) {
  lightbox.addEventListener("click", function (event) {
    if (event.target !== lightboxImg) {
      closeLightbox();
    }
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
    if (themeBox && !themeBox.hidden) {
      themeBox.hidden = true;
      themeToggle.setAttribute("aria-expanded", "false");
    }
  }
});


// ========== PROJECT FILTER BUTTONS ==========
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-grid .card");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach(function (card) {
      const tag = card.querySelector(".tag");
      const tagText = tag ? tag.textContent.trim() : "";
      if (filter === "all" || tagText === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});


// ========== BACK TO TOP, HEADER SHADOW & SCROLL PROGRESS ==========
const topBar = document.querySelector(".top-bar");
const topButton = document.getElementById("top-button");
const scrollProgress = document.getElementById("scroll-progress");

function updateScrollUI() {
  const scrollY = window.scrollY;

  if (topBar) {
    topBar.classList.toggle("scrolled", scrollY > 10);
  }

  if (topButton) {
    topButton.classList.toggle("show", scrollY > 300);
  }

  if (scrollProgress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min((scrollY / scrollable) * 100, 100) : 0;
    scrollProgress.style.width = progress + "%";
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (topButton) {
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


// ========== SCROLL REVEAL ANIMATIONS ==========
const revealTargets = [
  { selector: ".section-title", modifier: "reveal-left" },
  { selector: ".filter-bar", modifier: "" },
  { selector: ".project-grid .card", modifier: "reveal-scale", stagger: 90 },
  { selector: ".about-text", modifier: "" },
  { selector: ".likes li", modifier: "reveal-left", stagger: 80 },
  { selector: ".slide-item", modifier: "reveal-scale", stagger: 100 },
  { selector: ".contact-main", modifier: "" },
  { selector: ".photo-card", modifier: "reveal-scale" }
];

const elementsToReveal = [];

revealTargets.forEach(function (group) {
  document.querySelectorAll(group.selector).forEach(function (el, index) {
    el.classList.add("reveal");
    if (group.modifier) {
      el.classList.add(group.modifier);
    }
    if (group.stagger) {
      el.style.transitionDelay = (index * group.stagger) + "ms";
    }
    elementsToReveal.push(el);
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("visible");
        observer.unobserve(el);

        const delayMs = parseFloat(el.style.transitionDelay) || 0;
        setTimeout(function () {
          el.style.transitionDelay = "";
          el.classList.add("settled");
        }, delayMs + 700);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elementsToReveal.forEach(function (el) {
    revealObserver.observe(el);
  });
} else {
  elementsToReveal.forEach(function (el) {
    el.classList.add("visible", "settled");
  });
}


// ========== HIGHLIGHT ACTIVE MENU LINK ON SCROLL ==========
const navLinks = document.querySelectorAll(".menu a");
const trackedSections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window && trackedSections.length > 0) {
  const navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(function (link) {
          link.classList.toggle("nav-active", link.getAttribute("href") === "#" + id);
        });
      }
    });
  }, {
    rootMargin: "-40% 0px -50% 0px"
  });

  trackedSections.forEach(function (section) {
    navObserver.observe(section);
  });
}
