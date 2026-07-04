/* ====================================================
   1. ACTIVE NAVIGATION LINK ON SCROLL
   Fungsi: Mengubah warna menu navbar agar sesuai
   dengan section yang sedang dilihat di layar.
==================================================== */

const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute("id");

    const currentLink = document.querySelector(
      `.nav-links a[href*="${sectionId}"]`,
    );

    if (!currentLink) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      currentLink.classList.add("active-link");
    } else {
      currentLink.classList.remove("active-link");
    }
  });
}

window.addEventListener("scroll", scrollActive);

/* ====================================================
   1b. HAMBURGER MENU (MOBILE)
   Fungsi: Membuka/menutup panel navigasi di layar
   sempit, dan menutupnya otomatis saat salah satu
   link diklik.
==================================================== */
const navToggle = document.getElementById("nav-toggle");
const navLinksPanel = document.getElementById("nav-links");

function closeNavPanel() {
  if (!navToggle || !navLinksPanel) return;
  navLinksPanel.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navLinksPanel) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinksPanel.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinksPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavPanel);
  });

  // Tutup panel kalau layar dilebarkan balik ke ukuran desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeNavPanel();
  });
}

/* ====================================================
   2. REVEAL ANIMATION ON SCROLL
   Fungsi: Menambahkan class CSS untuk memicu animasi
   fade-in ketika elemen masuk ke dalam pandangan layar.
==================================================== */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ====================================================
   3. PROJECT CAROUSEL
   Fungsi: Menggulir daftar proyek secara horizontal
   lewat tombol panah, dan menonaktifkan tombol saat
   sudah mencapai ujung carousel.
==================================================== */
const carouselTrack = document.getElementById("project-carousel");
const carouselPrev = document.querySelector(".carousel-prev");
const carouselNext = document.querySelector(".carousel-next");

function scrollCarousel(direction) {
  if (!carouselTrack) return;
  const firstCard = carouselTrack.querySelector(".project-card");
  const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320;
  const gap = 32; // sesuai gap 2rem di CSS
  carouselTrack.scrollBy({
    left: direction * (cardWidth + gap),
    behavior: "smooth",
  });
}

function updateCarouselButtons() {
  if (!carouselTrack || !carouselPrev || !carouselNext) return;
  const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth - 1;
  carouselPrev.disabled = carouselTrack.scrollLeft <= 0;
  carouselNext.disabled = carouselTrack.scrollLeft >= maxScroll;
}

if (carouselTrack && carouselPrev && carouselNext) {
  carouselPrev.addEventListener("click", () => scrollCarousel(-1));
  carouselNext.addEventListener("click", () => scrollCarousel(1));
  carouselTrack.addEventListener("scroll", updateCarouselButtons);
  window.addEventListener("resize", updateCarouselButtons);
  updateCarouselButtons();
}

/* ====================================================
   3b. TIMELINE "LIHAT SEMUA" TOGGLE
   Fungsi: Menampilkan/menyembunyikan item pengalaman
   tambahan di section Pengalaman & Organisasi.
==================================================== */
const timelineToggle = document.getElementById("timeline-toggle");
const timelineExtra = document.getElementById("timeline-extra");

if (timelineToggle && timelineExtra) {
  const toggleLabel = timelineToggle.querySelector("span");

  timelineToggle.addEventListener("click", () => {
    const isOpen = timelineExtra.classList.toggle("open");
    timelineToggle.setAttribute("aria-expanded", String(isOpen));
    if (toggleLabel) {
      toggleLabel.textContent = isOpen
        ? "Tampilkan Lebih Sedikit"
        : "Lihat Semua Pengalaman";
    }
  });
}

/* ====================================================
   4. MUSIC PLAYER CONTROLLER
   Fungsi: Menyalakan dan mematikan lagu menggunakan
   HTML5 Audio API.
==================================================== */
const playBtn = document.getElementById("play-btn");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    playBtn.innerHTML = "▶️ Lofi Vibe";
    playBtn.classList.remove("playing");
  } else {
    bgMusic.play();
    playBtn.innerHTML = "⏸️ Pause Vibe";
    playBtn.classList.add("playing");
  }
  isPlaying = !isPlaying;
});

/* ====================================================
   5. DARK MODE TOGGLE & LOCAL STORAGE
   Fungsi: Mengganti tema web dan menyimpannya di
   browser pengguna.
==================================================== */
const themeToggle = document.getElementById("theme-toggle");
const bodyElement = document.body;

const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
  bodyElement.classList.add("dark-theme");
  themeToggle.innerHTML = "☀️";
}

themeToggle.addEventListener("click", () => {
  bodyElement.classList.toggle("dark-theme");

  if (bodyElement.classList.contains("dark-theme")) {
    themeToggle.innerHTML = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.innerHTML = "🌙";
    localStorage.setItem("theme", "light");
  }
});