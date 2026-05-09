/* ===== DOM Elements ===== */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const closeNav = document.getElementById('close-nav');
const mobileNav = document.getElementById('mobile-nav');
const agentBtn = document.getElementById('agent-btn');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselIndicators = document.querySelectorAll('.indicator');
let currentSlide = 0;
let slideInterval;

/* ===== Mobile Navigation Toggle ===== */
navToggle.addEventListener('click', () => {
  mobileNav.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeNav.addEventListener('click', () => {
  mobileNav.classList.remove('active');
  document.body.style.overflow = '';
});

// Close mobile nav when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === mobileNav) {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Mobile dropdown toggle
const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
mobileDropdowns.forEach(dropdown => {
  dropdown.addEventListener('click', () => {
    dropdown.classList.toggle('active');
  });
});

/* ===== Mobile Menu Link Click Handler ===== */
const mobileLinks = document.querySelectorAll('.mobile-menu a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
    
    // Update active state
    mobileLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    
    // Close any open dropdowns
    mobileDropdowns.forEach(d => d.classList.remove('active'));
  });
});

/* ===== Smooth Scrolling for Navigation Links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

/* ===== Hero Carousel ===== */
function showSlide(index) {
  // Remove active class from all slides and indicators
  carouselSlides.forEach(slide => slide.classList.remove('active'));
  carouselIndicators.forEach(indicator => indicator.classList.remove('active'));
  
  // Add active class to current slide and indicator
  carouselSlides[index].classList.add('active');
  carouselIndicators[index].classList.add('active');
  
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % carouselSlides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + carouselSlides.length) % carouselSlides.length;
  showSlide(currentSlide);
}

function startCarousel() {
  slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

function stopCarousel() {
  clearInterval(slideInterval);
}

// Initialize carousel
if (carouselSlides.length > 0) {
  startCarousel();
}

// Add click listeners to indicators
carouselIndicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    stopCarousel();
    showSlide(index);
    startCarousel();
  });
});

// Pause carousel on hover
const heroContainer = document.querySelector('.hero-container');
if (heroContainer) {
  heroContainer.addEventListener('mouseenter', stopCarousel);
  heroContainer.addEventListener('mouseleave', startCarousel);
}

/* ===== Smooth Scrolling for Property Cards ===== */
const propertyCards = document.querySelectorAll('.property-card');
propertyCards.forEach(card => {
  card.addEventListener('click', () => {
    const propertyId = card.getAttribute('data-property-id');
    if (propertyId) {
      // Navigate to property detail page
      window.location.href = `/properties/${propertyId}`;
    }
  });
});

/* ===== Newsletter Form Submission ===== */
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    if (validateEmail(email)) {
      // Simulate form submission
      showNotification('Thank you for subscribing to our newsletter!');
      emailInput.value = '';
    } else {
      showNotification('Please enter a valid email address.', 'error');
    }
  });
});

/* ===== Email Validation ===== */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/* ===== Notification System ===== */
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Trigger animation
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

/* ===== Dynamic Content Loading ===== */
// Lazy loading for property images
const lazyImages = document.querySelectorAll('.property-image img');
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
}

/* ===== Interactive Elements ===== */
// Agent button click handler
if (agentBtn) {
  agentBtn.addEventListener('click', () => {
    // Scroll to or show agent section
    const agentsSection = document.querySelector('.agents-directory');
    if (agentsSection) {
      agentsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/contact';
    }
  });
}

/* ===== View Buttons (Grid/List) ===== */
const viewButtons = document.querySelectorAll('.view-btn');
viewButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons
    viewButtons.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Here you would implement the actual view change logic
    // For demonstration, we'll just log the action
    const viewType = btn.id.replace('-view', '');
    console.log(`Switched to ${viewType} view`);
  });
});

/* ===== Save Search Button ===== */
const saveSearchButtons = document.querySelectorAll('.save-search');
saveSearchButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Toggle saved state
    const isSaved = btn.classList.toggle('saved');
    
    if (isSaved) {
      btn.innerHTML = '<span class="icon">★</span> Saved Search';
      showNotification('Search saved successfully!');
    } else {
      btn.innerHTML = '<span class="icon">★</span> Save Search';
      showNotification('Search removed from saved items.');
    }
  });
});

/* ===== FAQ Accordion ===== */
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  
  question.addEventListener('click', () => {
    // Toggle active class on item
    const isActive = item.classList.toggle('active');
    
    // Toggle answer visibility
    if (isActive) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      question.querySelector('.faq-icon').textContent = '−';
    } else {
      answer.style.maxHeight = '0';
      question.querySelector('.faq-icon').textContent = '+';
    }
  });
});

/* ===== Tab Navigation ===== */
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetTab = btn.getAttribute('data-tab');
    
    // Remove active class from all buttons and contents
    tabButtons.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    // Add active class to clicked button and corresponding content
    btn.classList.add('active');
    document.getElementById(targetTab).classList.add('active');
  });
});

/* ===== Category Filtering ===== */
const categoryButtons = document.querySelectorAll('.category-btn');
categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.getAttribute('data-category');
    
    // Remove active class from all buttons
    categoryButtons.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Here you would implement the actual filtering logic
    // For demonstration, we'll just log the action
    console.log(`Filtering by category: ${category}`);
    
    // Add visual feedback
    showNotification(`Filtering by: ${category === 'all' ? 'All Categories' : category}`);
  });
});

