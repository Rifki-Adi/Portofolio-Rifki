// Loading screen
window.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loaderScreen");
  const progress = document.getElementById("loaderProgress");
  let width = 0;

  const interval = setInterval(() => {
    width += 25;
    if (progress) progress.style.width = `${Math.min(width, 100)}%`;
    if (width >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        if (loader) loader.classList.add("hidden");
      }, 250);
    }
  }, 120);

  // Set current year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Load custom photos from admin.html (localStorage)
  try {
    const savedPhotos = JSON.parse(localStorage.getItem("portfolio-photos") || "{}");
    const keyToAlt = {
      "exp-uika-1": "Dokumentasi Asisten Praktikum 1",
      "exp-uika-2": "Dokumentasi Asisten Praktikum 2",
      "exp-uika-3": "Dokumentasi Asisten Praktikum 3",
      "exp-uika-4": "Dokumentasi Asisten Praktikum 4",
      "exp-indocement-1": "Dokumentasi Indocement 1",
      "exp-indocement-2": "Dokumentasi Indocement 2",
      "exp-indocement-3": "Dokumentasi Indocement 3",
      "exp-indocement-4": "Dokumentasi Indocement 4",
      "exp-indocement-5": "Dokumentasi Indocement 5",
      "exp-indocement-6": "Dokumentasi Indocement 6",
      "hw-1": "Hardware Smart Parking Unit & Sensor",
      "hw-2": "Hardware Smart Parking Rangkaian ESP32",
      "hw-3": "Hardware Smart Parking Uji Coba Sistem",
    };
    Object.entries(keyToAlt).forEach(([key, alt]) => {
      if (savedPhotos[key]) {
        const img = document.querySelector(`img[alt="${alt}"]`);
        if (img) {
          img.src = savedPhotos[key];
          img.style.display = "block";
          if (img.parentElement) img.parentElement.classList.remove("empty");
        }
      }
    });
    const savedCaptions = JSON.parse(localStorage.getItem("portfolio-captions") || "{}");
    Object.entries(savedCaptions).forEach(([key, text]) => {
      const capEl = document.querySelector(`.exp-caption[data-caption="${key}"]`);
      if (capEl && text) capEl.textContent = text;
    });
  } catch {}
});

