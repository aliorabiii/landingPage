function showWelcomeMessage() {
  alert("Welcome to the world of web!");
}

function changeText() {
  document.getElementById("message").innerText =
    "You clicked me! I'm displaying your message written in JS!";
}
function hideShow() {
  var section = document.getElementById("youAre");

  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
}

const img = document.getElementById("drinkImage");

img.addEventListener("mouseover", function () {
  img.src = "images/Group.png"; // Change to the girl's image
});

img.addEventListener("mouseout", function () {
  img.src = "images/Illustration 2.png"; // Back to original drink image
});

const itemList = document.getElementById("itemList");
const showMoreBtn = document.getElementById("showMoreBtn");
const endMessage = document.getElementById("endMessage");

let totalItems = 0;
const maxItems = 16;
const batchSize = 4;

showMoreItems();

function showMoreItems() {
  // Check if we can add more
  if (totalItems >= maxItems) return;

  // Add 4 new items
  for (let i = 1; i <= batchSize; i++) {
    if (totalItems >= maxItems) break;

    totalItems++;
    const li = document.createElement("li");
    li.textContent = "Item " + totalItems;
    itemList.appendChild(li);
  }

  // If we've reached the max, hide button and show message
  if (totalItems >= maxItems) {
    showMoreBtn.style.display = "none";
    endMessage.style.display = "block";
  }
}
let pink = document.getElementById("pinky");
let colors = ["red", "blue", "green", "yellow"];
let currentIndex = 0;

function changeBg() {
  pink.style.backgroundColor = colors[currentIndex];
  currentIndex = (currentIndex + 1) % colors.length;
}


const navbar = document.getElementById("navbar");
navbar.style.position = "sticky";
navbar.style.top = "0";
navbar.style.zIndex = "1000";


window.addEventListener("scroll", function () {
  if (window.scrollY > 0) {
    navbar.style.backgroundColor = "#F4F4F4";
  } else {
    navbar.style.backgroundColor = "white";
  }
});

const toggleBtn = document.getElementById("themeToggleBtn");
const icon = document.getElementById("themeIcon");
const body = document.body;

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("darkmode");
  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");editModal
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("darkmode");

  const isDark = body.classList.contains("darkmode");

  // Change icon
  icon.classList.toggle("fa-moon", !isDark);
  icon.classList.toggle("fa-sun", isDark);

  // Save preference
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

function startTimer() {
  const timer = document.getElementById("timer");
  timer.innerHTML

}


 let timeLeft = 3600; 

  const timer = document.getElementById('timer');

  const countdown = setInterval(() => {
    const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
    const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');

    timer.textContent = `${h}:${m}:${s}`;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      timer.textContent = "00:00:00";
    }

    timeLeft--;
  }, 1000);navbar


  