/* ==========================================================
   Hi Bhevin! This is script.js. It is the BRAIN of your website.
   JavaScript makes things HAPPEN when you click, type or load the page.

   Lines starting with // are comments. The browser ignores them.

   THE 3 BIG IDEAS IN THIS FILE

   1. FIND something on the page:
        document.getElementById("hello-button")
      This looks for the HTML tag that has id="hello-button".

   2. LISTEN for something to happen:
        button.addEventListener("click", function () { ... });
      This means "when the button is clicked, do the stuff in { }".

   3. CHANGE something:
        message.textContent = "Hi!";
      This changes the words inside a tag.

   SECRET TOOL: Press F12 in your browser (or right-click, then "Inspect")
   and open the "Console" tab. If your code has a mistake,
   a red message there tells you which line it's on.
   ========================================================== */


// ========== EXAMPLE 1: Put this year in the footer ==========
// "const" makes a VARIABLE: a box with a name that stores something.
const yearSpot = document.getElementById("year");
yearSpot.textContent = new Date().getFullYear();


// ========== EXAMPLE 2: The "Say hello" button ==========
const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");

helloButton.addEventListener("click", function () {
  helloMessage.textContent = "Hello! I like to eat bananas!";
});

/*
  MISSION J1 (easy): Change the hello message to say something funny.
  Remember: the words must stay INSIDE the quote marks " ".

  QUIZ J1: What happens if you delete one of the quote marks?
    A) It still works fine
    B) The code breaks, and the Console shows a red error
    C) The message gets louder
  Try it, look at the Console (F12), then fix it! My answer: B
*/


// ========== EXAMPLE 3: Theme buttons ==========
const lightButton = document.getElementById("light-button");
const darkButton = document.getElementById("dark-button");
const oceanButton = document.getElementById("ocean-button");
const forestButton = document.getElementById("forest-button");
const sunsetButton = document.getElementById("sunset-button");
const neonButton = document.getElementById("neon-button");

// Load saved theme from localStorage (if any)
const savedTheme = localStorage.getItem("bhevin-theme");
if (savedTheme) {
  document.body.className = savedTheme;
}

function setTheme(themeName) {
  document.body.className = themeName;
  localStorage.setItem("bhevin-theme", themeName);
}

lightButton.addEventListener("click", function () { setTheme(""); });
darkButton.addEventListener("click", function () { setTheme("dark"); });
oceanButton.addEventListener("click", function () { setTheme("ocean"); });
forestButton.addEventListener("click", function () { setTheme("forest"); });
sunsetButton.addEventListener("click", function () { setTheme("sunset"); });
neonButton.addEventListener("click", function () { setTheme("neon"); });

/*
  QUIZ J2: When you click Dark, JavaScript does NOT change any colours itself.
  So how do the colours change?
    A) JavaScript adds class="dark" to the body, and CSS has colours ready for that class
    B) The browser picks a random dark colour
    C) The button is secretly a picture
  My answer: A

  MISSION J2 (part 3 of 3): Make your Ocean button work.
  (You did part 1 in style.css. For part 2, add this to index.html next to the other theme buttons:
     <button id="ocean-button">🌊 Ocean</button>  )
  Now copy the darkButton code above, paste it below,
  and change "dark" to "ocean" in BOTH places (the id and the class).
  Careful: the id must match EXACTLY, including small letters.
*/

// ========== MISSION J3: The Like button ==========
let likes = Number(localStorage.getItem("bhevin-likes")) || 0;

const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");

function updateLikeUI(newLikes) {
  likes = newLikes;
  likeCount.textContent = likes;
  localStorage.setItem("bhevin-likes", likes);
  if (likes >= 10) {
    likeButton.textContent = "❤️ Loved it!";
  }
}

updateLikeUI(likes);