// Typing effect
const roles = [
  "IT Support & Network Engineer",
  "Cloud Computing Lab Assistant",
  "IoT & Web Developer",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typingText");

function typeLoop() {
  if (!typingEl) return;
  const current = roles[roleIndex];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === current.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme") || "light";
document.body.setAttribute("data-theme", savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.body.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// Language toggle (ID / EN)
const langToggle = document.getElementById("langToggle");
const i18nData = {
  id: {
    heroDesc: "Fresh graduate S1 Teknik Informatika Universitas Ibn Khaldun Bogor (IPK 3,65) dengan latar belakang di bidang teknologi informasi, khususnya jaringan komputer, infrastruktur IT, Cloud Computing (Docker), dan sistem Smart Parking IoT.",
    whoAmI: "Saya merupakan fresh graduate S1 Teknik Informatika Universitas Ibn Khaldun Bogor dengan IPK 3,65 dan memiliki latar belakang di bidang teknologi informasi, khususnya jaringan komputer dan infrastruktur IT. Memiliki pengalaman magang di PT Indocement Tunggal Prakarsa Tbk dalam monitoring CCTV, troubleshooting jaringan, serta konfigurasi MikroTik The Dude untuk pemantauan jaringan kantor. Selain itu, saya memiliki pengalaman sebagai Asisten Praktikum Cloud Computing dengan keterampilan Docker, Docker Networking, Docker Compose, dan virtualisasi. Saya juga memiliki pengalaman mengembangkan sistem Smart Parking berbasis IoT menggunakan ESP32, MQTT, sensor, database, dan dashboard web.",
    aboutTitle: "About Me",
    expTitle: "Work Experience",
    skillsTitle: "Skills",
    projectsTitle: "Selected Works",
    certsTitle: "Certifications",
    contactTitle: "Contact Me",
    contactSub: "Send an Email directly.",
  },
  en: {
    heroDesc: "Fresh graduate in Informatics Engineering from Universitas Ibn Khaldun Bogor (GPA 3.65) with a background in information technology, specializing in computer networks, IT infrastructure, Cloud Computing (Docker), and IoT Smart Parking systems.",
    whoAmI: "I am a fresh graduate in Informatics Engineering from Universitas Ibn Khaldun Bogor with a GPA of 3.65 and a background in information technology, particularly computer networks and IT infrastructure. I completed an internship at PT Indocement Tunggal Prakarsa Tbk handling CCTV monitoring, network troubleshooting, and MikroTik The Dude configuration. Additionally, I have experience as a Cloud Computing Lab Assistant skilled in Docker, Docker Networking, Docker Compose, and virtualization, and developed an IoT-based Smart Parking system using ESP32, MQTT, sensors, databases, and a web dashboard.",
    aboutTitle: "About Me",
    expTitle: "Work Experience",
    skillsTitle: "Skills",
    projectsTitle: "Selected Works",
    certsTitle: "Certifications",
    contactTitle: "Contact Me",
    contactSub: "Send an Email directly.",
  },
};

function applyLanguage(lang) {
  const isEn = lang === "en";
  const dict = i18nData[lang] || i18nData.id;

  // Navbar
  const navMap = isEn
    ? ["Home", "About", "Experience", "Skills", "Projects", "Certifications", "Contacts"]
    : ["Beranda", "Tentang", "Pengalaman", "Keahlian", "Proyek", "Sertifikasi", "Kontak"];
  document.querySelectorAll(".nav-link").forEach((el, i) => {
    if (navMap[i]) el.textContent = navMap[i];
  });

  // Hero
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) heroTitle.innerHTML = isEn ? `Hi, I'm <span>Rifki</span>` : `Halo, Saya <span>Rifki</span>`;
  const heroDesc = document.querySelector(".hero-desc");
  if (heroDesc) heroDesc.textContent = dict.heroDesc;
  const exploreBtn = document.querySelector(".hero-buttons .btn-dark");
  if (exploreBtn && exploreBtn.firstChild) exploreBtn.firstChild.textContent = isEn ? "Explore Work " : "Lihat Proyek ";
  const cvBtn = document.querySelector(".hero-buttons .btn-outline");
  if (cvBtn && cvBtn.firstChild) cvBtn.firstChild.textContent = isEn ? "Download CV " : "Unduh CV ";
  const connectLabel = document.querySelector(".connect-label");
  if (connectLabel) connectLabel.textContent = isEn ? "CONNECT" : "TERHUBUNG";

  // About
  const aboutKicker = document.querySelector("#about .section-kicker");
  const aboutTitle = document.querySelector("#about .section-title");
  const whoH3 = document.querySelector("#about .about-block h3");
  const whoAmIP = document.querySelector("#about .about-block p");
  const personalH3 = document.querySelector(".personal-details-header h3");
  if (aboutKicker) aboutKicker.textContent = isEn ? "DISCOVER" : "TENTANG";
  if (aboutTitle) aboutTitle.textContent = isEn ? "About Me" : "Tentang Saya";
  if (whoH3) whoH3.textContent = isEn ? "Who Am I" : "Siapa Saya";
  if (whoAmIP) whoAmIP.textContent = dict.whoAmI;
  if (personalH3) personalH3.textContent = isEn ? "Personal Details" : "Data Pribadi";

  const detailLabels = isEn
    ? ["NAME", "PLACE OF BIRTH", "PHONE", "GPA", "EMAIL", "EDUCATION"]
    : ["NAMA", "TEMPAT LAHIR", "TELEPON", "IPK", "EMAIL", "PENDIDIKAN"];
  document.querySelectorAll(".detail-label").forEach((el, i) => {
    if (detailLabels[i]) el.textContent = detailLabels[i];
  });

  // Experience
  const expKicker = document.querySelector("#experience .section-kicker");
  const expTitle = document.querySelector("#experience .section-title");
  if (expKicker) expKicker.textContent = isEn ? "CAREER PATH" : "PERJALANAN KARIER";
  if (expTitle) expTitle.textContent = isEn ? "Work Experience" : "Pengalaman Kerja";

  const expRoles = document.querySelectorAll(".timeline-role");
  const expDescs = document.querySelectorAll(".timeline-desc");
  if (expRoles[0]) expRoles[0].textContent = isEn ? "Lab Assistant (Cloud Computing)" : "Asisten Praktikum";
  if (expDescs[0]) {
    expDescs[0].textContent = isEn
      ? "Guided students in creating and running containers on Ubuntu servers, accessing containerized websites via ports, and configuring inter-container connections (web host container and database container)."
      : "Membimbing mahasiswa membuat dan menjalankan container pada server Ubuntu, mengajarkan cara mengakses website yang berjalan di container melalui port, serta mengajarkan koneksi antar container (satu container sebagai host website dan satu container sebagai database).";
  }
  if (expRoles[1]) expRoles[1].textContent = isEn ? "Technical Service Division (Intern)" : "Technical Service Division";
  if (expDescs[1]) {
    expDescs[1].textContent = isEn
      ? "Monitored CCTV status and connectivity, troubleshot CCTV and network issues, and configured a centralized network monitoring system using MikroTik The Dude. Learned industrial network infrastructure, MikroTik configuration, and IT hardware maintenance."
      : "Melakukan monitoring status dan konektivitas CCTV, melakukan troubleshooting gangguan CCTV dan konektivitas jaringan, serta membuat dan mengonfigurasi sistem monitoring jaringan menggunakan MikroTik The Dude. Mempelajari infrastruktur jaringan, konfigurasi perangkat MikroTik, dan pemeliharaan perangkat IT di lingkungan industri.";
  }

  // Skills
  const skillsKicker = document.querySelector("#skills .section-kicker");
  const skillsTitle = document.querySelector("#skills .section-title");
  if (skillsKicker) skillsKicker.textContent = isEn ? "SKILLS & TOOLS" : "KEAHLIAN & ALAT";
  if (skillsTitle) skillsTitle.textContent = isEn ? "Skills" : "Keahlian";
  const stackTitles = document.querySelectorAll(".stack-info h3");
  const stackInfos = document.querySelectorAll(".stack-info p");
  if (stackTitles[0]) stackTitles[0].textContent = isEn ? "Hard Skills & Technical" : "Hard Skills & Teknis";
  if (stackTitles[1]) stackTitles[1].textContent = isEn ? "Soft Skills & Work Habits" : "Soft Skills & Kebiasaan Kerja";
  if (stackInfos[0]) stackInfos[0].textContent = isEn ? "Technical capabilities in networking, cloud infrastructure, IoT, web development, and documentation." : "Kemampuan teknis dalam jaringan, infrastruktur cloud, IoT, pengembangan web, dan dokumentasi.";
  if (stackInfos[1]) stackInfos[1].textContent = isEn ? "Professional attitude and work habits in problem-solving and collaboration." : "Sikap profesional dan kebiasaan kerja dalam menyelesaikan masalah dan berkolaborasi.";

  const softCards = document.querySelectorAll(".stack-row:nth-child(2) .stack-card span:last-child");
  const softLabels = isEn
    ? ["Problem Solving", "Teamwork", "Time Management", "Good Communication", "Fast Learner"]
    : ["Problem Solving", "Kerja Sama Tim", "Manajemen Waktu", "Komunikasi Baik", "Cepat Belajar"];
  softCards.forEach((el, i) => {
    if (softLabels[i]) el.textContent = softLabels[i];
  });

  // Projects
  const projKicker = document.querySelector("#projects .section-kicker");
  const projTitle = document.querySelector("#projects .section-title");
  if (projKicker) projKicker.textContent = isEn ? "PORTFOLIO" : "PORTOFOLIO";
  if (projTitle) projTitle.textContent = isEn ? "Projects" : "Proyek";
  document.querySelectorAll("#projects .btn-details").forEach((btn) => {
    btn.textContent = isEn ? "VIEW DETAILS" : "LIHAT DETAIL";
  });
  const moreBtn = document.querySelector(".btn-more");
  if (moreBtn && moreBtn.firstChild) moreBtn.firstChild.textContent = isEn ? "VIEW MORE PROJECT " : "LIHAT PROYEK LAINNYA ";

  // Certifications
  const certKicker = document.querySelector("#certifications .section-kicker");
  const certTitle = document.querySelector("#certifications .section-title");
  if (certKicker) certKicker.textContent = isEn ? "CREDENTIALS" : "SERTIFIKASI";
  if (certTitle) certTitle.textContent = isEn ? "Certifications" : "Sertifikat";
  document.querySelectorAll("#certifications .btn-details").forEach((btn) => {
    btn.textContent = isEn ? "VIEW CREDENTIAL" : "LIHAT SERTIFIKAT";
  });

  // Contact
  const contactKicker = document.querySelector("#contact .section-kicker");
  const contactTitle = document.querySelector("#contact .section-title");
  if (contactKicker) contactKicker.textContent = isEn ? "GET IN TOUCH" : "HUBUNGI SAYA";
  if (contactTitle) contactTitle.textContent = isEn ? "Contact Me" : "Kontak";
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) copyBtn.textContent = isEn ? "Copy Email" : "Salin Email";

  if (langToggle) langToggle.textContent = lang.toUpperCase();
  document.documentElement.lang = lang;
  localStorage.setItem("portfolio-lang", lang);
}

const savedLang = localStorage.getItem("portfolio-lang") || "id";
applyLanguage(savedLang);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const current = localStorage.getItem("portfolio-lang") || "id";
    applyLanguage(current === "id" ? "en" : "id");
  });
}

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 160;
    if (window.scrollY >= top) {
      current = sec.getAttribute("id");
    }
  });
  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));

