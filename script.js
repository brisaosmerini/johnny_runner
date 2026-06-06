const cat = document.getElementById("cat");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const videoDia = document.getElementById("videoDia");

let score = 0;
let jumping = false;
let gameRunning = true;
let started = false;

let speed = 12;
let obstacleX = window.innerWidth;

let dayMode = false;
let obstacleLevel = "ground";
obstacleLevel =
    Math.random() < 0.75
    ? "ground"
    : "air";
obstacle.src = "img/luciernaga.gif";

obstacle.style.width = "90px";
obstacle.style.height = "90px";



function startGame() {

    if (!started) {

        started = true;

        document.getElementById("startText").style.display = "none";

        animate();

        jump();

        return;
    }

    jump();
}



document.addEventListener("keydown", (e) => {

    if (e.code === "KeyR") {

        location.reload();
    }

    if (e.code === "Space" || e.code === "ArrowUp") {

        e.preventDefault();

        startGame();
    }
});

document.addEventListener("click", startGame);
document.addEventListener("touchstart", startGame);



function jump() {

    if (jumping || !gameRunning) return;

    jumping = true;

    let pos = 120;

    let up = setInterval(() => {

        if (pos >= 300) {

            clearInterval(up);

            let down = setInterval(() => {

                if (pos <= 120) {

                    clearInterval(down);

                    jumping = false;

                    pos = 120;
                }

                pos -= 8;

                cat.style.bottom = pos + "px";

            }, 20);

        }

        pos += 8;

        cat.style.bottom = pos + "px";

    }, 20);
}



function animate() {

    if (!gameRunning) return;

    obstacleX -= speed;

    obstacle.style.left = obstacleX + "px";

    // Altura del obstáculo

    if (obstacleLevel === "ground") {

        obstacle.style.bottom = "120px";

    } else {

        obstacle.style.bottom = "260px";
    }

    // Cuando sale de pantalla

    if (obstacleX < -120) {

        obstacleX = window.innerWidth;

        // 75% abajo, 25% arriba

        obstacleLevel =
            Math.random() < 0.75
            ? "ground"
            : "air";

        score += 10;

        scoreText.innerText =
            String(score).padStart(5, "0");

        speed += 0.05;

        if (dayMode) {

            obstacle.src = "img/mariposa.gif";

        } else {

            obstacle.src = "img/luciernaga.gif";
        }

        if (score >= 500 && !dayMode) {

            dayMode = true;

            speed = 18;

            videoDia.style.opacity = "1";

            scoreText.style.color = "#ff8fb8";

            scoreText.style.textShadow =
                "0 0 10px rgba(255,143,184,.8), 0 0 20px rgba(255,143,184,.4)";

            obstacle.src = "img/mariposa.gif";
        }
    }

    collision();

    requestAnimationFrame(animate);
}


function collision() {

    const catRect = cat.getBoundingClientRect();
    const obstacleRect = obstacle.getBoundingClientRect();

    const hitbox = {

        left: obstacleRect.left + 35,
        right: obstacleRect.right - 35,

        top: obstacleRect.top + 35,
        bottom: obstacleRect.bottom - 35
    };

    if (

        catRect.left < hitbox.right &&
        catRect.right > hitbox.left &&
        catRect.top < hitbox.bottom &&
        catRect.bottom > hitbox.top

    ) {

        gameRunning = false;

        document.getElementById("gameOver")
            .style.display = "flex";
    }
}


function restartGame() {

    location.reload();
}