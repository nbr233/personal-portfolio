// script.js

// 1. Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// 2. Scroll-Based Animations (Intersection Observer)
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.scroll-fade-in, .scroll-slide-in, .timeline-item, .edu-card, .project-card, .skill-group');
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }); // Trigger before reaching the top

    elements.forEach(element => {
        observer.observe(element);
    });
};

// Initial animation for hero section elements (no scroll needed)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.classList.add('is-visible');
    });

    // Start scroll animations after initial load
    animateOnScroll();
});

// 3. Simple Particle/Floating Shapes (Requires a library like Particle.js or custom Canvas)
// *Integration Note:* You would include the Particle.js library and initialize it here.
// e.g., particlesJS('particle-canvas', { /* config */ });

// 4. Certificate Gallery Lightbox (Requires Lightbox or custom implementation)
// *Integration Note:* Include a Lightbox library (e.g., simple-lightbox) and initialize it.
// new SimpleLightbox('.certificate-gallery a', { /* options */ });

// 5. Skill Bar Animation (Trigger width transition on visibility)
// The CSS handles the transition. The IntersectionObserver (animateOnScroll) 
// ensures the elements are in the viewport before the `is-visible` class is added.
// You might add a specific class for skill bars to trigger the width if the 
// general `is-visible` doesn't work well with nested transitions.
/*
if (entry.target.classList.contains('skill-group') && entry.isIntersecting) {
    entry.target.querySelectorAll('.skill-bar div').forEach(bar => {
        // Force reflow to restart transition if necessary (advanced)
        bar.style.width = bar.dataset.width; // Set initial width in HTML data-attribute
    });
}
*/