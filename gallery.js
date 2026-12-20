const mainImage = document.querySelector(
    "#mainFruitImage, #mainAvatarImage"
);

const thumbnails = Array.from(
    document.querySelectorAll(".thumbnail")
);

const previousButton = document.querySelector("#prevImage");
const nextButton = document.querySelector("#nextImage");

let currentIndex = 0;

function showImage(index) {
    if (!mainImage || thumbnails.length === 0) return;

    currentIndex = (index + thumbnails.length) % thumbnails.length;

    const selectedImage = thumbnails[currentIndex].querySelector("img");

    mainImage.src = selectedImage.getAttribute("src");
    mainImage.alt = selectedImage.alt;

    thumbnails.forEach((thumbnail, i) => {
        thumbnail.classList.toggle("active", i === currentIndex);
    });
}

// Thumbnail clicks
thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        showImage(index);
    });
});

// Previous and next buttons
previousButton?.addEventListener("click", () => {
    showImage(currentIndex - 1);
});

nextButton?.addEventListener("click", () => {
    showImage(currentIndex + 1);
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        showImage(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
        showImage(currentIndex + 1);
    }
});