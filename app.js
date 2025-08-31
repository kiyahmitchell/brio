const coverBox = document.getElementById("cover-box");
const leftLink = document.querySelector("#left-area #login-link");
const rightLink = document.querySelector("#right-area #signup-link");

const leftArea = document.getElementById("left-area");
const rightArea = document.getElementById("right-area");

function slideCoverBox(toRight) {
  console.log("Sliding:", toRight);
  if (toRight) {
    coverBox.style.transform = "translateX(50vw)";
  } else {
    coverBox.style.transform = "translateX(0)";
  }
}

function showPanel(panel) {
  if (window.innerWidth <= 900) {
    if (panel === "left") {
      leftArea.classList.add("active");
      rightArea.classList.remove("active");
    } else {
      rightArea.classList.add("active");
      leftArea.classList.remove("active");
    }
  }
}

leftLink.addEventListener("click", function (e) {
  e.preventDefault();
  if (window.innerWidth <= 900) {
    showPanel("right");
  } else {
    slideCoverBox(false);
  }
});

rightLink.addEventListener("click", function (e) {
  e.preventDefault();
  if (window.innerWidth <= 900) {
    showPanel("left");
  } else {
    slideCoverBox(true);
  }
});

// On load, show left panel by default on mobile
window.addEventListener("DOMContentLoaded", function () {
  if (window.innerWidth <= 900) {
    showPanel("left");
  }
});

// On resize, reset panels for desktop/mobile
window.addEventListener("resize", function () {
  if (window.innerWidth > 900) {
    leftArea.classList.remove("active");
    rightArea.classList.remove("active");
    coverBox.style.transform = "translateX(0)";
  } else {
    showPanel("left");
  }
});

