const testimonials = [
    {
        photo: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&q=80&w=987",
        text: "I have been using Apple for over a year now and I love it! I can't imagine life without it. It's so easy to use, and the customer service is great.",
        name: "Nastya"
    },
    {
        photo: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1160",
        text: "If you are a business owner, and you don't have Apple in your toolkit just yet, I highly recommend that you check it out.",
        name: "Julia"
    },
    {
        photo: "https://images.unsplash.com/photo-1726722886957-2ed42b15aaa3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1192",
        text: "I love Apple! This is an amazing service and it has saved me and my small business so much time. I plan to use it for a long time to come.",
        name: "Walker"
    },
];

const userPhoto = document.querySelector(".user-photo");
const testimonialText = document.querySelector(".testimonial-text");
const userName = document.querySelector(".user-name");

let index = 0;

updateTestimonial()

function updateTestimonial() {
    const { photo, text, name } = testimonials[index];
    userPhoto.src = photo;
    testimonialText.innerText = text;
    userName.innerText = name;
    index++;
    if (index === testimonials.length) {
        index = 0;
    }
    setTimeout(() => {
       updateTestimonial()
    },10000)
}