// Project Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".btn-details").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.getAttribute("data-img");
    const title = btn.getAttribute("data-title");
    if (lightboxImg) lightboxImg.src = img;
    if (lightboxCaption) lightboxCaption.textContent = title;
    if (lightbox) lightbox.classList.add("open");
  });
});

document.querySelectorAll(".exp-photo img").forEach((imgEl) => {
  imgEl.addEventListener("click", () => {
    if (imgEl.style.display === "none") return;
    if (lightboxImg) lightboxImg.src = imgEl.src;
    if (lightboxCaption) lightboxCaption.textContent = imgEl.alt;
    if (lightbox) lightbox.classList.add("open");
  });
});

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
}

// Copy Email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailAddressText = document.getElementById("emailAddressText");
if (copyEmailBtn && emailAddressText) {
  copyEmailBtn.addEventListener("click", () => {
    const email = emailAddressText.textContent.trim();
    navigator.clipboard.writeText(email).then(() => {
      const lang = localStorage.getItem("portfolio-lang") || "id";
      copyEmailBtn.textContent = lang === "en" ? "Copied ✓" : "Tersalin ✓";
      setTimeout(() => {
        copyEmailBtn.textContent = lang === "en" ? "Copy Email" : "Salin Email";
      }, 2000);
    });
  });
}

