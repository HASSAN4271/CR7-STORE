const warningBtn = document.querySelector("#warningBtn");
const jersey = document.querySelector(".jersey");
const dropdownLink = document.querySelectorAll(".dropdown-link");
const backToTop = document.getElementById("backToTop");
const loginBtn = document.querySelector(".login-btn");
const registerBtn = document.querySelector(".register-btn");

const loginEmail = document.querySelector(".login-email-input");
const loginPass = document.querySelector(".login-pass-input");

const registerEmail = document.querySelector(".register-email-input");
const registerPass = document.querySelector(".register-pass-input"); // ⚡ fix selector (you had login-pass-input again!)
const registerPhone = document.querySelector(".register-phone-input");
const registerAddress = document.querySelector(".register-address-input");

const loginSubText = document.querySelector(".login-email-sub-text");
const registerSubText = document.querySelector(".register-email-sub-text");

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
    if (
      (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") &&
      e.key === " "
    ) {
      return; // ✅ don’t block space inside inputs
    }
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

// REGISTER FUNCTION
let registerbtn = () => {
  const registerEmailValue = registerEmail.value.trim();
  const registerPassValue = registerPass.value.trim();
  const registerPhoneValue = registerPhone.value.trim();
  const registerAddressValue = registerAddress.value.trim();

  if (
    !registerEmailValue ||
    !registerPassValue ||
    !registerPhoneValue ||
    !registerAddressValue
  ) {
    registerSubText.innerText = "Please fill all sections";
    registerSubText.style.color = "red";
    return;
  } else {
    registerSubText.innerText = "Registered successful!";
    registerSubText.style.color = "green";

    // ✅ Save values to localStorage
    localStorage.setItem("userEmail", registerEmailValue);
    localStorage.setItem("userPass", registerPassValue);
    localStorage.setItem("userPhone", registerPhoneValue);
    localStorage.setItem("userAddress", registerAddressValue);
  }
};

// LOGIN FUNCTION
let loginbtn = () => {
  const loginEmailValue = loginEmail.value.trim();
  const loginPassValue = loginPass.value.trim();

  // ✅ Retrieve stored values
  const storedEmail = localStorage.getItem("userEmail");
  const storedPass = localStorage.getItem("userPass");

  // ✅ Check if fields are empty
  if (!loginEmailValue || !loginPassValue) {
    loginSubText.innerText = "Please enter both email and password";
    loginSubText.style.color = "red";
    return;
  }

  // ✅ Validate credentials
  if (loginEmailValue === storedEmail && loginPassValue === storedPass) {
    loginSubText.innerText = "Login successful!";
    loginSubText.style.color = "green";

    setTimeout(() => {
      window.location.href = "index.html"; // 👈 your homepage/dashboard
    }, 1000);
  } else {
    loginSubText.innerText = "Invalid Email or Password";
    loginSubText.style.color = "red";
  }
};

// EVENT LISTENERS
registerBtn.addEventListener("click", registerbtn);
loginBtn.addEventListener("click", loginbtn);

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});
// Show loader for a fixed time (e.g. 3 seconds)
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 2000); // 3000ms = 3 seconds
});
