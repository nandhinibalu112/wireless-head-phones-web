document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect and Scroll Spy
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll("section[id], footer[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');
    const lucideIcon = hamburger ? hamburger.querySelector('i') : null;

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            if (navLinksContainer.classList.contains('active')) {
                lucideIcon.setAttribute('data-lucide', 'x');
                document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
            } else {
                lucideIcon.setAttribute('data-lucide', 'menu');
                document.body.style.overflow = '';
            }
            lucide.createIcons();
        });
    }
    
    window.addEventListener('scroll', () => {
        // Navbar styling on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active state highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - window.innerHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                // Close mobile menu if open
                if (navLinksContainer && navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                    if (lucideIcon) {
                        lucideIcon.setAttribute('data-lucide', 'menu');
                        lucide.createIcons();
                    }
                    document.body.style.overflow = '';
                }

                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: elementPosition - 80, // Offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe more elements for fade-in
    const fadeElements = document.querySelectorAll('.feature-card, .benefit-item, .testimonial-card, .section-title, .product-content, .product-visual, .cta-title, .contact-info');
    
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-up');
        el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        fadeObserver.observe(el);
    });

    // Parallax and Float effects on Scroll
    const floatElements = document.querySelectorAll('.feature-icon, .benefit-icon, .floating-orb');
    const heroTitle = document.querySelector('.hero-content');
    
    // Use requestAnimationFrame for smooth lag-free scrolling
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                
                // Parallax for hero section
                if(heroTitle && scrolled < window.innerHeight) {
                    heroTitle.style.transform = `translateY(${scrolled * 0.25}px)`;
                    heroTitle.style.opacity = 1 - (scrolled * 0.0015);
                }

                // Floating effects for icons and visuals
                floatElements.forEach((el, index) => {
                    const rect = el.getBoundingClientRect();
                    // Check if element is in viewport
                    if(rect.top < window.innerHeight && rect.bottom > 0) {
                        const speed = (index % 3 + 1) * 0.05;
                        const yPos = (rect.top - window.innerHeight / 2) * speed;
                        
                        if (el.classList.contains('floating-orb')) {
                            el.style.transform = `translateY(${yPos * 1.5}px) scale(${1 + Math.abs(yPos * 0.0005)})`;
                        } else {
                            el.style.transform = `translateY(${yPos}px)`;
                        }
                    }
                });
                
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
});
