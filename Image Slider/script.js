const nextE1 = document.querySelector(".Next");
const prevE1 = document.querySelector(".Prev");
const imageContainerE1 = document.querySelector(".image-container");
const imagesE1 = document.querySelectorAll("img");


let currentImage = 1;
let timeout;



nextE1.addEventListener("click", () => {
    currentImage++;
    clearTimeout(timeout);
    updateImg();
});

prevE1.addEventListener("click", () => {
    currentImage--;
    clearTimeout(timeout);
    updateImg();
});
    

function updateImg() {
    if (currentImage > imagesE1.length) {
        currentImage = 1;
    }
    if (currentImage < 1) {
        currentImage = imagesE1.length;
    }
    imageContainerE1.style.transform = `translateX(-${(currentImage - 1) * 500}px)`;
    timeout = setTimeout(() => {
        currentImage++;
        updateImg();
    }, 3000);
};



