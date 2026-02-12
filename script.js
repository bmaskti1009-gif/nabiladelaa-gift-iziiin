const mainText = document.getElementById("main-text");
const subText = document.getElementById("sub-text");
const buttonsArea = document.getElementById("buttons-area");
const bgGif = document.getElementById("background-gif");
const music = document.getElementById("bgMusic");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// Fungsi Mengetik Teks
async function typeText(element, text) {
    element.innerHTML = "";
    for (let i = 0; i < text.length; i++) {
        element.innerHTML += text.charAt(i);
        await sleep(60);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Alur Cerita Otomatis
async function startStory() {
    await sleep(500);
    await typeText(mainText, "Haloo ka delaaa ✨");
    await sleep(1000);
    await typeText(subText, "Ada something special nih buat lu, pokoknya special karetnya dua telornya tiga.");
    await sleep(2000);

    await typeText(mainText, "Btw, gimana si cara biar hati lu tuh encer gtu ga beku?!");
    await typeText(subText, "if we never try how we will know gaksi kak SKSKSKSKSKS.");
    await sleep(2000);

    await typeText(mainText, "Klo nanti hari sabtu");
    await typeText(subText, "Lu mau nggak jalan bareng atau sekedar ngopi lucu ajaa gtu? ");
    
    buttonsArea.style.display = "flex";
}

// Tombol Enggak Kabur
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Tombol Mau Diklik
yesBtn.addEventListener("click", async () => {
    music.play();
    buttonsArea.style.display = "none";
    
    // GANTI GIF DENGAN KUCING DANCE PILIHANMU
    bgGif.style.backgroundImage = "url('https://media.giphy.com/media/Y39pGbofrbvN9TzcDC/giphy.gif')";
    
    await typeText(mainText, "Yeeayy! 😍");
    await typeText(subText, "Nanti gw kabarin lgi ya mehehehe❤️");
    
    setInterval(createHeart, 300);
});

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.className = "heart-fall";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

// Jalankan saat halaman dibuka
window.onload = startStory;