/* ===== Rating Filter ===== */
const ratingButtons = document.querySelectorAll('.rating-btn');
ratingButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const rating = btn.getAttribute('data-rating');
    
    // Remove active class from all buttons
    ratingButtons.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Here you would implement the actual filtering logic
    // For demonstration, we'll just log the action
    console.log(`Filtering by rating: ${rating}`);
    
    // Add visual feedback
    showNotification(`Showing ${rating === 'all' ? 'all ratings' : rating + '★ reviews'}`);
  });
});

/* ===== Property Comparison Tool ===== */
const comparisonItems = [];
const addToComparisonButtons = document.querySelectorAll('.compare-btn');

addToComparisonButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const propertyId = btn.getAttribute('data-property-id');
    const propertyName = btn.getAttribute('data-property-name');
    
    if (!comparisonItems.includes(propertyId)) {
      comparisonItems.push(propertyId);
      btn.textContent = 'Remove';
      btn.classList.add('in-comparison');
      showNotification(`${propertyName} added to comparison`);
      
      // Update comparison UI if visible
      updateComparisonUI();
    } else {
      const index = comparisonItems.indexOf(propertyId);
      comparisonItems.splice(index, 1);
      btn.textContent = 'Compare';
      btn.classList.remove('in-comparison');
      showNotification(`${propertyName} removed from comparison`);
      
      // Update comparison UI if visible
      updateComparisonUI();
    }
  });
});

function updateComparisonUI() {
  // This function would update the comparison UI
  // For demonstration, we'll just log the count
  console.log(`Comparing ${comparisonItems.length} properties`);
  
  if (comparisonItems.length > 0) {
    // Show comparison button or update cart icon
    const comparisonBtn = document.querySelector('.comparison-toggle');
    if (comparisonBtn) {
      comparisonBtn.classList.add('has-items');
      comparisonBtn.innerHTML = `<span>Compare</span><span class="count">(${comparisonItems.length})</span>`;
    }
  }
}

/* ===== Form Validation ===== */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    
    let isValid = true;
    
    if (!nameInput.value.trim()) {
      showFieldError(nameInput, 'Name is required');
      isValid = false;
    }
    
    if (!validateEmail(emailInput.value)) {
      showFieldError(emailInput, 'Please enter a valid email');
      isValid = false;
    }
    
    if (!messageInput.value.trim()) {
      showFieldError(messageInput, 'Message is required');
      isValid = false;
    }
    
    if (isValid) {
      // Simulate form submission
      showNotification('Thank you for your message! We will contact you soon.');
      contactForm.reset();
    }
  });
}

function showFieldError(input, message) {
  // Add error class to input
  input.classList.add('error');
  
  // Show error message
  let errorMessage = input.nextElementSibling;
  if (!errorMessage || !errorMessage.classList.contains('error-message')) {
    errorMessage = document.createElement('p');
    errorMessage.className = 'error-message';
    input.parentNode.insertBefore(errorMessage, input.nextSibling);
  }
  
  errorMessage.textContent = message;
  errorMessage.style.display = 'block';
  
  // Remove error on input
  input.addEventListener('input', () => {
    input.classList.remove('error');
    errorMessage.style.display = 'none';
  }, { once: true });
}

/* ===== Scroll Animations ===== */
function handleScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .slide-in-left');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    
    // Check if element is in viewport
    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.classList.add('visible');
    }
  });
}

// Initial check and add scroll listener
window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

/* ===== Statistics Counter ===== */
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16); // 60fps
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + (element.dataset.suffix || '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + (element.dataset.suffix || '');
    }
  }, 16);
}

function animateStats() {
  const statsSection = document.querySelector('.stats-container');
  
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statNumbers = entry.target.querySelectorAll('.stat-number');
          
          statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target')) || 0;
            animateCounter(stat, target);
          });
          
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  }
}

animateStats();

/* ===== Interactive Map ===== */
function initMap() {
  // This would initialize an actual map in a real implementation
  // For this demo, we'll just set up placeholder
  const mapContainers = document.querySelectorAll('.map-container');
  
  mapContainers.forEach(container => {
    // In a real implementation, you would initialize Google Maps or similar
    // container.innerHTML = '<div class="map-placeholder">Map would be loaded here</div>';
  });
}

// Initialize map when page loads
window.addEventListener('load', initMap);

/* ===== Utility Functions ===== */
// Format numbers with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/* ===== Performance Optimization ===== */
// Use requestAnimationFrame for scroll events
const scrollEvents = [];

function handleScroll() {
  const scroll = window.scrollY;
  
  scrollEvents.forEach(event => {
    if (scroll > event.offset) {
      event.callback();
      scrollEvents.splice(scrollEvents.indexOf(event), 1);
    }
  });
}

window.addEventListener('scroll', throttle(handleScroll, 16));

// Add scroll-based event
function addScrollEvent(offset, callback) {
  scrollEvents.push({ offset, callback });
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // All functionality is already attached to DOM elements
    console.log('Sweet Home website loaded successfully');
  });
} else {
  // DOM already loaded
  console.log('Sweet Home website loaded successfully');
}