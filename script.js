// ===== TÙY CHỈNH NHANH Ở ĐÂY =====
const PASS = "1806"; // Mật khẩu 4 số

const LETTER_TEXT = `Giáng sinh lại về rồi. Cảm ơn em vì đã luôn dịu dàng, ở bên cạnh và mang đến cho anh thật nhiều nụ cười trong suốt thời gian qua. Chỉ cần có em bên cạnh, mùa đông dù lạnh đến đâu cũng trở nên thật ấm áp.

Chúc người thương của anh một mùa Giáng sinh thật bình yên, vui vẻ và luôn rạng rỡ như ánh sao đêm nay. Mong rằng mùa đông này và nhiều mùa đông sau nữa, chúng mình vẫn sẽ nắm tay nhau đi tiếp nhé!`;

const GALLERY_PHOTOS = [
  "images/pic1.jpg",
  "images/pic2.jpg",
  "images/pic3.jpg",
  "images/pic4.jpg",
  "images/pic5.jpg",
  // Thêm ảnh khác tại đây, ví dụ: "images/pic4.jpg",
];
// =================================

const lockScreen = document.getElementById("lockScreen");
const globeScreen = document.getElementById("globeScreen");
const skyScreen = document.getElementById("skyScreen");
const lockCard = document.getElementById("lockCard");
const dots = document.querySelectorAll("#passDots .dot");
const passHint = document.getElementById("passHint");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let input = "";
let typingTimer = null;
let currentPhotoIndex = 0;

// Cập nhật chấm tròn mật khẩu
function renderDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("filled", i < input.length);
  });
}

// Chuyển màn hình
function showScreen(screenEl) {
  [lockScreen, globeScreen, skyScreen].forEach((s) => s.classList.remove("active"));
  screenEl.classList.add("active");
}

// Kiểm tra mật khẩu
function checkPassword() {
  if (input === PASS) {
    bgMusic.play().catch(() => {});
    musicToggle.classList.remove("hidden");
    showScreen(globeScreen);
  } else {
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    passHint.textContent = "Sai mật khẩu rồi, thử lại nhé ♡";
    input = "";
    renderDots();
  }
}

// Bàn phím số
document.getElementById("keypad").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const key = btn.dataset.key;

  if (key === "C") {
    input = "";
    renderDots();
    return;
  }
  if (key === "OK") {
    checkPassword();
    return;
  }
  if (input.length < PASS.length) {
    input += key;
    renderDots();
    if (input.length === PASS.length) {
      setTimeout(checkPassword, 220);
    }
  }
});

// Nút bật/tắt nhạc
musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
    musicToggle.textContent = "♪";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "✕";
  }
});

// Mở các món quà từ quả cầu tuyết
document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.open;
    if (target === "memory") {
      document.getElementById("memoryModal").classList.add("open");
    } else if (target === "letter") {
      openLetter();
    } else if (target === "sky") {
      showScreen(skyScreen);
    }
  });
});

// Đóng modal
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.close;
    document.getElementById(id).classList.remove("open");
    if (id === "letterModal" && typingTimer) {
      clearInterval(typingTimer);
    }
  });
});

// Bấm ra ngoài để đóng modal
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      if (modal.id === "letterModal" && typingTimer) {
        clearInterval(typingTimer);
      }
    }
  });
});

// Hiệu ứng gõ chữ bức thư
function openLetter() {
  const modal = document.getElementById("letterModal");
  const body = document.getElementById("letterBody");
  const sign = document.getElementById("letterSign");

  if (typingTimer) clearInterval(typingTimer);
  body.textContent = "";
  sign.classList.remove("visible");
  modal.classList.add("open");

  let i = 0;
  typingTimer = setInterval(() => {
    body.textContent += LETTER_TEXT.charAt(i);
    i++;
    if (i >= LETTER_TEXT.length) {
      clearInterval(typingTimer);
      sign.classList.add("visible");
    }
  }, 32);
}

// Quay lại quả cầu tuyết
document.getElementById("backToGlobe").addEventListener("click", () => {
  showScreen(globeScreen);
});

// Tạo dây ảnh Polaroid treo sau ông già Noel
const polaroidRope = document.getElementById("polaroidRope");
GALLERY_PHOTOS.forEach((src, index) => {
  const card = document.createElement("div");
  card.className = "rope-photo";
  card.style.setProperty("--rot", `${index % 2 === 0 ? -5 : 5}deg`);

  const img = document.createElement("img");
  img.src = src;
  img.alt = `Ảnh ${index + 1}`;
  img.onerror = () => {
    img.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="210"><rect width="100%" height="100%" fill="%23cbd5e1"/><text x="50%" y="50%" fill="%231e293b" font-size="16" text-anchor="middle">pic${index + 1}.jpg</text></svg>`;
  };

  card.appendChild(img);
  card.addEventListener("click", () => openLightbox(index));
  polaroidRope.appendChild(card);
});

// Lightbox xem ảnh lớn
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function openLightbox(index) {
  currentPhotoIndex = index;
  lightboxImg.src = GALLERY_PHOTOS[currentPhotoIndex];
  lightbox.classList.add("open");
}

document.getElementById("prevPhoto").addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  lightboxImg.src = GALLERY_PHOTOS[currentPhotoIndex];
});

document.getElementById("nextPhoto").addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex + 1) % GALLERY_PHOTOS.length;
  lightboxImg.src = GALLERY_PHOTOS[currentPhotoIndex];
});

// ===== HIỆU ỨNG TUYẾT RƠI & SAO BĂNG =====
const canvas = document.getElementById("skyCanvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 85 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2 + 0.8,
  speed: Math.random() * 0.7 + 0.25,
  drift: Math.random() * 0.4 - 0.2,
  alpha: Math.random() * 0.65 + 0.25,
}));

let shootingStar = null;

function spawnShootingStar() {
  shootingStar = {
    x: Math.random() * width * 0.7,
    y: Math.random() * height * 0.35,
    len: 100 + Math.random() * 60,
    speed: 9,
    alpha: 1,
  };
}

setInterval(() => {
  if (!shootingStar && Math.random() < 0.7) spawnShootingStar();
}, 3200);

function drawSky() {
  ctx.clearRect(0, 0, width, height);

  // Vẽ tuyết
  snowflakes.forEach((f) => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
    ctx.fill();

    f.y += f.speed;
    f.x += f.drift;
    if (f.y > height) {
      f.y = -5;
      f.x = Math.random() * width;
    }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  });

  // Vẽ sao băng
  if (shootingStar) {
    const s = shootingStar;
    const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * 0.45);
    grad.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.len, s.y - s.len * 0.45);
    ctx.stroke();

    s.x += s.speed;
    s.y += s.speed * 0.45;
    s.alpha -= 0.025;
    if (s.alpha <= 0) shootingStar = null;
  }

  requestAnimationFrame(drawSky);
}

drawSky();