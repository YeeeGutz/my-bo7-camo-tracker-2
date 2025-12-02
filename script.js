/* ========== STARFIELD BACKGROUND ========== */
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 300; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        glow: Math.random() * 1.5,
        velocity: Math.random() * 0.2 + 0.05
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.5 + s.glow})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
        s.y += s.velocity;
        if (s.y > canvas.height) s.y = 0;
    });

    requestAnimationFrame(animateStars);
}
animateStars();

/* ========== WEAPON LIST ========== */
const weapons = [
"M15 MOD 0", "MXR-17", "PEACEKEEPER MK1", "X9 MAVERICK", "DS20 MIRAGE", "AK-27",
"RYDEN 45K", "DRAVEC 45", "RAZOR 9MM", "CARBON 57", "MPC-25", "RK-9",
"M10 BREACHER", "ECHO 12", "AKITA",
"MK.78", "XM325",
"M8A1", "WARDEN 308", "M34 NOVALINE",
"VS RECON", "XR-3 ION",
"Jäger 45", "CODA 9", "VELOX 5.7",
"AAROW 109", "A.R.C. M1",
"KNIFE", "FLATLINE MK.II"
];

/* ========== CREATE CARDS ========== */
const container = document.getElementById("weaponContainer");

weapons.forEach(weapon => {
    let card = document.createElement("div");
    card.className = "weapon-card";

    card.innerHTML = `
    <div class="weapon-title">${weapon}</div>

    <div class="camo-check">
        <input type="checkbox" id="${weapon}-gold">
        <label>Gold</label>
    </div>

    <div class="camo-check">
        <input type="checkbox" id="${weapon}-archlight">
        <label>Archlight / Diamond</label>
    </div>

    <div class="camo-check">
        <input type="checkbox" id="${weapon}-singularity">
        <label>Singularity</label>
    </div>

    <div class="progress-wrapper">
        <div class="progress-bar">
            <div class="progress-fill" id="${weapon}-progress"></div>
        </div>
    </div>
    `;

    container.appendChild(card);
});

/* ========== SAVE / LOAD PROGRESS ========== */
function updateProgress(weapon) {
    const gold = document.getElementById(`${weapon}-gold`).checked;
    const arch = document.getElementById(`${weapon}-archlight`).checked;
    const sing = document.getElementById(`${weapon}-singularity`).checked;

    let progress = (gold + arch + sing) / 3 * 100;
    document.getElementById(`${weapon}-progress`).style.width = progress + "%";

    localStorage.setItem(`${weapon}-gold`, gold);
    localStorage.setItem(`${weapon}-archlight`, arch);
    localStorage.setItem(`${weapon}-singularity`, sing);
}

/* LOAD FROM STORAGE */
weapons.forEach(weapon => {
    ["gold", "archlight", "singularity"].forEach(type => {
        let box = document.getElementById(`${weapon}-${type}`);
        box.checked = localStorage.getItem(`${weapon}-${type}`) === "true";
        box.addEventListener("change", () => updateProgress(weapon));
    });
    updateProgress(weapon);
});
