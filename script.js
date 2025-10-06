<script>
// Initialize Feather Icons
document.addEventListener('DOMContentLoaded', function() {
    feather.replace();
    
    // Initialize Vanta.js Globe
    if (typeof VANTA !== 'undefined') {
        VANTA.GLOBE({
            el: "#vanta-globe",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x4f46e5,
            backgroundColor: 0x0,
            size: 0.8
        });
    }

    // Mobile menu functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            // Toggle menu icon
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                feather.icons.menu.replace();
            } else {
                feather.icons.x.replace();
            }
        });
    }

    // Close mobile menu when clicking on a link
    const mobileMenuLinks = document.querySelectorAll('#mobile-menu a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            feather.icons.menu.replace();
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form handling
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const destination = document.getElementById('destination').value;
            const package = document.getElementById('package').value;
            const travelDate = document.getElementById('travel-date').value;
            const guests = document.getElementById('guests').value;
            
            if (!destination || !package || !travelDate || !guests) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate booking process
            alert(`Booking submitted!\nDestination: ${destination}\nPackage: ${package}\nDate: ${travelDate}\nGuests: ${guests}`);
            bookingForm.reset();
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate contact form submission
            alert(`Message sent!\nWe'll get back to you soon.`);
            contactForm.reset();
        });
    }

    // Search functionality
    const searchButton = document.querySelector('.hero-section button');
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const destination = document.getElementById('destination-search').value;
            const date = document.getElementById('date').value;
            
            if (!destination) {
                alert('Please enter a destination');
                return;
            }
            
            alert(`Searching for trips to ${destination}${date ? ` on ${date}` : ''}`);
        });
    }

    // Destination explore buttons
    document.querySelectorAll('.destination-card button').forEach(button => {
        button.addEventListener('click', function() {
            const destination = this.closest('.destination-card').querySelector('h3').textContent;
            alert(`Exploring ${destination}`);
        });
    });

    // Package selection buttons
    document.querySelectorAll('.package-card button').forEach(button => {
        button.addEventListener('click', function() {
            const packageName = this.closest('.package-card').querySelector('h3').textContent;
            alert(`Selected ${packageName} package`);
        });
    });

    // Newsletter subscription
    const newsletterButton = document.querySelector('.bg-indigo-800');
    if (newsletterButton) {
        newsletterButton.addEventListener('click', function() {
            const emailInput = this.previousElementSibling;
            const email = emailInput.value;
            
            if (!email || !isValidEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            alert(`Thank you for subscribing with ${email}!`);
            emailInput.value = '';
        });
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.classList.add('bg-white', 'shadow-lg');
        } else {
            nav.classList.remove('bg-white', 'shadow-lg');
        }
    });
});

// Login Modal Functions
function openLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}

// Login form handling
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const loginMessage = document.getElementById('login-message');
            
            if (!email || !password) {
                showLoginMessage('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showLoginMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate login process
            showLoginMessage('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                closeLoginModal();
                loginForm.reset();
                loginMessage.classList.add('hidden');
            }, 2000);
        });
    }
    
    // Close modal when clicking outside
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }
});

function showLoginMessage(message, type) {
    const loginMessage = document.getElementById('login-message');
    loginMessage.textContent = message;
    loginMessage.className = 'mt-4 text-center';
    loginMessage.classList.add(type === 'error' ? 'text-red-600' : 'text-green-600');
    loginMessage.classList.remove('hidden');
}

// Date input validation - set min date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
});

// Add loading state to buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit' || this.classList.contains('bg-indigo-600')) {
                const originalText = this.textContent;
                this.textContent = 'Loading...';
                this.disabled = true;
                
                // Reset after 2 seconds
                setTimeout(() => {
                    this.textContent = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });
});
</script>