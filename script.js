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

lightButton.addEventListener("click", function () {
  document.body.className = "";        // no class = normal colours
});

darkButton.addEventListener("click", function () {
  document.body.className = "dark";    // uses the body.dark colours in style.css
});

oceanButton.addEventListener("click", function () {
  document.body.className = "ocean";    // uses the body.Ocean colours in style.css
});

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
// The count starts at 0. "let" is like const, but it's allowed to change later.
let likes = 0;

const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");

/*
  Fill in the blanks ___ below, then delete the slash-star and star-slash
  around the code so it runs.

  Clues:
    - Which word means "when it's clicked"?
    - likes = likes + 1  means "take likes and add 1 to it"
    - Which variable shows the number on the page?
*/
likeButton.addEventListener("click", function () {
  likes = likes + 1;
  likeCount.textContent = likes;
});
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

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