// AI Assistant Chat
const aiFab = document.getElementById("aiFab");
const aiModal = document.getElementById("aiModal");
const aiClose = document.getElementById("aiClose");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");

if (aiFab && aiModal) {
  aiFab.addEventListener("click", () => {
    aiModal.classList.toggle("open");
    if (aiModal.classList.contains("open") && aiInput) {
      aiInput.focus();
    }
  });
}

if (aiClose && aiModal) {
  aiClose.addEventListener("click", () => aiModal.classList.remove("open"));
}

function getTimeStr() {
  const now = new Date();
  return now.toTimeString().slice(0, 5);
}

function getAiReply(text) {
  const q = text.toLowerCase();
  if (q.includes("siapa") || q.includes("who")) {
    return "Saya Rifki Assistant, asisten AI pribadi untuk Rifki Adi Nugraha — lulusan S1 Teknik Informatika Universitas Ibn Khaldun Bogor (IPK 3.65) yang fokus di Cloud Computing, Networking, Linux, dan IoT.";
  }
  if (q.includes("pengalaman") || q.includes("experience") || q.includes("kerja")) {
    return "Rifki berpengalaman sebagai Asisten Praktikum Cloud & Infrastruktur Kontainer di UIKA Bogor (Docker, Linux, Cloud) dan pernah magang di Technical Service Division PT Indocement Tunggal Prakarsa Tbk untuk monitoring CCTV & jaringan.";
  }
  if (q.includes("project") || q.includes("proyek") || q.includes("parking")) {
    return "Salah satu proyek unggulan Rifki adalah sistem Smart Parking IoT berbasis ESP32, protokol MQTT, database MySQL, dan dashboard web lengkap untuk Admin & Pengguna.";
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("bisa")) {
    return "Tech stack utama Rifki meliputi Linux, Docker, Networking, Cloud Computing, ESP32, MQTT, MySQL, serta pengembangan Web Dashboard.";
  }
  if (q.includes("kontak") || q.includes("contact") || q.includes("email") || q.includes("hubungi")) {
    return "Anda bisa menghubungi Rifki melalui form Contact Me di bagian bawah halaman, atau email ke rifkiadinugraha04@gmail.com.";
  }
  return "Terima kasih sudah bertanya! Anda bisa menanyakan tentang profil, pengalaman kerja, tech stack, atau proyek Smart Parking IoT milik Rifki.";
}

if (aiForm && aiInput && aiMessages) {
  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = aiInput.value.trim();
    if (!text) return;

    // User message
    const userRow = document.createElement("div");
    userRow.className = "msg-row user";
    userRow.innerHTML = `<div class="msg-bubble">${text}<span class="msg-time">${getTimeStr()}</span></div>`;
    aiMessages.appendChild(userRow);
    aiInput.value = "";
    aiMessages.scrollTop = aiMessages.scrollHeight;

    // Typing indicator
    const typingRow = document.createElement("div");
    typingRow.className = "msg-row bot";
    typingRow.innerHTML = `<div class="msg-bubble">...</div>`;
    aiMessages.appendChild(typingRow);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    setTimeout(() => {
      typingRow.innerHTML = `<div class="msg-bubble">${getAiReply(text)}<span class="msg-time">${getTimeStr()}</span></div>`;
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 650);
  });
}
