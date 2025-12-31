// Hotel Data
const hotels = {
    1: {
        name: 'Grand Salem Palace',
        location: 'Cherry Road, Salem',
        basePrice: 4999,
        category: 'luxury',
        images: [
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
            'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'
        ]
    },
    2: {
        name: 'Salem Heritage Manor',
        location: 'Fort Main Road, Salem',
        basePrice: 3499,
        category: 'heritage',
        images: [
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
            'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
            'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&q=80'
        ]
    },
    3: {
        name: 'Salem Business Hub',
        location: 'Omalur Main Road, Salem',
        basePrice: 2999,
        category: 'business',
        images: [
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
            'https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80'
        ]
    },
    4: {
        name: 'Royal Residency Salem',
        location: 'Saradha College Road, Salem',
        basePrice: 5999,
        category: 'luxury',
        images: [
            'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80',
            'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'
        ]
    },
    5: {
        name: 'Metro Inn Salem',
        location: 'Junction Main Road, Salem',
        basePrice: 2499,
        category: 'business',
        images: [
            'https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80',
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
            'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=800&q=80'
        ]
    },
    6: {
        name: 'Yercaud Hills Resort',
        location: 'Yercaud Hills, Salem District',
        basePrice: 3999,
        category: 'heritage',
        images: [
            'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
            'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80'
        ]
    }
};

// Room prices
const roomPrices = {
    standard: 2000,
    deluxe: 3500,
    suite: 6000
};

// Service prices
const servicePrices = {
    airport: 1000,
    breakfast: 500,
    spa: 2500,
    tour: 3000
};

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeParallax();
    initializeParticles();
    initializeHotelSwipers();
    initializeTestimonialSwiper();
    initializeFilters();
    initializeDateInputs();
    initializeBookingForm();
    initializeScrollAnimations();
    initializeStatisticsCounter();

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
        }
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            // Toggle icon
            darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        });
        // Set initial icon
        darkModeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    }

    // Apply glass modal class to booking modal content
    const bookingModalContent = document.querySelector('#bookingModal .modal-content');
    if (bookingModalContent) {
        bookingModalContent.classList.add('glass-modal');
    }
});


// Navigation
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });

                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navLinksContainer = document.querySelector('.nav-links');
            navLinksContainer.classList.toggle('active');
        });
    }
}

// Parallax Effect
function initializeParallax() {
    const parallaxBg = document.querySelector('.hero-parallax-bg');

    if (!parallaxBg) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        parallaxBg.style.transform = `translate3d(0, ${rate}px, 0) scale(1.1)`;
    });
}

// Particles Animation
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');

    if (!particlesContainer) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize Hotel Swipers
function initializeHotelSwipers() {
    const hotelSwipers = document.querySelectorAll('.hotel-swiper');

    hotelSwipers.forEach(swiper => {
        new Swiper(swiper, {
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: swiper.querySelector('.swiper-pagination'),
                clickable: true,
            },
            navigation: {
                nextEl: swiper.querySelector('.swiper-button-next'),
                prevEl: swiper.querySelector('.swiper-button-prev'),
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
        });
    });
}

// Initialize Testimonial Swiper
function initializeTestimonialSwiper() {
    const testimonialSwiper = document.querySelector('.testimonials-swiper');

    if (!testimonialSwiper) return;

    new Swiper(testimonialSwiper, {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.testimonials-swiper .swiper-pagination',
            clickable: true,
        },
        slidesPerView: 1,
        spaceBetween: 30,
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
}

// Filters
function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const hotelCards = document.querySelectorAll('.hotel-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter hotels with animation
            hotelCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 100);
                } else {
                    card.classList.remove('visible');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe hotel cards
    document.querySelectorAll('.hotel-card').forEach(card => {
        observer.observe(card);
    });

    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });

    // Observe gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// Statistics Counter Animation
function initializeStatisticsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach(stat => {
                    animateCounter(stat);
                });
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    const isDecimal = target % 1 !== 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current).toLocaleString('en-IN');
        }
    }, 16);
}

// Date inputs
function initializeDateInputs() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };

    // Set minimum dates
    const checkinInputs = document.querySelectorAll('#checkinDate, #modalCheckin');
    const checkoutInputs = document.querySelectorAll('#checkoutDate, #modalCheckout');

    checkinInputs.forEach(input => {
        input.min = formatDate(today);
        input.value = formatDate(today);
    });

    checkoutInputs.forEach(input => {
        input.min = formatDate(tomorrow);
        input.value = formatDate(tomorrow);
    });

    // Sync dates between hero and modal
    const heroCheckin = document.getElementById('checkinDate');
    const heroCheckout = document.getElementById('checkoutDate');

    if (heroCheckin) {
        heroCheckin.addEventListener('change', (e) => {
            const modalCheckin = document.getElementById('modalCheckin');
            if (modalCheckin) {
                modalCheckin.value = e.target.value;
                updateCheckoutMin();
            }
        });
    }

    if (heroCheckout) {
        heroCheckout.addEventListener('change', (e) => {
            const modalCheckout = document.getElementById('modalCheckout');
            if (modalCheckout) {
                modalCheckout.value = e.target.value;
            }
        });
    }
}

function updateCheckoutMin() {
    const checkinDate = new Date(document.getElementById('modalCheckin').value);
    const nextDay = new Date(checkinDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const checkoutInput = document.getElementById('modalCheckout');
    checkoutInput.min = nextDay.toISOString().split('T')[0];

    // Update if current checkout is before new minimum
    if (new Date(checkoutInput.value) <= checkinDate) {
        checkoutInput.value = nextDay.toISOString().split('T')[0];
    }

    calculateNights();
}

function calculateNights() {
    const checkinInput = document.getElementById('modalCheckin');
    const checkoutInput = document.getElementById('modalCheckout');

    if (!checkinInput || !checkoutInput || !checkinInput.value || !checkoutInput.value) {
        return 1; // Default to 1 night if dates not set
    }

    const checkin = new Date(checkinInput.value);
    const checkout = new Date(checkoutInput.value);

    const diffTime = Math.abs(checkout - checkin);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const nightsDisplay = document.getElementById('nightsDisplay');
    if (nightsDisplay) {
        if (diffDays > 0) {
            nightsDisplay.textContent = `${diffDays} night${diffDays > 1 ? 's' : ''}`;
            nightsDisplay.style.display = 'block';
        } else {
            nightsDisplay.textContent = '1 night';
            nightsDisplay.style.display = 'block';
        }
    }

    // Don't call updateBookingSummary here - it will be called separately
    return diffDays > 0 ? diffDays : 1; // Always return at least 1 night
}

// Booking Modal
function openBookingModal(hotelId) {
    const modal = document.getElementById('bookingModal');
    const hotel = hotels[hotelId];

    // Update hotel info
    const hotelInfo = document.getElementById('selectedHotelInfo');
    hotelInfo.innerHTML = `
        <strong>${hotel.name}</strong><br>
        <span style="color: var(--gray);">${hotel.location}</span>
    `;

    // Update hotel image
    const hotelImage = document.getElementById('selectedHotelImage');
    hotelImage.innerHTML = `<img src="${hotel.images[0]}" alt="${hotel.name}">`;

    // Store hotel ID
    modal.setAttribute('data-hotel-id', hotelId);

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Calculate initial values
    calculateNights();
    updateBookingSummary();
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Quick View Modal
function openQuickView(hotelId) {
    const modal = document.getElementById('quickViewModal');
    const hotel = hotels[hotelId];
    const gallery = document.getElementById('quickViewGallery');

    // Clear and populate gallery
    gallery.innerHTML = '';
    hotel.images.forEach(image => {
        const img = document.createElement('img');
        img.src = image;
        img.alt = hotel.name;
        gallery.appendChild(img);
    });

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
document.getElementById('bookingModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') {
        closeBookingModal();
    }
});

document.getElementById('quickViewModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'quickViewModal') {
        closeQuickView();
    }
});

