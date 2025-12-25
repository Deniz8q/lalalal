const btn = document.getElementById("tapBtn");
const card = document.getElementById("card");
const heartsLayer = document.getElementById("hearts");
const music = document.getElementById("music");

let heartsTimer = null;

function rand(min, max){
  return Math.random() * (max - min) + min;
}

function spawnHeart(){
  const h = document.createElement("div");
  h.className = "heart";

  // Ekranın yatayında rastgele konum
  const x = rand(6, 94); // yüzde
  // Boyut (px)
  const s = rand(10, 22);
  // Süre (sn)
  const d = rand(3.2, 5.5);
  // Sağa sola drift
  const drift = `${rand(-30, 30)}px`;

  // Renkler (mavi tonlar)
  const colors = ["#6aa8ff", "#3e7dff", "#9bc6ff", "#2e5fff"];
  const c = colors[Math.floor(Math.random() * colors.length)];

  h.style.setProperty("--x", `${x}vw`);
  h.style.setProperty("--s", `${s}px`);
  h.style.setProperty("--d", `${d}s`);
  h.style.setProperty("--drift", drift);
  h.style.setProperty("--c", c);

  heartsLayer.appendChild(h);

  // Animasyon bitince temizle
  setTimeout(() => h.remove(), d * 1000);
}

function startHearts(){
  if (heartsTimer) return;
  // İlk başta hızlı, sonra normal
  for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 120);
  heartsTimer = setInterval(() => {
    // Her tur 1-2 kalp
    spawnHeart();
    if (Math.random() > 0.55) spawnHeart();
  }, 240);
}

btn.addEventListener("click", async () => {
  // Kartı göster
  card.classList.add("show");
  card.setAttribute("aria-hidden", "false");

  // Butonu gizle
  btn.style.display = "none";

  // Kalpleri başlat
  startHearts();

  // Müzik (mobilde ancak click ile play olur)
  try {
    music.currentTime = 0;
    await music.play();
  } catch (e) {
    // Eğer tarayıcı engellerse sessizce geç (kullanıcı tekrar dokununca çalabilir)
    console.log("Müzik başlatılamadı:", e);
  }
});
