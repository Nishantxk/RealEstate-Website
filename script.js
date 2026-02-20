/* ============================================
   JAY GROUP – Premium Animations & Interactions
   GSAP + Stop-Motion Effects
   ============================================ */

// ── PRELOADER ──
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('loaded');
        initAnimations();
    }, 2200);
});

// ── MOBILE NAVIGATION ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('mobile-open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('mobile-open');
    });
});

// ── STICKY HEADER ──
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ── ACTIVE NAV LINK HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
});

// ── HERO SLIDESHOW (Stop-Motion Style) ──
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const counterEl = document.querySelector('.current-slide');
    let current = 0;
    const total = slides.length;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            // Stop-motion: use stepped opacity transition
            slide.style.transition = 'opacity 0.12s steps(3), transform 7s ease-out';
        });

        slides[index].classList.add('active');

        if (counterEl) {
            counterEl.textContent = String(index + 1).padStart(2, '0');
        }
    }

    setInterval(() => {
        current = (current + 1) % total;
        showSlide(current);
    }, 5500);
}

// ── MAIN ANIMATION INITIALIZER ──
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    initHeroAnimations();
    initHeroSlider();
    initStopMotionReveals();
    initCounterAnimation();
    initGalleryFilter();
    initContactForm();
    initSmoothScroll();
}

// ── HERO ANIMATIONS ──
function initHeroAnimations() {
    const tl = gsap.timeline({ delay: 0.3 });

    // Title words – stop-motion staggered reveal
    tl.to('.title-word', {
        y: 0,
        duration: 0.8,
        ease: 'steps(6)',
        stagger: 0.2,
    })
    .to('.hero-gold-line', {
        scaleX: 1,
        duration: 0.5,
        ease: 'steps(5)',
    }, '-=0.3')
    .to('.hero-tag', {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'steps(4)',
    }, '-=0.4')
    .to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'steps(4)',
    }, '-=0.2')
    .from('.hero-buttons .btn', {
        opacity: 0,
        y: 30,
        duration: 0.4,
        ease: 'steps(4)',
        stagger: 0.15,
    }, '-=0.1')
    .from('.hero-scroll-indicator', {
        opacity: 0,
        y: 20,
        duration: 0.4,
        ease: 'power2.out',
    }, '-=0.2')
    .from('.hero-slide-counter', {
        opacity: 0,
        x: 20,
        duration: 0.4,
        ease: 'power2.out',
    }, '-=0.3');
}

// ── STOP-MOTION SCROLL REVEALS ──
function initStopMotionReveals() {
    // Section tags and titles
    gsap.utils.toArray('.section-tag').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none',
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'steps(5)',
        });
    });

    gsap.utils.toArray('.section-title').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none',
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'steps(6)',
        });
    });

    // Gold dividers
    gsap.utils.toArray('.gold-divider').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
            },
            scaleX: 0,
            duration: 0.6,
            ease: 'steps(5)',
        });
    });

    // About image
    gsap.utils.toArray('.about-image').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
            },
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'steps(6)',
        });
    });

    // About text
    gsap.utils.toArray('.about-text').forEach((el, i) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.15,
            ease: 'steps(5)',
        });
    });

    // Project cards – staggered stop-motion
    const projectCards = gsap.utils.toArray('.project-card');
    projectCards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.12,
            ease: 'steps(6)',
            onStart: () => {
                // Add micro-jitter on entrance
                card.style.animation = 'stopMotionJitter 0.15s ease 2';
            },
            onComplete: () => {
                card.style.animation = '';
            }
        });
    });

    // Service cards – sliding entrance
    const serviceCards = gsap.utils.toArray('.service-card');
    serviceCards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'steps(5)',
        });
        // Start off-position
        gsap.set(card, { opacity: 0, y: 40, x: i % 2 === 0 ? -20 : 20 });
    });

    // Reason cards – frame-step effect
    const reasonCards = gsap.utils.toArray('.reason-card');
    reasonCards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: i * 0.08,
            ease: 'steps(5)',
            onStart: () => {
                card.style.animation = 'stopMotionJitter 0.12s ease 2';
            },
            onComplete: () => {
                card.style.animation = '';
            }
        });
        gsap.set(card, { opacity: 0, y: 30, scale: 0.97 });
    });

    // Gallery items – stop-motion stagger
    const galleryItems = gsap.utils.toArray('.gallery-item');
    galleryItems.forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
            },
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay: i * 0.08,
            ease: 'steps(4)',
        });
    });

    // Contact cards
    const contactCards = gsap.utils.toArray('.contact-card');
    contactCards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'steps(5)',
        });
    });

    // Contact form wrapper
    gsap.utils.toArray('.contact-form-wrapper').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'steps(6)',
        });
    });

    // Map
    gsap.utils.toArray('.map-wrapper').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'steps(5)',
        });
    });

    // Counter items
    const counterItems = gsap.utils.toArray('.counter-item');
    counterItems.forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 88%',
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.12,
            ease: 'steps(5)',
            onStart: () => {
                item.style.animation = 'counterStep 0.3s steps(4) forwards';
            }
        });
    });

    // Gallery filters
    gsap.utils.toArray('.gallery-filters').forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'steps(5)',
        });
    });
}

// ── COUNTER ANIMATION (Stop-Motion Style) ──
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let hasAnimated = false;

        ScrollTrigger.create({
            trigger: counter,
            start: 'top 85%',
            onEnter: () => {
                if (hasAnimated) return;
                hasAnimated = true;
                animateCounter(counter, target);
            },
        });
    });
}

function animateCounter(el, target) {
    const duration = 2000;
    const steps = 20; // Stop-motion: use discrete steps
    const stepDuration = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        // Ease-out with stepped feel
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(easedProgress * target);

        el.textContent = currentVal.toLocaleString();

        // Add a subtle jitter every few steps
        if (currentStep % 4 === 0) {
            el.style.transform = `translateY(${Math.random() * 2 - 1}px)`;
            setTimeout(() => {
                el.style.transform = 'translateY(0)';
            }, 50);
        }

        if (currentStep >= steps) {
            clearInterval(interval);
            el.textContent = target.toLocaleString();
            el.style.transform = 'translateY(0)';
        }
    }, stepDuration);
}

// ── GALLERY FILTER ──
function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach((item, i) => {
                const category = item.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    // Stop-motion reveal
                    item.classList.remove('hidden');
                    gsap.to(item, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.3,
                        delay: i * 0.06,
                        ease: 'steps(4)',
                    });
                } else {
                    gsap.to(item, {
                        opacity: 0,
                        scale: 0.95,
                        duration: 0.2,
                        ease: 'steps(3)',
                        onComplete: () => {
                            item.classList.add('hidden');
                        }
                    });
                }
            });
        });
    });
}

// ── CONTACT FORM ──
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
            btn.style.background = '#4CAF50';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 2500);
        }, 1500);
    });
}

// ── SMOOTH SCROLL ──
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    });
}

// ── PARALLAX ON HERO (subtle zoom) ──
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const scrolled = window.scrollY;

    if (scrolled < window.innerHeight) {
        const activeSlide = hero.querySelector('.hero-slide.active');
        if (activeSlide) {
            const scale = 1 + scrolled * 0.0003;
            activeSlide.style.transform = `scale(${scale})`;
        }

        // Fade hero content on scroll
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = 1 - scrolled / (window.innerHeight * 0.7);
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});
