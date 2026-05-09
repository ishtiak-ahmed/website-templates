document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu if open
                if (document.body.classList.contains('mobile-menu-open')) {
                    document.body.classList.remove('mobile-menu-open');
                    document.querySelector('.mobile-menu-toggle').classList.remove('open');
                    document.querySelector('.mobile-nav-drawer').classList.remove('open');
                }
                window.scrollTo({
                    top: targetElement.offsetTop - (document.querySelector('.main-header').offsetHeight), // Adjust for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNavDrawer = document.querySelector('.mobile-nav-drawer');
    const body = document.body;

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('open');
        mobileNavDrawer.classList.toggle('open');
        body.classList.toggle('mobile-menu-open'); // To prevent scrolling behind the overlay
    });

    // Close mobile menu on clicking a nav link inside the drawer
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('open');
            mobileNavDrawer.classList.remove('open');
            body.classList.remove('mobile-menu-open');
        });
    });

    // Sticky Header Scroll Effect
    const header = document.querySelector('.main-header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > header.offsetHeight) {
            // Scrolling down and past header
            header.classList.add('header-hidden');
        } else {
            // Scrolling up or at the top
            header.classList.remove('header-hidden');
        }

        if (window.scrollY > 0) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }

        lastScrollY = window.scrollY;

        // Highlight active navigation link
        highlightActiveNavLink();
    });

    // Function to highlight active navigation link
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav .nav-link, .mobile-nav-list .mobile-nav-link');

    function highlightActiveNavLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight; // Adjust for sticky header
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    highlightActiveNavLink(); // Call on load to set initial active link

    // Intersection Observer for Animations
    const animateElements = document.querySelectorAll('.section-title, .section-subtitle, .about-content, .about-image, .menu-card, .difference-item, .gallery-item, .reservation-form, .contact-info, .contact-form-container');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add appropriate animation class based on existing class or data attribute
                if (entry.target.classList.contains('about-content')) {
                    entry.target.classList.add('fade-in-left');
                } else if (entry.target.classList.contains('about-image')) {
                    entry.target.classList.add('fade-in-right');
                } else if (entry.target.classList.contains('contact-info')) {
                    entry.target.classList.add('fade-in-left');
                } else if (entry.target.classList.contains('contact-form-container')) {
                    entry.target.classList.add('fade-in-right');
                } else if (entry.target.classList.contains('reservation-form')) {
                    entry.target.classList.add('fade-in-up');
                } else if (entry.target.classList.contains('gallery-item')) {
                    entry.target.classList.add('fade-in');
                } else if (entry.target.classList.contains('menu-card')) {
                    entry.target.classList.add('fade-in-up');
                } else if (entry.target.classList.contains('difference-item')) {
                    entry.target.classList.add('fade-in-up');
                } else {
                    entry.target.classList.add('fade-in-up'); // Default for titles, subtitles
                }
                // For elements with delay classes, ensure they are also added.
                // The delay classes are already in the HTML for these elements.
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Testimonial Carousel
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    const navDots = document.querySelectorAll('.nav-dot');
    let currentIndex = 0;

    function updateCarousel() {
        const cardWidth = testimonialCarousel.querySelector('.testimonial-card').clientWidth;
        testimonialCarousel.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
        navDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });

    // Optional: Auto-slide
    setInterval(() => {
        currentIndex = (currentIndex + 1) % navDots.length;
        updateCarousel();
    }, 5000); // Change slide every 5 seconds

    // Initial setup
    updateCarousel();
    window.addEventListener('resize', updateCarousel); // Recalculate on resize
});

// Add CSS for sticky header behavior (header-scrolled, header-hidden)
// This could also be in styles.css, but for dynamic class, JS adds it.
const styleSheet = document.createElement('style');
styleSheet.type = 'text/css';
styleSheet.innerText = `
    .main-header.header-scrolled {
        background-color: rgba(249, 247, 243, 0.95); /* Slightly transparent background */
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        transform: translateY(0);
        transition: all 0.3s ease-in-out;
    }
    .main-header.header-hidden {
        transform: translateY(-100%);
    }
    body.mobile-menu-open {
        overflow: hidden;
    }
`;
document.head.appendChild(styleSheet);
