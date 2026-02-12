const videos = document.querySelectorAll(".video");

const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeBtn = document.querySelector(".video-close");

// Hover play / pause
videos.forEach(video => {
  video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });

  // Click → open modal
  video.addEventListener("click", () => {
    modal.classList.add("active");

    modalVideo.src = video.src;
    modalVideo.currentTime = 0;
    modalVideo.play();

    modalTitle.textContent = video.dataset.title;
    modalDescription.textContent = video.dataset.description;

    document.body.style.overflow = "hidden";
  });
});

// Close modal
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.remove("active");
  modalVideo.pause();
  modalVideo.src = "";
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navList = document.querySelector(".nav-list");

  if (!hamburger || !navList) {
    console.log("Hamburger or nav list not found");
    return;
  }

  hamburger.addEventListener("click", () => {
    navList.classList.toggle("active");
    console.log("Menu toggled");
  });
});

