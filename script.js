/**
 * ZAIN ARZAIN POLYMERS PVT LTD - GLOBAL SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       MOBILE NAVIGATION TOGGLE
       ========================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn'); // from bottom nav

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    };

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', toggleMenu);
        
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', toggleMenu);
        }

        // Close menu when clicking outside or on a link
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target) && (!mobileMenuBtn || !mobileMenuBtn.contains(e.target))) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }

    /* ==========================================
       STICKY HEADER ON SCROLL
       ========================================== */
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // Initial check and event listener
    if (header) {
        handleScroll();
        window.addEventListener('scroll', handleScroll);
    }

    /* ==========================================
       SCROLL REVEAL ANIMATIONS (FADE-IN)
       ========================================== */
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    /* ==========================================
       PRODUCT FILTERING (PRODUCTS PAGE)
       ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterBtns.length > 0 && productCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                productCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === cardCategory) {
                        // Show card with a brief transition reset
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        // Hide card
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    /* ==========================================
       ACTIVE NAV LINK HIGHLIGHTING
       ========================================== */
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-links a');
    
    navItems.forEach(link => {
        // Simple matching logic based on filename
        const href = link.getAttribute('href');
        
        // If empty or slash, usually means index
        if ((currentPath.endsWith('/') || currentPath.endsWith('index.html')) && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPath.includes(href) && href !== 'index.html') {
            link.classList.add('active');
        }
    });

    /* ==========================================
       SMOOTH SCROLL FOR IN_PAGE ANCHORS
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================
       CONTACT WIDGET
       ========================================== */
    const widgetBtn = document.getElementById('contactWidgetBtn');
    const widgetMenu = document.getElementById('contactWidgetMenu');
    const closeWidget = document.getElementById('closeWidget');

    if (widgetBtn && widgetMenu) {
        widgetBtn.addEventListener('click', () => {
            widgetMenu.classList.toggle('active');
        });
        
        if (closeWidget) {
            closeWidget.addEventListener('click', () => {
                widgetMenu.classList.remove('active');
            });
        }
    }
    /* ==========================================
       HERO BACKGROUND SLIDER
       ========================================== */
    const heroSlides = document.querySelectorAll('.hero-bg.slide');
    if (heroSlides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }, 1500);
    }
});
