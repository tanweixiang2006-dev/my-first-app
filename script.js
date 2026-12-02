
/* =================================
   FOR BUBU - BIRTHDAY JAVASCRIPT
================================= */


/* =================================
   LETTER INTERACTION
================================= */

// Heart animation timer
let heartTimer = null;
let heartStopTimer = null;


// 1. Click Envelope = Heart Shower

function envelopeHearts() {

    // Clear previous animation
    clearInterval(heartTimer);
    clearTimeout(heartStopTimer);

    const envelope = document.getElementById("envelope");

    // Envelope bounce
    envelope.animate(
        [
            { transform: "scale(1) rotate(0deg)" },
            { transform: "scale(1.2) rotate(-10deg)" },
            { transform: "scale(1) rotate(0deg)" }
        ],
        {
            duration: 450,
            iterations: 2
        }
    );

    // Create hearts continuously
    heartTimer = setInterval(() => {
        createHeartBurst();
    }, 180);

    // Stop after 3 seconds
    heartStopTimer = setTimeout(() => {
        clearInterval(heartTimer);
    }, 3000);

}


// 2. Create Heart Burst

function createHeartBurst() {

    const envelope = document.getElementById("envelope");

    const rect = envelope.getBoundingClientRect();

    const heart = document.createElement("div");

    const emojis = ["💗", "💕", "💖", "💘", "❤️"];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.position = "fixed";

    heart.style.left =
        (rect.left + rect.width / 2 + (Math.random() - 0.5) * 100) + "px";

    heart.style.top =
        (rect.top + rect.height / 2) + "px";

    heart.style.fontSize = "25px";

    heart.style.zIndex = "10001";

    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    heart.animate(
        [
            {
                transform: "translateY(0) scale(0.5)",
                opacity: 1
            },
            {
                transform:
                    `translate(${(Math.random() - 0.5) * 100}px, -150px) scale(1.4)`,
                opacity: 0
            }
        ],
        {
            duration: 1600,
            easing: "ease-out"
        }
    );

    setTimeout(() => heart.remove(), 1700);

}


// 3. Open Letter Popup

function openLetter() {

    const modal = document.getElementById("letter-modal");

    modal.classList.add("show");

    createHearts();

}


// 4. Close Letter

function closeLetter() {

    const modal = document.getElementById("letter-modal");

    modal.classList.remove("show");

}


// 5. Click Outside = Close

function closeLetterOutside(event) {

    if (event.target.id === "letter-modal") {

        closeLetter();

    }

}



// 2. Page Navigation

function nextPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    if (nextPage) {
        nextPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 3. Love Quiz

function quizAnswer(answer) {

    const result = document.getElementById("quiz-result");
    const nextButton = document.getElementById("quiz-next");

    if (answer === "correct") {

        result.innerHTML =
            "答对了！不愧是我的小公主！😘<br>" +
            "奖励男朋友亲亲一个！💋";

        createHearts();

    } else {

        result.innerHTML =
            "蛤？你竟然不知道？<br>" +
            "看来需要男朋友亲自告诉你了！🤣❤️";

    }

    nextButton.hidden = false;

}


// 4. Photo Viewer

document.addEventListener("DOMContentLoaded", function() {

    const photos = document.querySelectorAll(".photo-card img");

    photos.forEach(photo => {

        photo.style.cursor = "pointer";

        photo.addEventListener("click", function() {

            const viewer = document.createElement("div");

            viewer.className = "photo-viewer";

            viewer.innerHTML = `
                <div class="viewer-content">
                    <span class="close-viewer">✕</span>
                    <img src="${this.src}" alt="Our memory">
                    <p>My favorite memory with you 💗</p>
                </div>
            `;

            document.body.appendChild(viewer);

            viewer.addEventListener("click", function() {
                viewer.remove();
            });

        });

    });

});


// 5. Boyfriend Gift Coupons

function redeem(gift) {

    const result = document.getElementById("gift-result");

    const messages = {

        hug:
        "🧸 抱抱券已领取！" +
        "<br>男朋友现在给你一个大大的拥抱！",

        kiss:
        "💋 亲亲券已领取！" +
        "<br>MUA！不可以嫌弃男朋友哦！",

        date:
        "🍰 约会券已领取！" +
        "<br>地点由公主决定，费用由男朋友负责！",

        forever:
        "💗 恭喜你获得永久有效的男朋友！" +
        "<br>不能退货，不能退款，不能换人！"

    };

    result.innerHTML = messages[gift];

    createHearts();

}


// 6. Birthday Cake

function blowCandles() {

    const cake = document.getElementById("cake");

    const message = document.getElementById("final-message");

    cake.innerHTML = "🎂💨";

    cake.style.animation = "none";

    message.hidden = false;

    createHearts();

    createFireworks();

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

}


// 7. Floating Hearts

function createHearts() {

    const emojis = ["💗", "💕", "💖", "💘", "❤️"];

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = "100vh";

        heart.style.fontSize =
            (20 + Math.random() * 20) + "px";

        heart.style.zIndex = "9999";

        heart.style.pointerEvents = "none";

        heart.style.transition = "transform 3s ease, opacity 3s ease";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {

            heart.style.transform =
                `translateY(-${window.innerHeight + 150}px) rotate(360deg)`;

            heart.style.opacity = "0";

        });

        setTimeout(() => {
            heart.remove();
        }, 3100);

    }

}


// 8. Fireworks

function createFireworks() {

    const emojis = ["🎉", "✨", "💗", "🌸", "🎊"];

    for (let i = 0; i < 35; i++) {

        const firework = document.createElement("div");

        firework.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        firework.style.position = "fixed";

        firework.style.left = Math.random() * 100 + "vw";

        firework.style.top = Math.random() * 100 + "vh";

        firework.style.fontSize = "25px";

        firework.style.zIndex = "9999";

        firework.style.pointerEvents = "none";

        document.body.appendChild(firework);

        setTimeout(() => {
            firework.remove();
        }, 2000);

    }

}
