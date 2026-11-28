function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    selectedScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Floating hearts

const heartsContainer = document.querySelector(".floating-hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

   const heartColors = [
    "#ff79a8", // Pink
    "#d4af37", // Gold
    "#7acb91", // Green
    "#ff3b4f"  // Red
];

heart.style.color =
    heartColors[Math.floor(Math.random() * heartColors.length)];

    heart.style.opacity = "0.5";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    heart.style.pointerEvents = "none";
    heart.style.zIndex = "-1";

    heart.style.animation = "floatHeart 7s linear forwards";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 700);


// Heart animation

const style = document.createElement("style");

style.innerHTML = `
@keyframes floatHeart {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 0;
    }

    20% {
        opacity: 0.5;
    }

    100% {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}
`;

document.head.appendChild(style);
// Full Screen Image Viewer

function openImage(imageSrc) {
    const viewer = document.getElementById("imageViewer");
    const fullImage = document.getElementById("fullScreenImage");

    fullImage.src = imageSrc;

    viewer.classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeImage() {
    const viewer = document.getElementById("imageViewer");

    viewer.classList.remove("active");

    document.body.style.overflow = "";
}

// Close viewer when clicking outside the image
document.getElementById("imageViewer").addEventListener("click", function (event) {
    if (event.target === this) {
        closeImage();
    }
});

// Close viewer with Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeImage();
    }
});