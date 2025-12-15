// Scroll to Top - Premium Edition
(function() {
    'use strict';
    
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    let ticking = false;
    let isScrolling = false;
    
    // Throttled scroll handler for better performance
    function handleScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollPosition > 400) {
                    scrollToTopBtn.classList.add('visible');
                } else {
                    scrollToTopBtn.classList.remove('visible');
                }
                
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Show/hide button on scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Smooth scroll to top with progress indicator
    scrollToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (isScrolling) return;
        isScrolling = true;
        
        // Add click animation
        scrollToTopBtn.classList.add('clicked');
        
        // Smooth scroll
        const startY = window.pageYOffset || document.documentElement.scrollTop;
        const startTime = Date.now();
        const duration = 800; // 800ms
        
        function easeInOutCubic(t) {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        }
        
        function scroll() {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const ease = easeInOutCubic(progress);
            window.scrollTo(0, startY * (1 - ease));
            
            if (progress < 1) {
                requestAnimationFrame(scroll);
            } else {
                isScrolling = false;
                scrollToTopBtn.classList.remove('clicked');
            }
        }
        
        scroll();
    });
    
    // Handle initial state
    handleScroll();
})();

