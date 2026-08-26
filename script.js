// Mobile Phone Database
const mobilePhones = [
    // Apple iPhones
    {
        brand: 'apple',
        name: 'iPhone 15 Pro Max',
        price: '$1,199',
        specs: ['6.7" OLED Display', 'A17 Pro Chip', '256GB Storage', '48MP Camera'],
        icon: '📱'
    },
    {
        brand: 'apple',
        name: 'iPhone 15 Pro',
        price: '$999',
        specs: ['6.1" OLED Display', 'A17 Pro Chip', '128GB Storage', '48MP Camera'],
        icon: '📱'
    },
    {
        brand: 'apple',
        name: 'iPhone 15',
        price: '$799',
        specs: ['6.1" OLED Display', 'A16 Bionic', '128GB Storage', '48MP Camera'],
        icon: '📱'
    },
    {
        brand: 'apple',
        name: 'iPhone 14 Pro',
        price: '$899',
        specs: ['6.1" OLED Display', 'A16 Bionic', '128GB Storage', '48MP Camera'],
        icon: '📱'
    },
    {
        brand: 'apple',
        name: 'iPhone 14',
        price: '$699',
        specs: ['6.1" OLED Display', 'A15 Bionic', '128GB Storage', '12MP Camera'],
        icon: '📱'
    },
    {
        brand: 'apple',
        name: 'iPhone SE (2024)',
        price: '$429',
        specs: ['4.7" Display', 'A15 Bionic', '64GB Storage', '12MP Camera'],
        icon: '📱'
    },

    // Samsung Galaxy
    {
        brand: 'samsung',
        name: 'Galaxy S24 Ultra',
        price: '$1,299',
        specs: ['6.8" AMOLED Display', 'Snapdragon 8 Gen 3', '256GB Storage', '200MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy S24+',
        price: '$999',
        specs: ['6.7" AMOLED Display', 'Snapdragon 8 Gen 3', '256GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy S24',
        price: '$799',
        specs: ['6.2" AMOLED Display', 'Snapdragon 8 Gen 3', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy Z Fold 5',
        price: '$1,799',
        specs: ['7.6" Foldable Display', 'Snapdragon 8 Gen 2', '256GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy Z Flip 5',
        price: '$999',
        specs: ['6.7" Foldable Display', 'Snapdragon 8 Gen 2', '256GB Storage', '12MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy A54',
        price: '$449',
        specs: ['6.4" AMOLED Display', 'Exynos 1380', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'samsung',
        name: 'Galaxy A34',
        price: '$349',
        specs: ['6.6" AMOLED Display', 'Dimensity 1080', '128GB Storage', '48MP Camera'],
        icon: '📱'
    },

    // Google Pixel
    {
        brand: 'google',
        name: 'Pixel 8 Pro',
        price: '$999',
        specs: ['6.7" OLED Display', 'Google Tensor G3', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'google',
        name: 'Pixel 8',
        price: '$699',
        specs: ['6.2" OLED Display', 'Google Tensor G3', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'google',
        name: 'Pixel 7a',
        price: '$499',
        specs: ['6.1" OLED Display', 'Google Tensor G2', '128GB Storage', '64MP Camera'],
        icon: '📱'
    },
    {
        brand: 'google',
        name: 'Pixel Fold',
        price: '$1,799',
        specs: ['7.6" Foldable Display', 'Google Tensor G2', '256GB Storage', '48MP Camera'],
        icon: '📱'
    },

    // OnePlus
    {
        brand: 'oneplus',
        name: 'OnePlus 12',
        price: '$799',
        specs: ['6.82" AMOLED Display', 'Snapdragon 8 Gen 3', '256GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'oneplus',
        name: 'OnePlus 12R',
        price: '$599',
        specs: ['6.78" AMOLED Display', 'Snapdragon 8 Gen 2', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'oneplus',
        name: 'OnePlus 11',
        price: '$699',
        specs: ['6.7" AMOLED Display', 'Snapdragon 8 Gen 2', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'oneplus',
        name: 'OnePlus Nord 3',
        price: '$449',
        specs: ['6.74" AMOLED Display', 'Dimensity 9000', '128GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'oneplus',
        name: 'OnePlus Open',
        price: '$1,699',
        specs: ['7.82" Foldable Display', 'Snapdragon 8 Gen 2', '512GB Storage', '48MP Camera'],
        icon: '📱'
    },

    // Xiaomi
    {
        brand: 'xiaomi',
        name: 'Xiaomi 14 Ultra',
        price: '$1,299',
        specs: ['6.73" AMOLED Display', 'Snapdragon 8 Gen 3', '512GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'xiaomi',
        name: 'Xiaomi 14',
        price: '$799',
        specs: ['6.36" AMOLED Display', 'Snapdragon 8 Gen 3', '256GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'xiaomi',
        name: 'Xiaomi 13T Pro',
        price: '$649',
        specs: ['6.67" AMOLED Display', 'Dimensity 9200+', '256GB Storage', '50MP Camera'],
        icon: '📱'
    },
    {
        brand: 'xiaomi',
        name: 'Redmi Note 13 Pro',
        price: '$349',
        specs: ['6.67" AMOLED Display', 'Snapdragon 7s Gen 2', '256GB Storage', '200MP Camera'],
        icon: '📱'
    },
    {
        brand: 'xiaomi',
        name: 'Poco F5 Pro',
        price: '$449',
        specs: ['6.67" AMOLED Display', 'Snapdragon 8+ Gen 1', '256GB Storage', '64MP Camera'],
        icon: '📱'
    },
    {
        brand: 'xiaomi',
        name: 'Redmi 12',
        price: '$199',
        specs: ['6.79" Display', 'Helio G88', '128GB Storage', '50MP Camera'],
        icon: '📱'
    }
];

// Function to create mobile card HTML
function createMobileCard(mobile) {
    return `
        <div class="mobile-card" data-brand="${mobile.brand}">
            <div class="mobile-image">${mobile.icon}</div>
            <div class="mobile-info">
                <div class="mobile-brand">${mobile.brand}</div>
                <h3 class="mobile-name">${mobile.name}</h3>
                <ul class="mobile-specs">
                    ${mobile.specs.map(spec => `<li>✓ ${spec}</li>`).join('')}
                </ul>
                <div class="mobile-price">${mobile.price}</div>
                <div class="mobile-actions">
                    <button class="btn btn-primary" onclick="buyNow('${mobile.name}')">Buy Now</button>
                    <button class="btn btn-secondary" onclick="viewDetails('${mobile.name}')">Details</button>
                </div>
            </div>
        </div>
    `;
}

// Function to display mobiles
function displayMobiles(filter = 'all') {
    const mobileGrid = document.getElementById('mobileGrid');
    const filteredMobiles = filter === 'all' 
        ? mobilePhones 
        : mobilePhones.filter(mobile => mobile.brand === filter);
    
    mobileGrid.innerHTML = filteredMobiles.map(mobile => createMobileCard(mobile)).join('');
}

// Function to handle filter buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Filter mobiles
            const brand = button.getAttribute('data-brand');
            displayMobiles(brand);
        });
    });
}

// Function to handle buy now
function buyNow(mobileName) {
    const mobile = mobilePhones.find(m => m.name === mobileName);
    if (mobile) {
        // Set the selected model in the form
        document.getElementById('selectedModel').value = `${mobile.name} - ${mobile.price}`;
        
        // Show the modal
        const modal = document.getElementById('buyModal');
        modal.classList.add('show');
        
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    }
}

// Function to view details
function viewDetails(mobileName) {
    const mobile = mobilePhones.find(m => m.name === mobileName);
    if (mobile) {
        alert(`${mobile.name}\n\nPrice: ${mobile.price}\n\nSpecifications:\n${mobile.specs.join('\n')}\n\nContact us for more information!`);
    }
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
            }
        });
    });
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you shortly.');
    this.reset();
});

// Modal functionality
const modal = document.getElementById('buyModal');
const closeModal = document.querySelector('.close-modal');

// Close modal when clicking X
closeModal.addEventListener('click', function() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Handle buy form submission
document.getElementById('buyForm').addEventListener('submit', function(e) {
    // Let the form submit naturally to Web3Forms
    // Show a loading message
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Note: Web3Forms will handle the actual submission
    // The form will redirect to the success page
});

// Scroll animations
function revealOnScroll() {
    const elements = document.querySelectorAll('.mobile-card, .service-card, .stat');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Add active state to navigation on scroll
function updateNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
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
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    displayMobiles();
    setupFilters();
    setupSmoothScroll();
    revealOnScroll();
    updateNavOnScroll();
    
    console.log('5G Mobile Store - Website Loaded Successfully!');
    console.log(`Total Mobile Models: ${mobilePhones.length}`);
});

// Add some dynamic pricing updates (simulate real-time pricing)
setInterval(() => {
    const priceElements = document.querySelectorAll('.mobile-price');
    priceElements.forEach(element => {
        element.style.transform = 'scale(1.05)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
    });
}, 30000); // Every 30 seconds
