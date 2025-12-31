/* =========================================================
1. VANILLA JAVASCRIPT IMAGE CAROUSEL (No Plugins)
=========================================================
*/
const images = document.querySelectorAll('.carousel-slide img');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselContainer = document.getElementById('carousel-container');

let currentIndex = 0;
let slideInterval;

// Function to show specific image
function showImage(index) {
    // Remove active class from all
    images.forEach(img => img.classList.remove('active'));
    
    // Handle looping
    if (index >= images.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = images.length - 1;
    } else {
        currentIndex = index;
    }

    // Add active class to current
    images[currentIndex].classList.add('active');
}

// Next Button Logic
nextBtn.addEventListener('click', () => {
    showImage(currentIndex + 1);
    resetInterval(); // Reset timer when manually clicked
});

// Previous Button Logic
prevBtn.addEventListener('click', () => {
    showImage(currentIndex - 1);
    resetInterval();
});

// Automatic Slideshow (Changes every 3 seconds)
function startSlideshow() {
    slideInterval = setInterval(() => {
        showImage(currentIndex + 1);
    }, 3000);
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

function resetInterval() {
    stopSlideshow();
    startSlideshow();
}

// Pause on Hover (Optional requirement met)
carouselContainer.addEventListener('mouseenter', stopSlideshow);
carouselContainer.addEventListener('mouseleave', startSlideshow);

// Start the carousel initially
startSlideshow();


/* =========================================================
2. jQuery ANIMATIONS / EFFECTS
=========================================================
*/
$(document).ready(function(){
    
    // Effect 1: Smooth Scroll for Navigation Links
    $('a[href^="#"]').on('click', function(event) {
        var hash = this.getAttribute('href');

        // FIX: Only run if hash is NOT just "#" and the target exists
        if (hash !== "#" && $(hash).length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: $(hash).offset().top - 70 // -70 for fixed header offset
            }, 800);
        }
    });

    // Effect 2: slideToggle() for Wellness Tips
    $('.tip-header').click(function(){
        $(this).next('.tip-content').slideToggle(400);
    });

});