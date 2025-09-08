const warningBtn = document.querySelector("#warningBtn");
const jersey = document.querySelector(".jersey");
const dropdownLink = document.querySelectorAll(".dropdown-link");
const backToTop = document.getElementById("backToTop");

// Show / hide button
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.visibility = "visible";
  } else {
    backToTop.style.visibility = "hidden";
  }
});

// Force smooth scroll with requestAnimationFrame
function smoothScrollToTop(duration = 600) {
  const start = window.scrollY;
  const startTime = performance.now();

  function scrollStep(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing (easeOutCubic)
    const ease = 1 - Math.pow(1 - progress, 3);

    window.scrollTo(0, start * (1 - ease));

    if (progress < 1) {
      requestAnimationFrame(scrollStep);
    }
  }

  requestAnimationFrame(scrollStep);
}

backToTop.addEventListener("click", () => {
  smoothScrollToTop(800); // 800ms smooth scroll
});

// Dismiss warning
warningBtn.addEventListener("click", () => {
  document.querySelector(".warning").style.display = "none";
  document.querySelector(".jersey-dropdown").style.marginTop = "0px";
});

// Dropdown behavior
jersey.addEventListener("mouseover", () => {
  document.querySelector(".dropdown").style.opacity = "1";
  document.querySelector(".dropdown").style.pointerEvents = "auto";
  jersey.style.cursor = "pointer";
  jersey.style.borderBottom = "2px solid #1da1db";
  jersey.style.color = "#1da1db";
});
jersey.addEventListener("mouseout", () => {
  document.querySelector(".dropdown").style.opacity = "0";
  document.querySelector(".dropdown").style.pointerEvents = "none";
  jersey.style.borderBottom = "";
  jersey.style.color = "black";
});

dropdownLink.forEach((link) => {
  link.addEventListener("mouseover", () => {
    document.querySelector(".dropdown").style.opacity = "1";
    document.querySelector(".dropdown").style.pointerEvents = "auto";
    jersey.style.color = "#1da1db";
    jersey.style.borderBottom = "2px solid #1da1db";
  });
  link.addEventListener("mouseout", () => {
    document.querySelector(".dropdown").style.opacity = "0";
    document.querySelector(".dropdown").style.pointerEvents = "none";
    jersey.style.color = "black";
    jersey.style.borderBottom = "none";
  });
});
(function () {
  const scrollSpeed = 80; // smaller = slower
  const scrollEase = 0.1; // closer to 1 = smoother

  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let isScrolling = false;

  function updateScroll() {
    if (!isScrolling) return;
    currentScroll += (targetScroll - currentScroll) * scrollEase;
    window.scrollTo(0, currentScroll);

    if (Math.abs(targetScroll - currentScroll) > 0.5) {
      requestAnimationFrame(updateScroll);
    } else {
      isScrolling = false;
    }
  }

  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetScroll += e.deltaY > 0 ? scrollSpeed : -scrollSpeed;
      targetScroll = Math.max(
        0,
        Math.min(targetScroll, document.body.scrollHeight - window.innerHeight)
      );
      if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(updateScroll);
      }
    },
    { passive: false }
  );

  // Optional: arrow keys / spacebar smooth scroll
  window.addEventListener("keydown", (e) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key)) {
      e.preventDefault();
      if (e.key === "ArrowDown" || e.key === " ")
        targetScroll += scrollSpeed * 10;
      if (e.key === "ArrowUp") targetScroll -= scrollSpeed * 10;
      if (e.key === "PageDown") targetScroll += window.innerHeight * 0.9;
      if (e.key === "PageUp") targetScroll -= window.innerHeight * 0.9;

      targetScroll = Math.max(
        0,
        Math.min(targetScroll, document.body.scrollHeight - window.innerHeight)
      );
      if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(updateScroll);
      }
    }
  });
})();
function counter(id, end, duration, suffix = "") {
  let obj = document.getElementById(id);
  let startTime = null;

  function animateCounter(timestamp) {
    if (!startTime) startTime = timestamp;
    let progress = Math.min((timestamp - startTime) / duration, 1); // 0 → 1
    let current = Math.floor(progress * end);
    obj.innerText = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(animateCounter);
    } else {
      obj.innerText = end + suffix; // ensure exact final value
    }
  }

  requestAnimationFrame(animateCounter);
}

// Run counters (all finish in 2s)
counter("count1", 1000, 2000);
counter("count2", 500, 2000);
counter("count3", 98, 2000, "%");
// SEARCH OVERLAY
const openSearch = document.querySelector(".mag"); // magnifying glass
const closeSearch = document.getElementById("closeSearch");
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = searchOverlay.querySelector("input");

// open overlay
openSearch.addEventListener("click", () => {
  searchOverlay.classList.add("active");
  searchInput.focus();
});

// close overlay
closeSearch.addEventListener("click", () => {
  searchOverlay.classList.remove("active");
});

// close on outside click
searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.remove("active");
  }
});

// search functionality
searchOverlay.querySelector("button").addEventListener("click", () => {
  performSearch();
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch();
  }
});

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  let targetPage = null;

  if (query.includes("messi")) targetPage = "messi.html";
  if (query.includes("cr7") || query.includes("ronaldo"))
    targetPage = "cr7.html";
  if (query.includes("maldini")) targetPage = "maldini.html";

  if (query.includes("real")) targetPage = "real.html";
  if (query.includes("man") || query.includes("united"))
    targetPage = "man.html";
  if (query.includes("barca") || query.includes("barcelona"))
    targetPage = "barca.html";

  if (targetPage) {
    window.location.href = targetPage; // redirect to page
  } else {
    alert("No matching page found!");
  }
}
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});
// Show loader for a fixed time (e.g. 3 seconds)
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 2000); // 3000ms = 3 seconds
});
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
