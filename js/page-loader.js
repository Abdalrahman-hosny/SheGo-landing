// Page Loader Functionality
(function() {
    'use strict';
    
    const pageLoader = document.getElementById('pageLoader');
    
    if (!pageLoader) return;
    
    let loaderHidden = false;
    
    // Function to hide loader
    function hideLoader() {
        if (!loaderHidden) {
            loaderHidden = true;
            pageLoader.classList.add('hidden');
        }
    }
    
    // Function to show loader
    function showLoader() {
        if (loaderHidden) {
            loaderHidden = false;
            pageLoader.classList.remove('hidden');
        }
    }
    
    // Hide loader after page is loaded
    function initLoader() {
        // Multiple checks to ensure loader hides
        const hideAfterLoad = function() {
            setTimeout(function() {
                hideLoader();
            }, 700);
        };
        
        // Check current state
        if (document.readyState === 'complete') {
            hideAfterLoad();
            return;
        }
        
        // Listen for load event
        window.addEventListener('load', hideAfterLoad, { once: true });
        
        // Also listen for DOMContentLoaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                setTimeout(function() {
                    hideLoader();
                }, 900);
            }, { once: true });
        }
    }
    
    // Initialize
    initLoader();
    
    // Show loader when clicking on internal links
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a[href]');
        
        if (!link) return;
        
        // Skip hash links (same page anchors)
        if (link.hash && link.pathname === window.location.pathname) {
            return;
        }
        
        // Skip external links, mailto, tel, javascript
        if (link.target || 
            (link.hostname && link.hostname !== window.location.hostname) ||
            link.protocol === 'mailto:' ||
            link.protocol === 'tel:' ||
            link.href.startsWith('javascript:')) {
            return;
        }
        
        // Don't intercept if modifier keys are pressed
        if (e.ctrlKey || e.metaKey || e.shiftKey) {
            return;
        }
        
        const href = link.getAttribute('href');
        
        // Show loader for internal page navigation
        if (href && !href.startsWith('#') && (href.endsWith('.html') || href === 'index.html' || !href.includes('.'))) {
            showLoader();
        }
    }, true);
    
    // Handle browser back/forward buttons
    window.addEventListener('pageshow', function(event) {
        // Reset state
        loaderHidden = false;
        
        if (event.persisted) {
            // Page loaded from cache, hide quickly
            setTimeout(function() {
                hideLoader();
            }, 200);
        } else {
            // New page, use normal flow
            initLoader();
        }
    });
    
    // Safety net: Force hide after 2.5 seconds
    setTimeout(function() {
        hideLoader();
    }, 2500);
})();
