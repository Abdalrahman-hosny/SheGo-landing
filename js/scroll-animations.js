// Scroll Animations - Fade in on scroll
(function() {
    'use strict';
    
    // Options for Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Create observer
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elements to animate
    const animateElements = document.querySelectorAll(`
        .service-card,
        .feature-card,
        .section-header,
        .policy-card
    `);
    
    // Initialize animation styles and observe
    animateElements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Stagger animation for cards in grids
    const cardGrids = document.querySelectorAll('.services-grid, .features-grid');
    cardGrids.forEach(function(grid) {
        const cards = grid.querySelectorAll('.service-card, .feature-card');
        cards.forEach(function(card, index) {
            card.style.transitionDelay = (index * 0.1) + 's';
        });
    });
})();

