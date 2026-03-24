const imageContainer = document.querySelector('.image-container');
const btn = document.querySelector('.btn');

let imageNumber = 10; // ✅ Now visible everywhere

btn.addEventListener('click', () => {
    addNewImages();
});

function addNewImages() {
    for (let i = 0; i < imageNumber; i++) {  
        const img = document.createElement('img');
        img.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)}`;
        imageContainer.appendChild(img);
    }
}