// Sync likes from Vercel (/api/likes) every 3 seconds
async function fetchLikes() {
  try {
    const res = await fetch("/api/likes");
    if (res.ok) {
      const data = await res.json();
      if (typeof data.likes === "number") {
        updateLikeUI(data.likes);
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

likeButton.addEventListener("click", async function () {
  const nextLikes = likes + 1;
  updateLikeUI(nextLikes);
  if (nextLikes > 0 && nextLikes % 10 === 0) {
    celebrateMilestone(nextLikes);
  }
  try {
    const res = await fetch("/api/likes", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      if (typeof data.likes === "number") {
        updateLikeUI(data.likes);
      }
    }
  } catch (err) {
    // Running locally without Vercel API; localStorage fallback is used
  }
});


/*
  QUIZ J3: Why do we use "let likes" and not "const likes"?
    A) Because the number of likes has to CHANGE, and const can't change
    B) let is shorter to type
    C) const only works with words
  My answer: A

  BONUS J3: Make the button say "❤️ Loved it!" after 10 likes.
  Clue: use an  if  statement:
      if (likes === 10) {
        likeButton.textContent = "...";
      }
  Where does it need to go? Inside or outside the click function? Why?
*/


// ========== MISSION J4: Random fun fact (a bit harder!) ==========
/*
  An ARRAY is a list stored in one variable. It uses square brackets [ ].
  Each item has a number called an INDEX. The first item is number 0, not 1!

  QUIZ J4: In the list below, what is funFacts[1]?
    A) "I can solve a Rubik's cube"
    B) "My favourite food is pizza"
    C) Nothing, lists start at 1
  My answer:  b

  Your job:
  1. Change the facts to real ones about you. Add more if you like!
  2. In index.html, add a button with id="fact-button" and an empty p with id="fact-text".
  3. Remove the slash-star and star-slash around the code below.
  4. Click your button lots of times. Does it change?
*/
const funFacts = [
  "I can solve a Rubik's cube",
  "My favourite food is pizza",
  "I once stayed up until midnight coding",
    "I like to play with lego",
    "I have a dog his name is snoopy",
];


const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

factButton.addEventListener("click", function () {
  // Math.random() gives a random number between 0 and 1 (like 0.73).
  // We multiply by how many facts there are, then round DOWN to a whole number.
  const randomNumber = Math.floor(Math.random() * funFacts.length);
  factText.textContent = funFacts[randomNumber];
});


/*
  THINK ABOUT IT:
  1. Why do we write  funFacts.length  instead of just typing the number 3?
     (Clue: what happens when you add a 4th fact?)
  2. Make up your own button idea. What should happen when someone clicks it?
     Write your plan here in normal words first, then try to code it!
  My thoughts: ___
*/

document.querySelectorAll(".slides img").forEach(function (img) {
  img.addEventListener("click", function () {
    img.classList.toggle("big");
  });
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

// ========== BACK TO TOP BUTTON & SCROLL PROGRESS BAR ==========
const topButton = document.getElementById("top-button");
const scrollProgress = document.getElementById("scroll-progress");

function updateScrollUI() {
  if (window.scrollY > 300) {
    topButton.classList.add("show");
  } else {
    topButton.classList.remove("show");
  }

  if (scrollProgress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min((window.scrollY / scrollable) * 100, 100) : 0;
    scrollProgress.style.width = progress + "%";
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========== SCROLL REVEAL ANIMATIONS ==========
// Pick which elements animate in when you scroll down to them.
const revealTargets = [
  { selector: ".section-title", modifier: "reveal-left" },
  { selector: ".filter-bar", modifier: "" },
  { selector: ".project-grid .card", modifier: "reveal-scale", stagger: 90 },
  { selector: ".about-text", modifier: "" },
  { selector: ".likes li", modifier: "reveal-left", stagger: 80 },
  { selector: ".slides img", modifier: "reveal-scale", stagger: 100 },
  { selector: "#contact .big-link", modifier: "" },
  { selector: ".my-photo", modifier: "reveal-scale" },
  { selector: "#contact p", modifier: "" },
  { selector: "#fact-button", modifier: "" }
];

const elementsToReveal = [];

revealTargets.forEach(function (group) {
  const nodes = document.querySelectorAll(group.selector);
  nodes.forEach(function (el, index) {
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

        // Clear the stagger delay after the entrance finishes so hover stays snappy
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
  // Fallback for very old browsers: show everything right away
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
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("nav-active");
          } else {
            link.classList.remove("nav-active");
          }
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