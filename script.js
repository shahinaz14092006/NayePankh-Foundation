// Counter Animation
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const updateCounter = ()=>{

                const increment = target/100;

                if(count < target){

                    count += increment;

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target + "+";

                }
            };

            updateCounter();

            observer.unobserve(counter);
        }

    });

});

counters.forEach(counter=>{
    observer.observe(counter);
});


// Hero Slider
const slides =
document.querySelectorAll(".hero-slider img");

let currentSlide = 0;

setInterval(()=>{

    slides[currentSlide].classList.remove("active");

    currentSlide =
    (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");

},5000);


// Dark Mode
const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';
    }
    else{
        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});
// Mobile Menu Toggle
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}