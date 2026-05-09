// Translation Data
const data = {
    'en': {
        'hero-title': 'Discover the Latest in Tech',
        'hero-subtitle': 'Premium electronic gadgets at unbeatable prices. Free shipping across Bangladesh.',
        'lang-btn': 'বাংলা'
    },
    'bn': {
        'hero-title': 'প্রযুক্তির সর্বশেষ চমক আবিষ্কার করুন',
        'hero-subtitle': 'অপরাজেয় মূল্যে প্রিমিয়াম ইলেকট্রনিক গ্যাজেট। সারা বাংলাদেশে ফ্রি শিপিং।',
        'lang-btn': 'English'
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'bn' : 'en';
    
    // Update UI Elements
    document.getElementById('hero-title').innerText = data[currentLang]['hero-title'];
    document.getElementById('hero-subtitle').innerText = data[currentLang]['hero-subtitle'];
    document.getElementById('lang-toggle').innerText = data[currentLang]['lang-btn'];
}

// Simple Add to Cart Logic
let cartCount = 0;
const addButtons = document.querySelectorAll('.add-btn');
const cartBadge = document.querySelector('.cart-icon .badge');

addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        cartBadge.innerText = cartCount;
        
        // Visual Feedback
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#22c55e';
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            btn.style.background = '#0066FF';
        }, 1500);
    });
});