// Booking form
function initializeBookingForm() {
    const form = document.getElementById('bookingForm');
    const modalCheckin = document.getElementById('modalCheckin');
    const modalCheckout = document.getElementById('modalCheckout');
    const roomTypes = document.querySelectorAll('input[name="roomType"]');
    const serviceCheckboxes = document.querySelectorAll('.service-checkbox input[type="checkbox"]');

    // Update summary on date change
    if (modalCheckin) {
        modalCheckin.addEventListener('change', () => {
            updateCheckoutMin();
            calculateNights();
            updateBookingSummary();
        });
    }

    if (modalCheckout) {
        modalCheckout.addEventListener('change', () => {
            calculateNights();
            updateBookingSummary();
        });
    }

    // Update summary on room type change
    roomTypes.forEach(radio => {
        radio.addEventListener('change', updateBookingSummary);
    });

    // Update summary on service change
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateBookingSummary);
    });

    // Form submission - handled by payment-integration.js
    if (form) {
        form.addEventListener('submit', handleBookingSubmit);
    }
}

function updateBookingSummary() {
    const modal = document.getElementById('bookingModal');
    const hotelId = modal?.getAttribute('data-hotel-id');

    if (!hotelId) {
        console.log('No hotel ID found');
        return;
    }

    const nights = calculateNights();
    console.log('Nights:', nights);

    // Get selected room type
    const selectedRoom = document.querySelector('input[name="roomType"]:checked');
    const roomType = selectedRoom ? selectedRoom.value : 'standard';
    const roomRate = roomPrices[roomType] || 2000; // Default to 2000 if not found

    console.log('Room type:', roomType, 'Rate:', roomRate);

    // Calculate room charges
    const roomCharges = roomRate * nights;

    // Calculate service charges
    let serviceCharges = 0;
    const selectedServices = document.querySelectorAll('.service-checkbox input[type="checkbox"]:checked');

    selectedServices.forEach(service => {
        const serviceType = service.value;
        if (serviceType === 'breakfast') {
            serviceCharges += (servicePrices[serviceType] || 500) * nights;
        } else {
            serviceCharges += (servicePrices[serviceType] || 0);
        }
    });

    // Calculate taxes
    const subtotal = roomCharges + serviceCharges;
    const taxes = Math.round(subtotal * 0.12);

    // Calculate total
    const total = subtotal + taxes;

    console.log('Charges - Room:', roomCharges, 'Services:', serviceCharges, 'Taxes:', taxes, 'Total:', total);

    // Update display
    const roomChargesEl = document.getElementById('roomCharges');
    const serviceChargesEl = document.getElementById('serviceCharges');
    const taxesEl = document.getElementById('taxes');
    const totalAmountEl = document.getElementById('totalAmount');

    if (roomChargesEl) roomChargesEl.textContent = `₹${roomCharges.toLocaleString('en-IN')}`;
    if (serviceChargesEl) serviceChargesEl.textContent = `₹${serviceCharges.toLocaleString('en-IN')}`;
    if (taxesEl) taxesEl.textContent = `₹${taxes.toLocaleString('en-IN')}`;
    if (totalAmountEl) totalAmountEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Search functionality
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const hotelsSection = document.getElementById('hotels');
        if (hotelsSection) {
            hotelsSection.scrollIntoView({ behavior: 'smooth' });

            // Highlight search results
            setTimeout(() => {
                const hotelCards = document.querySelectorAll('.hotel-card');
                hotelCards.forEach(card => {
                    card.style.animation = 'pulse 0.5s ease';
                    setTimeout(() => {
                        card.style.animation = '';
                    }, 500);
                });
            }, 500);
        }
    });
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

// Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
