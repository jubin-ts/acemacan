/* ============================================
   ACEMACAN — Interactive Scripts
   World-Class Animations & Interactions
   ============================================ */

(function () {
    'use strict';

    /* ---- Preloader ---- */
    const preloader = document.getElementById('preloader');
    const preloaderCounter = document.querySelector('.preloader-counter');
    const preloaderLine = document.querySelector('.preloader-line');

    let count = 0;
    const preloaderDuration = 2000;
    const startTime = Date.now();

    document.body.classList.add('loading');

    function updatePreloader() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / preloaderDuration, 1);

        // Eased progress
        const eased = 1 - Math.pow(1 - progress, 3);
        count = Math.round(eased * 100);

        if (preloaderCounter) {
            preloaderCounter.textContent = count;
        }
        if (preloaderLine) {
            preloaderLine.style.setProperty('--progress', count + '%');
            const afterEl = preloaderLine.querySelector('::after') || preloaderLine;
            preloaderLine.style.cssText = '';
        }

        // Update the pseudo-element width via CSS custom property
        if (preloaderLine) {
            preloaderLine.style.setProperty('--w', count + '%');
        }

        if (progress < 1) {
            requestAnimationFrame(updatePreloader);
        } else {
            setTimeout(function () {
                if (preloader) {
                    preloader.classList.add('hidden');
                }
                document.body.classList.remove('loading');
                initRevealAnimations();
                animateHeroElements();
            }, 300);
        }
    }

    // Add dynamic style for preloader line
    const style = document.createElement('style');
    style.textContent = '.preloader-line::after { width: var(--w, 0%) !important; }';
    document.head.appendChild(style);

    requestAnimationFrame(updatePreloader);

    /* ---- Custom Cursor ---- */
    const cursor = document.getElementById('cursor');
    if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const cursorDot = cursor.querySelector('.cursor-dot');
        const cursorOutline = cursor.querySelector('.cursor-outline');
        let mouseX = 0;
        let mouseY = 0;
        let dotX = 0;
        let dotY = 0;
        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            // Dot follows instantly
            dotX += (mouseX - dotX) * 0.5;
            dotY += (mouseY - dotY) * 0.5;

            // Outline follows with lag
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            if (cursorDot) {
                cursorDot.style.transform = 'translate(' + dotX + 'px, ' + dotY + 'px)';
            }
            if (cursorOutline) {
                cursorOutline.style.transform = 'translate(' + outlineX + 'px, ' + outlineY + 'px)';
            }

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Hover effect on interactive elements
        var hoverTargets = document.querySelectorAll('a, button, .work-card, .service-item, .process-step');
        hoverTargets.forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', function () {
                cursor.classList.remove('hover');
            });
        });
    }

    /* ---- Navigation ---- */
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    let lastScroll = 0;

    // Scroll behavior
    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;

        if (nav) {
            if (scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }

        lastScroll = scrollY;
    });

    // Mobile menu toggle
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function () {
            menuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu on link click
        var mobileLinks = mobileMenu.querySelectorAll('.mobile-menu-link');
        mobileLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ---- Hero Particles ---- */
    var heroParticles = document.getElementById('heroParticles');
    if (heroParticles) {
        for (var i = 0; i < 30; i++) {
            var particle = document.createElement('div');
            particle.className = 'hero-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (4 + Math.random() * 4) + 's';

            var colors = ['#c8ff00', '#00d4ff', '#ff6b35', '#7b61ff'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.width = (2 + Math.random() * 3) + 'px';
            particle.style.height = particle.style.width;

            heroParticles.appendChild(particle);
        }
    }

    /* ---- Reveal on Scroll ---- */
    function initRevealAnimations() {
        var reveals = document.querySelectorAll('.reveal-up');

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    // Stagger child animations
                    var delay = 0;
                    var parent = entry.target.closest('.about-features, .process-steps, .team-grid, .work-grid, .hero-stats');

                    if (parent) {
                        var siblings = parent.querySelectorAll('.reveal-up');
                        var index = Array.prototype.indexOf.call(siblings, entry.target);
                        delay = index * 100;
                    }

                    setTimeout(function () {
                        entry.target.classList.add('revealed');
                    }, delay);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ---- Hero Animations ---- */
    function animateHeroElements() {
        var heroElements = document.querySelectorAll('.hero .reveal-up');
        heroElements.forEach(function (el, i) {
            setTimeout(function () {
                el.classList.add('revealed');
            }, 200 + i * 150);
        });
    }

    /* ---- Counter Animation ---- */
    function animateCounters() {
        var counters = document.querySelectorAll('[data-count]');
        var counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var target = parseInt(entry.target.getAttribute('data-count'), 10);
                    var current = 0;
                    var duration = 2000;
                    var startTime = Date.now();

                    function updateCounter() {
                        var elapsed = Date.now() - startTime;
                        var progress = Math.min(elapsed / duration, 1);
                        var eased = 1 - Math.pow(1 - progress, 4);
                        current = Math.round(eased * target);
                        entry.target.textContent = current;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        }
                    }

                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    }

    animateCounters();

    /* ---- Testimonial Slider ---- */
    var testimonialCards = document.querySelectorAll('.testimonial-card');
    var testimonialDots = document.querySelectorAll('.testimonial-dot');
    var prevBtn = document.getElementById('prevTestimonial');
    var nextBtn = document.getElementById('nextTestimonial');
    var currentSlide = 0;

    function showSlide(index) {
        if (testimonialCards.length === 0) return;

        // Wrap around
        if (index >= testimonialCards.length) index = 0;
        if (index < 0) index = testimonialCards.length - 1;

        testimonialCards.forEach(function (card) {
            card.classList.remove('active');
        });
        testimonialDots.forEach(function (dot) {
            dot.classList.remove('active');
        });

        testimonialCards[index].classList.add('active');
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add('active');
        }

        currentSlide = index;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            showSlide(currentSlide + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            showSlide(currentSlide - 1);
        });
    }

    testimonialDots.forEach(function (dot, i) {
        dot.addEventListener('click', function () {
            showSlide(i);
        });
    });

    // Auto-advance testimonials
    setInterval(function () {
        showSlide(currentSlide + 1);
    }, 6000);

    /* ---- Contact Form ---- */
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var btn = contactForm.querySelector('.btn');
            var originalHTML = btn.innerHTML;

            btn.innerHTML = '<span>Message Sent! ✓</span>';
            btn.style.background = '#00d4ff';

            setTimeout(function () {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

    /* ---- Parallax Effect ---- */
    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;

        // Subtle parallax on hero elements
        var heroContent = document.querySelector('.hero-content');
        if (heroContent && scrollY < window.innerHeight) {
            heroContent.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
            heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
        }

        // Grid parallax
        var heroGrid = document.querySelector('.hero-grid');
        if (heroGrid) {
            heroGrid.style.transform = 'translateY(' + (scrollY * 0.05) + 'px)';
        }
    });

    /* ---- Magnetic Effect on Buttons ---- */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.btn').forEach(function (btn) {
            btn.addEventListener('mousemove', function (e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
            });

            btn.addEventListener('mouseleave', function () {
                btn.style.transform = '';
            });
        });
    }

    /* ---- Service Item Hover Gradient ---- */
    document.querySelectorAll('.service-item').forEach(function (item) {
        item.addEventListener('mousemove', function (e) {
            var rect = item.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            item.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(200, 255, 0, 0.03) 0%, transparent 60%)';
        });

        item.addEventListener('mouseleave', function () {
            item.style.background = '';
        });
    });

    /* ---- Work Card Tilt Effect ---- */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.work-card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = (e.clientX - rect.left) / rect.width;
                var y = (e.clientY - rect.top) / rect.height;
                var rotateX = (0.5 - y) * 8;
                var rotateY = (x - 0.5) * 8;
                card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }

    /* ---- Active Nav Link Highlight ---- */
    var sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY + 200;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-link').forEach(function (link) {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + id) {
                        link.style.color = 'var(--color-text)';
                    }
                });
            }
        });
    });

    /* ---- Text Typing Effect for Hero Badge ---- */
    var badge = document.querySelector('.hero-badge');
    if (badge) {
        badge.style.opacity = '0';
        setTimeout(function () {
            badge.style.transition = 'opacity 0.8s ease';
            badge.style.opacity = '1';
        }, 2500);
    }

})();
