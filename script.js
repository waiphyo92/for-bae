const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// Move NO button (FIXED - always inside screen)
function moveButton() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.zIndex = "10";
}

// NO button behavior
function handleNo(e) {
    e.preventDefault();
    moveButton();
}

// Works on laptop + phone
noBtn.addEventListener("mouseover", handleNo);
noBtn.addEventListener("click", handleNo);

// Heart explosion
function createHearts() {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("div");
        heart.innerText = "💖";
        heart.className = "heart";

        const x = (Math.random() - 0.5) * 400 + "px";
        const y = (Math.random() - 0.5) * 400 + "px";

        heart.style.setProperty("--x", x);
        heart.style.setProperty("--y", y);

        heart.style.left = "50%";
        heart.style.top = "50%";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }
}

// YES button
yesBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div style="text-align:center; margin-top:80px;">
            <h1 class="fade-in">Thank you, Bae ❤️</h1>
            <p class="fade-in">I promise to do better 🥺</p>
            <p class="fade-in">You really mean everything to me 💖</p>
            <p class="fade-in">We laugh, we love, and we stay real… let’s keep that going ❤️</p>

            <div class="photo fade-in">
                <img src="photo.jpg">
            </div>
        </div>
    `;

    // remove background overlay
    document.body.style.background = "#ffe6eb";

    createHearts();
});