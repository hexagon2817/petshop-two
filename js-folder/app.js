  const toggler = document.querySelector('.no-border-toggle');
  const openIcon = toggler.querySelector('.toggler-open');
  const closeIcon = toggler.querySelector('.toggler-close');

  toggler.addEventListener('click', () => {
    const isOpen = toggler.getAttribute('aria-expanded') === "true";

    if (isOpen) {
      openIcon.classList.add("d-none");
      closeIcon.classList.remove("d-none");
    } else {
      openIcon.classList.remove("d-none");
      closeIcon.classList.add("d-none");
    }
  });














// Handle active nav link change
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {

    // Ignore dropdown toggle—it should not get "active"
    if (this.classList.contains('dropdown-toggle')) return;

    // Remove active from all nav links
    document.querySelectorAll('.nav-link').forEach(item => {
      item.classList.remove('active');
    });

    // Add active to the clicked one
    this.classList.add('active');

    // Prevent navigation for demo
    // e.preventDefault();

    // Update first content section title (demo effect)
    const page = this.getAttribute('data-page');
    const title = document.querySelector('.content-section h2');

    if (page && title) {
      const pageNames = {
        home: "Home",
        food: "Pet Food",
        toys: "Toys & Accessories",
        grooming: "Grooming Services",
        services: "Our Services",
        contact: "Contact Us"
      };
      title.textContent = `You clicked: ${pageNames[page] || page}`;
    }
  });
});

// Navbar scroll animation (shrink on scroll)
window.addEventListener('scroll', 
(() => {
  const navbar = document.querySelector('.pet-navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 50; // px

  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled-glass');
    } else {
      navbar.classList.remove('scrolled-glass');
    }
  };

  // Init state + listen
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}));














// Pet Service Section

// Animate service cards with delay
setTimeout(() => {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index);
    });
}, 500);

// Interactive pet selection functionality
const petOptions = document.querySelectorAll('.pet-option');
const petDetails = document.querySelectorAll('.pet-details');

petOptions.forEach(option => {
    option.addEventListener('click', function() {
        const petType = this.getAttribute('data-pet');
        
        // Remove active class from all options
        petOptions.forEach(opt => opt.classList.remove('active'));
        
        // Add active class to clicked option
        this.classList.add('active');
        
        // Hide all pet details
        petDetails.forEach(detail => detail.classList.remove('active'));
        
        // Show selected pet details
        const selectedDetail = document.getElementById(`${petType}-details`);
        if (selectedDetail) {
            selectedDetail.classList.add('active');
        }
    });
});

// Add interactive hover effect to service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'scale(1.25) rotate(15deg)';
        
        // Add floating effect
        this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = '';
        
        // Reset shadow
        this.style.boxShadow = '';
    });
    
    // Add click effect
    card.addEventListener('click', function(e) {
        if (!e.target.closest('.service-btn')) {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
            
            const service = this.getAttribute('data-service');
            alert(`You selected ${service} service! Click the "Learn More" button for details.`);
        }
    });
});

// Create floating particles
function createParticles() {
    const servicesSection = document.querySelector('.services-section');
    const colors = ['#4a90e2', '#f8b400', '#7ed321', '#ff6b8b', '#9b59b6'];
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 20 + 5;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.backgroundColor = color;
        particle.style.opacity = Math.random() * 0.2 + 0.05;
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
        
        servicesSection.appendChild(particle);
    }
}

// Animate elements on scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                if (entry.target.classList.contains('service-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);
    
    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe pet selection section
    document.querySelectorAll('.pet-selection').forEach(section => {
        observer.observe(section);
    });
}

// Add CSS for particle float animation (kept as in original — injects style into head)
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); }
        33% { transform: translateY(-20px) translateX(10px); }
        66% { transform: translateY(10px) translateX(-10px); }
    }
    
    .service-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease;
    }
    
    .service-card.animated {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Initialize (call after DOM ready)
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    animateOnScroll();
});


























document.addEventListener('DOMContentLoaded', function() {
    initializeAdoptionGallery();
    initializeCounters();
    initializeScrollAnimations();
});

/* -------------------------
   FILTERING PET CARDS
-------------------------- */
function initializeAdoptionGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const petCards = document.querySelectorAll('.pet-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active from all
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active to clicked
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            petCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.classList.add('visible');
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.6s forwards';
                } else {
                    card.classList.remove('visible');
                    card.style.display = 'none';
                }
            });

            // Button click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    /* -------------------------
       ADOPT BUTTON
    -------------------------- */
    const adoptButtons = document.querySelectorAll('.adopt-btn:not([disabled])');
    adoptButtons.forEach(button => {
        button.addEventListener('click', function() {
            const petName = this.getAttribute('data-pet');

            // Create modal
            const modal = document.createElement('div');
            modal.innerHTML = `
                <div style="
                    position: fixed; top:0; left:0; width:100%; height:100%;
                    background: rgba(0,0,0,0.5); display:flex;
                    justify-content:center; align-items:center; z-index:9999;">
                    <div style="
                        background:white; padding:30px; border-radius:20px;
                        max-width:450px; text-align:center;">
                        <i class="fas fa-heart" style="font-size:3rem; color:#ff6b8b;"></i>
                        <h3 style="margin:15px 0;">Adopt ${petName}!</h3>
                        <p style="color:#666;">
                            Thank you for choosing to adopt ${petName}! Our team will contact you shortly.
                        </p>
                        <button id="closeModal" style="
                            background: linear-gradient(45deg, #4a90e2, #9b59b6);
                            color:white; border:none; padding:12px 30px;
                            border-radius:50px; cursor:pointer; font-weight:600;">
                            Wonderful! <i class="fas fa-check"></i>
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Close modal and update button
            document.getElementById('closeModal').addEventListener('click', () => {
                document.body.removeChild(modal);

                button.innerHTML = '<i class="fas fa-check"></i> Adoption Started';
                button.disabled = true;
                button.style.opacity = '0.7';

                createConfetti();
            });

            // Click outside closes modal
            modal.addEventListener('click', e => {
                if (e.target === modal) document.body.removeChild(modal);
            });
        });
    });
}

/* -------------------------
   COUNTERS (Statistics)
-------------------------- */
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                let value = 0;

                const update = () => {
                    const increment = Math.ceil(target / speed);

                    if (value < target) {
                        value += increment;
                        if (value > target) value = target;
                        counter.innerText = value;
                        setTimeout(update, 10);
                    }
                };

                update();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

/* -------------------------
   SCROLL ANIMATIONS
-------------------------- */
function initializeScrollAnimations() {
    const elements = document.querySelectorAll('.pet-card, .stat-box');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    elements.forEach(el => observer.observe(el));
}

/* -------------------------
   CONFETTI EFFECT
-------------------------- */
function createConfetti() {
    const colors = ['#4a90e2', '#f8b400', '#7ed321', '#ff6b8b', '#9b59b6'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.top = '-20px';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';

        document.body.appendChild(confetti);

        const animation = confetti.animate([
            { transform: 'translateY(0)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
        });

        animation.onfinish = () => confetti.remove();
    }
}















// Footer 

// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Newsletter Submit
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const input = this.querySelector(".newsletter-input");
    const btn = this.querySelector(".newsletter-btn");
    let oldText = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-check"></i> Thank You!';
    btn.style.background = "linear-gradient(45deg, #7ed321, #4CAF50)";

    setTimeout(() => {
        btn.innerHTML = oldText;
        btn.style.background = "";
        input.value = "";
    }, 3000);
});

