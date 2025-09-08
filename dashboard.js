const warningBtn = document.querySelector("#warningBtn");
const jersey = document.querySelector(".jersey");
const dropdownLink = document.querySelectorAll(".dropdown-link");
const backToTop = document.getElementById("backToTop");
const DashAccBox = document.querySelector(".dash-acc-box");
const DashAcc = document.querySelector(".dash-acc");
const DashPayBox = document.querySelector(".dash-pay-box");
const DashPay = document.querySelector(".dash-pay");
const DashCartBox = document.querySelector(".dash-cart-box");
const DashCart = document.querySelector(".dash-cart");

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
document.getElementById("showEmail").textContent =
  localStorage.getItem("userEmail");
document.getElementById("showPhone").textContent =
  localStorage.getItem("userPhone");
document.getElementById("showAddress").textContent =
  localStorage.getItem("userAddress");
document.getElementById("logoutBtn").addEventListener("click", () => {
  // ✅ Clear login details from localStorage
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userPhone");
  localStorage.removeItem("userPass");
  localStorage.removeItem("userAddress");

  // ✅ Redirect back to login page
  window.location.href = "account.html";
});
DashAccBox.addEventListener("click", () => {
  DashAcc.classList.remove("hide");
  DashPay.classList.add("hide");
  DashCart.classList.add("hide");
});
DashPayBox.addEventListener("click", () => {
  DashAcc.classList.add("hide");
  DashPay.classList.remove("hide");
  DashCart.classList.add("hide");
});
DashCartBox.addEventListener("click", () => {
  DashAcc.classList.add("hide");
  DashPay.classList.add("hide");
  DashCart.classList.remove("hide");
});
const pfpInput = document.getElementById("pfpInput");
const pfpPreview = document.getElementById("pfpPreview");
const removeBtn = document.getElementById("removePfp");

const DEFAULT_AVATAR = "default-avatar.png"; // path to your default image

// Upload and preview
pfpInput.addEventListener("change", () => {
  const file = pfpInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      pfpPreview.src = e.target.result;
      localStorage.setItem("profilePic", e.target.result);
      removeBtn.style.display = "inline-block";
    };
    reader.readAsDataURL(file);
  }
});

// Remove profile picture
removeBtn.addEventListener("click", () => {
  pfpPreview.src = DEFAULT_AVATAR;
  localStorage.removeItem("profilePic");
  removeBtn.style.display = "none";
});

// Load saved picture on reload
const savedPic = localStorage.getItem("profilePic");
if (savedPic) {
  pfpPreview.src = savedPic;
  removeBtn.style.display = "inline-block";
}

document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".payment-box");

  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      boxes.forEach((b) => b.classList.remove("selected"));
      box.classList.add("selected");
      console.log(box.className + " selected"); // debug check
    });
  });
});
