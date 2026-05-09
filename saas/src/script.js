document.addEventListener('DOMContentLoaded', () => {
    // 1. Loading Line Animation
    const loaderLine = document.getElementById('loader-line');
    if (loaderLine) {
        window.addEventListener('load', () => {
            loaderLine.style.width = '100%';
            setTimeout(() => {
                loaderLine.style.opacity = '0';
            }, 400);
        });
    }

    // 2. Mobile Menu Toggle (Simplified for this version)
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            // In a production app, we'd add a class to show/hide a mobile-specific overlay
            alert('Mobile menu clicked. In a full implementation, this would open a slide-out navigation drawer.');
        });
    }

    // 3. Pricing Toggle Logic
    const pricingToggle = document.getElementById('pricing-toggle');
    const priceAmounts = document.querySelectorAll('.amount');

    if (pricingToggle) {
        pricingToggle.addEventListener('change', (e) => {
            const isYearly = e.target.checked;
            
            priceAmounts.forEach(amount => {
                const monthlyVal = amount.getAttribute('data-monthly');
                const yearlyVal = amount.getAttribute('data-yearly');
                
                // Animate the value change
                amount.style.opacity = '0';
                setTimeout(() => {
                    amount.textContent = isYearly ? yearlyVal : monthlyVal;
                    amount.style.opacity = '1';
                }, 200);
            });
        });
    }

    // 4. Contact Form Interaction
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Simulate API call
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.backgroundColor = 'var(--color-accent-success)';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // 5. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all major sections for entrance animations
    document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card').forEach(el => {
        // Reset opacity for elements we want to animate on scroll
        el.style.opacity = '0';
        observer.observe(el);
    });
});