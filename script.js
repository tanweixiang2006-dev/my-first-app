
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


/* =================================
   LOVE QUIZ INTERACTIONS
================================= */

// Question 1: Who is the cutest?

let notMeCount = 0;

function quizAnswer(answer) {

    const result = document.getElementById("quiz-result");
    const wrongBtn = document.getElementById("not-me-btn");
    const loveQuestion = document.getElementById("love-question");

    if (answer === "correct") {

        result.innerHTML =
            "答对了！不愧是我的小公主！😘💗";

        wrongBtn.style.display = "none";

        loveQuestion.hidden = false;

        createHearts();

    } else {

        notMeCount++;

        if (notMeCount === 1) {

            result.innerHTML =
                "蛤？😳 你确定吗？<br>" +
                "再选一次哦！我给你重新考虑的机会！🤣";

            wrongBtn.innerHTML = "真的不是我？🥺";

        } else {

            result.innerHTML =
                "看来你需要男朋友提醒一下了！😤💗";

            wrongBtn.classList.add("disappear-btn");

            setTimeout(() => {

                wrongBtn.style.display = "none";

                result.innerHTML =
                    "哼！不可以选这个！正确答案只有 A！😘";

                loveQuestion.hidden = false;

            }, 1000);

        }

    }

}


// Question 2: Do you love me?

let noLoveCount = 0;

function loveAnswer(answer) {

    const result = document.getElementById("love-result");
    const noLoveBtn = document.getElementById("no-love-btn");

    if (answer === "yes") {

        result.innerHTML =
            "我也超爱你！MUA MUA MUA！💋💗";

        noLoveBtn.style.display = "none";

        createHearts();
        showQuizQuestion("love-q3");

    } else {

        noLoveCount++;

        if (noLoveCount === 1) {

            result.innerHTML =
                "不可以不爱我！！！😭💔<br>再认真考虑一次！";

            noLoveBtn.classList.add("shrink-once");

        } else if (noLoveCount === 2) {

            result.innerHTML =
                "不行！不接受这个答案！😤";

            noLoveBtn.classList.remove("shrink-once");
            noLoveBtn.classList.add("shrink-twice");

        } else {

            result.innerHTML =
                "哼！这个选项已经被我没收了！🤣❤️";

            noLoveBtn.classList.add("disappear-btn");

            setTimeout(() => {

                noLoveBtn.style.display = "none";

                result.innerHTML =
                    "现在只剩下一个答案了：当然爱你！😘";

                showQuizQuestion("love-q3");

            }, 1000);

        }

    }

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


/* =================================
   Q4 - Q6 + STITCH BONUS
================================= */

// Show next question
function showQuizQuestion(id) {

    document.getElementById(id).hidden = false;

    setTimeout(() => {
        document.getElementById(id).scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 100);
}


// Q3: Romantic Question

function answerQ3(answer) {

    const result = document.getElementById("q3-result");

    const messages = {
        A: "好！下次我们一起去看日落！🌅❤️",
        B: "那就约定好，一起去很多很多地方！✈️💕",
        C: "犯规！这个答案太甜了！我也只想和你在一起！😘"
    };

    result.innerHTML = messages[answer];

    document.querySelectorAll("#love-q3 button").forEach(btn => {
        btn.disabled = true;
    });

    createHearts();
    showQuizQuestion("love-q4");
}


// Q4: Future Question

function answerQ4(answer) {

    const result = document.getElementById("q4-result");

    const messages = {
        A: "以后每天都陪你吃好吃的！🍜",
        B: "这个要求我可以每天完成！💋",
        C: "那我以后每天醒来，第一个看到的就是你！❤️"
    };

    result.innerHTML = messages[answer];

    document.querySelectorAll("#love-q4 button").forEach(btn => {
        btn.disabled = true;
    });

    createHearts();
    showQuizQuestion("love-q5");
}


// Q5: Sweet Question

function answerQ5(answer) {

    const result = document.getElementById("q5-result");

    const messages = {
        A: "所以你喜欢看我笑？那我以后天天对你笑！😆",
        B: "被你发现了！我只会对你撒娇！🥺",
        C: "哈哈哈，看来你真的很爱我！我也爱你！💗"
    };

    result.innerHTML = messages[answer];

    document.querySelectorAll("#love-q5 button").forEach(btn => {
        btn.disabled = true;
    });

    createHearts();
    showQuizQuestion("stitch-question");
}


// Bonus: Stitch Question

function answerStitch(answer) {

    const result = document.getElementById("stitch-result");

    const messages = {
        A: "MUA！史迪奇也爱你！💙😘",
        B: "给你一个史迪奇抱抱！🫂💙",
        C: "什么？！史迪奇伤心了！😭"
    };

    result.innerHTML = messages[answer];

    document.querySelectorAll("#stitch-question button").forEach(btn => {
        btn.disabled = true;
    });

    createHearts();

    setTimeout(() => {
    showLoveScore();
    }, 1000);

}


/* =================================
   FINAL LOVE SCORE - FIXED 100%
================================= */

function showLoveScore() {

    const scoreBox = document.getElementById("love-score");

    scoreBox.hidden = false;

    scoreBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    let score = 0;

    const counter = document.getElementById("score-count");
    const progress = document.getElementById("score-progress");

    const animation = setInterval(() => {

        score++;

        counter.innerText = score;
        progress.style.width = score + "%";

        if (score >= 100) {

            clearInterval(animation);

            document.getElementById("score-message").innerHTML =
                "PERFECT MATCH! YOU ARE MY FOREVER! 💗";

            createHearts();

        }

    }, 25);

}

