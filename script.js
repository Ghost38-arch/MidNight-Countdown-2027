// NEW YEAR COUNTDOWN

const newYear = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();

let countdownInterval;

let surpriseShown = false;
let animationStarted = false;


function showMidnightSurprise() {

    if (surpriseShown) return;

    surpriseShown = true;

    const countdown = document.getElementById("countdown");
    const surprise = document.getElementById("surprise-popup");

    // Check whether it is January 2 or later in India
    const replayStart = new Date(
        "2027-01-01T00:00:00+05:30"
    ).getTime();

    if (Date.now() >= replayStart) {

        const heading = surprise.querySelector(".surprise-card h1");
        const message = surprise.querySelector(".surprise-card p");
        const button = document.getElementById("reveal-button");

        heading.textContent = "Our New Year Surprise ❤️";

        message.textContent =
            "A little surprise, waiting for you again...";

        button.textContent = "Open My Surprise ❤️";
    }

    if (countdown) {
        countdown.style.display = "none";
    }

    if (surprise) {
        surprise.style.display = "flex";
    }
}

function updateCountdown() {

    const now = Date.now();
    const difference = newYear - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        showMidnightSurprise();

        if (countdownInterval) {
            clearInterval(countdownInterval);
        }

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


// START COUNTDOWN

updateCountdown();

if (Date.now() < newYear) {
    countdownInterval = setInterval(updateCountdown, 1000);
}


// ENVELOPE AND LETTER ANIMATION

const revealButton = document.getElementById("reveal-button");
const letterContainer = document.getElementById("letter-container");
const envelope = document.querySelector(".envelope");
const surpriseCard = document.querySelector(".surprise-card");
const letter = document.querySelector(".letter");

if (
    revealButton &&
    letterContainer &&
    envelope &&
    surpriseCard &&
    letter
) {

    revealButton.addEventListener("click", () => {

        if (animationStarted) return;

        animationStarted = true;
        revealButton.disabled = true;
        const backgroundMusic = document.getElementById("background-music");
        if (backgroundMusic) {
            backgroundMusic.volume = 0.35;
            backgroundMusic.play();
        }

        // Fade away the popup
        surpriseCard.classList.add("opening");

        setTimeout(() => {

            surpriseCard.style.display = "none";
            document.getElementById("surprise-popup").style.display = "none";
            letterContainer.classList.add("active");

            // Envelope zooms in
            setTimeout(() => {

                envelope.classList.add("zoom-in");

                // Start opening the flap
                setTimeout(() => {

                    // Make the letter visible inside the envelope
                    letter.classList.add("inside");

                    // Flap opens
                    envelope.classList.add("flap-open");

                    // Letter starts emerging while flap opens
                    setTimeout(() => {

                        letterContainer.classList.add("letter-emerging");

                        // Flap moves behind the envelope
                        setTimeout(() => {

                            envelope.classList.add("flap-resting");

                        }, 1800);

                        // Letter expands after emerging
                        setTimeout(() => {

                            letterContainer.classList.add("letter-expanded");

                            // Reveal letter text gradually
                            setTimeout(() => {

                                const letterText = letter.querySelectorAll(
                                    "h2, p"
                                );

                                letterText.forEach((element, index) => {
                                    element.style.transitionDelay =
                                        `${index * 0.18}s`;
                                });

                                letterContainer.classList.add("text-reveal");

                            }, 500);

                        }, 1450);

                    }, 700);

                }, 1100);

            }, 100);

        }, 700);

    });

}
/* FINAL BUTTON - BOTTOM DETECTION */

if (letter) {
    const checkLetterBottom = () => {
        const currentPosition =
            letter.scrollTop + letter.clientHeight;

        const bottomPosition = letter.scrollHeight;

        if (currentPosition >= bottomPosition - 60) {
            letter.classList.add("show-final-button");
        }
    };

    letter.addEventListener("scroll", checkLetterBottom);
}
const finaleButton = document.getElementById("final-surprise-button");
const finaleScene = document.getElementById("final-scene");
if (finaleButton && finaleScene && letterContainer) {
    finaleButton.addEventListener("click", () => {
        finaleButton.disabled = true;
        letterContainer.style.transition = "opacity 1s ease";
        letterContainer.style.opacity = "0";
        finaleScene.classList.add("active");
        startRealFireworks();
        setTimeout(() => {
            letterContainer.style.display = "none";
        }, 1100);
    });
}
/* =========================================
   REALISTIC FIREWORKS ENGINE
========================================= */

let fireworksStarted = false;

function startRealFireworks() {

    if (fireworksStarted) return;
    fireworksStarted = true;

    const canvas = document.getElementById("fireworks-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let rockets = [];
    let particles = [];

    const colors = [
        "#ff426d",
        "#ffb347",
        "#ffe66d",
        "#ffffff",
        "#ff70c5",
        "#bd83ff",
        "#66e5ff",
        "#8dffb3",
        "#ff8c42"
    ];

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

        width = rect.width;
        height = rect.height;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    /* CREATE A ROCKET */

    function launchRocket() {

        const x = width * (0.12 + Math.random() * 0.76);

        const targetY = height * (0.16 + Math.random() * 0.43);

        rockets.push({

            x: x,
            y: height + 10,

            vx: (Math.random() - 0.5) * 1.4,
            vy: -(8 + Math.random() * 3),

            targetY: targetY,

            color: colors[Math.floor(Math.random() * colors.length)],

            trail: []

        });
    }

    /* CREATE EXPLOSION PARTICLES */

    function createExplosion(x, y, color, isSecondary = false) {

    const style = Math.random();

    const isWillow = style < 0.35;

    const particleCount = isSecondary
        ? 12
        : 40 + Math.floor(Math.random() * 15);

    const burstColor = isWillow ? "#ffd36a" : color;

    for (let i = 0; i < particleCount; i++) {

        const angle = Math.random() * Math.PI * 2;

        let speed;

        if (isWillow) {
            speed = 2 + Math.random() * 3.5;
        } else {
            speed = 3 + Math.random() * 5;
        }

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            gravity: isWillow
                ? 0.075
                : 0.045 + Math.random() * 0.035,

            friction: isWillow ? 0.992 : 0.985,

            alpha: 1,

            decay: isWillow
                ? 0.004 + Math.random() * 0.003
                : 0.006 + Math.random() * 0.009,

            radius: isWillow
                ? 1.5 + Math.random() * 1.5
                : 1.2 + Math.random() * 1.8,

            color: isWillow
                ? burstColor
                : (Math.random() < 0.7
                    ? color
                    : colors[Math.floor(Math.random() * colors.length)]),

            twinkle: Math.random() > 0.55,

            trail: []

        });
    }

    /* SMALL GOLDEN GLITTER */

    for (let i = 0; i < (isSecondary ? 5 : 12); i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            gravity: 0.065,
            friction: 0.97,

            alpha: 1,
            decay: 0.018 + Math.random() * 0.015,

            radius: 1 + Math.random() * 1.5,

            color: "#fff0b0",

            twinkle: true,
            trail: []

        });
    }

    /* OCCASIONAL DOUBLE EXPLOSION */

    if (!isSecondary && Math.random() < 0.18) {

        setTimeout(() => {

            createExplosion(
                x + (Math.random() - 0.5) * 90,
                y + (Math.random() - 0.5) * 65,
                colors[Math.floor(Math.random() * colors.length)],
                true
            );

        }, 250);
    }
}

    /* DRAW GLOWING PARTICLES */

    function drawParticle(p) {

        ctx.save();

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }

    /* ANIMATION LOOP */

    function animate() {

        ctx.globalCompositeOperation = "source-over";

        ctx.fillStyle = "rgba(8, 13, 32, 0.18)";

        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = "lighter";

        /* UPDATE ROCKETS */

        for (let i = rockets.length - 1; i >= 0; i--) {

            const r = rockets[i];

            r.trail.push({ x: r.x, y: r.y });

            if (r.trail.length > 9) {
                r.trail.shift();
            }

            r.x += r.vx;
            r.y += r.vy;

            r.vy += 0.035;

            /* ROCKET TRAIL */

            for (let j = 0; j < r.trail.length; j++) {

                const point = r.trail[j];

                ctx.globalAlpha = j / r.trail.length;

                ctx.fillStyle = r.color;

                ctx.beginPath();

                ctx.arc(
                    point.x,
                    point.y,
                    1.5,
                    0,
                    Math.PI * 2
                );

                ctx.fill();
            }

            ctx.globalAlpha = 1;

            /* ROCKET HEAD */

            ctx.shadowBlur = 18;
            ctx.shadowColor = r.color;
            ctx.fillStyle = "#ffffff";

            ctx.beginPath();

            ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);

            ctx.fill();

            ctx.shadowBlur = 0;

            /* EXPLODE */

            if (r.y <= r.targetY || r.vy >= 0) {

                createExplosion(r.x, r.y, r.color);

                rockets.splice(i, 1);
            }
        }

        /* UPDATE EXPLOSION PARTICLES */

        for (let i = particles.length - 1; i >= 0; i--) {

            const p = particles[i];

            p.trail.push({ x: p.x, y: p.y });

            if (p.trail.length > 5) {
                p.trail.shift();
            }

            p.vx *= p.friction;
            p.vy *= p.friction;

            p.vy += p.gravity;

            p.x += p.vx;
            p.y += p.vy;

            p.alpha -= p.decay;

            /* PARTICLE TRAIL */

            for (let j = 0; j < p.trail.length; j++) {

                const point = p.trail[j];

                ctx.globalAlpha =
                    Math.max(0, p.alpha) *
                    (j / p.trail.length) *
                    0.55;

                ctx.fillStyle = p.color;

                ctx.beginPath();

                ctx.arc(
                    point.x,
                    point.y,
                    p.radius * 0.65,
                    0,
                    Math.PI * 2
                );

                ctx.fill();
            }

            /* PARTICLE TWINKLE */

            if (p.twinkle && Math.random() > 0.5) {
                p.alpha -= 0.008;
            }

            drawParticle(p);

            if (p.alpha <= 0 || p.y > height + 50) {
                particles.splice(i, 1);
            }
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        requestAnimationFrame(animate);
    }

    /* START THE SHOW */

    ctx.clearRect(0, 0, width, height);

    launchRocket();

    setInterval(() => {

        if (rockets.length < 2) {
            launchRocket();
        }

    }, 1200);

    animate();
}
// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("reveal-button");

if (backgroundMusic && musicButton) {
    musicButton.addEventListener("click", () => {
        backgroundMusic.volume = 0.5;
        backgroundMusic.play().catch(error => {
            console.log("Music playback:", error);
        });
    });
}