// ==================== LOADING SCREEN ====================
(function() {
    const loader = document.getElementById('loader');
    const loadingContainer = document.querySelector('.loading-container');
    const words = document.querySelectorAll('.loader-word');
    let index = 0;

    if (loader && words.length > 0) {
        document.body.classList.add('no-scroll');
        function showWord() {
            words.forEach(w => w.classList.remove('active'));
            if (index < words.length) {
                words[index].classList.add('active');
                index++;
                setTimeout(showWord, 400);
            } else {
                setTimeout(() => {
                    loader.classList.add('hidden');
                    document.body.classList.remove('no-scroll');
                    initAnimations();
                }, 300);
            }
        }
        setTimeout(showWord, 400);
    } else if (loadingContainer) {
        document.body.classList.add('no-scroll');
        const lh2 = loadingContainer.querySelector('h2');
        if (lh2) lh2.classList.add('active');
        setTimeout(() => {
            loadingContainer.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            loadingContainer.style.opacity = '0';
            loadingContainer.style.transform = 'scale(1.05)';
            setTimeout(() => {
                loadingContainer.style.display = 'none';
                document.body.classList.remove('no-scroll');
                initAnimations();
            }, 600);
        }, 1000);
    } else {
        initAnimations();
    }
})();

// ==================== GSAP ANIMATIONS ====================
function initAnimations() {
    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Once-in elements fade up
    gsap.utils.toArray('.once-in').forEach((el, i) => {
        gsap.fromTo(el,
            { opacity: 0, y: 50 },
            {
                opacity: 1, y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                delay: i * 0.05
            }
        );
    });

    // Once-in-secondary elements
    gsap.utils.toArray('.once-in-secondary').forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    });

    // Work list items stagger
    const workItems = document.querySelectorAll('.work-list li');
    if (workItems.length) {
        gsap.fromTo(workItems,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.work-list',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

    // Tile items stagger
    const tiles = document.querySelectorAll('.tile');
    if (tiles.length) {
        gsap.fromTo(tiles,
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.tiles-grid',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

    // Gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length) {
        gsap.fromTo(galleryItems,
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1, scale: 1,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.gallery',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

    // Footer reveal
    const footerTop = document.querySelector('.footer-top');
    if (footerTop) {
        gsap.fromTo(footerTop,
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: footerTop,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    }

    // Horizontal gallery parallax
    const galleryRow1 = document.querySelector('.gallery-row-1');
    const galleryRow2 = document.querySelector('.gallery-row-2');
    if (galleryRow1) {
        gsap.to(galleryRow1, {
            x: -100,
            ease: 'none',
            scrollTrigger: {
                trigger: '.gallery',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }
    if (galleryRow2) {
        gsap.to(galleryRow2, {
            x: 100,
            ease: 'none',
            scrollTrigger: {
                trigger: '.gallery',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // Hero name parallax
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        gsap.to(heroName, {
            x: -200,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // Profile photo parallax
    const heroPhoto = document.querySelector('.hero-photo-wrapper');
    if (heroPhoto) {
        gsap.to(heroPhoto, {
            y: 80,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // Intro text split lines animation
    const introH2 = document.querySelector('.intro-left h2');
    if (introH2) {
        gsap.fromTo(introH2,
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: introH2,
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }
}

// ==================== CUSTOM CURSOR ====================
(function() {
    const cursor = document.querySelector('.cursor');
    const cursorText = document.querySelector('.cursor-text');
    const cursorImage = document.querySelector('.cursor-project-image');
    let mx = 0, my = 0, cx = 0, cy = 0;
    let isHovering = false;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animate() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;

        if (cursor) {
            cursor.style.left = cx + 'px';
            cursor.style.top = cy + 'px';
        }
        if (cursorText) {
            cursorText.style.left = mx + 'px';
            cursorText.style.top = my + 'px';
        }
        if (cursorImage) {
            cursorImage.style.left = mx + 'px';
            cursorImage.style.top = my + 'px';
        }

        requestAnimationFrame(animate);
    }
    animate();

    // Hover effects on links and buttons
    document.querySelectorAll('a, button, .nav-menu-btn, .btn-click').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor?.classList.add('hover');
            isHovering = true;
        });
        el.addEventListener('mouseleave', () => {
            cursor?.classList.remove('hover');
            isHovering = false;
        });
    });

    // Cursor image preview on work items
    document.querySelectorAll('.work-list li, .tile, .work-items li').forEach(item => {
        const img = item.getAttribute('data-image');
        item.addEventListener('mouseenter', () => {
            cursor?.classList.add('hover');
            cursorImage?.classList.add('show');
            if (cursorImage && img) {
                cursorImage.innerHTML = '<img src="' + img + '" alt="">';
            }
            if (cursorText) {
                cursorText.classList.add('show');
                cursorText.textContent = 'View';
            }
        });
        item.addEventListener('mouseleave', () => {
            cursor?.classList.remove('hover');
            cursorImage?.classList.remove('show');
            cursorText?.classList.remove('show');
        });
    });

    // Hide cursor on mobile
    if ('ontouchstart' in window) {
        cursor && (cursor.style.display = 'none');
        cursorText && (cursorText.style.display = 'none');
        cursorImage && (cursorImage.style.display = 'none');
    }
})();

// ==================== MAGNETIC BUTTONS ====================
(function() {
    document.querySelectorAll('.magnetic').forEach(btn => {
        const strength = parseInt(btn.getAttribute('data-strength')) || 30;
        const textStrength = parseInt(btn.getAttribute('data-strength-text')) || 15;

        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    x: x * strength / 100,
                    y: y * strength / 100,
                    duration: 0.3,
                    ease: 'power2.out'
                });
                const text = btn.querySelector('.btn-text-inner, span');
                if (text) {
                    gsap.to(text, {
                        x: x * textStrength / 100,
                        y: y * textStrength / 100,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                }
            }
        });

        btn.addEventListener('mouseleave', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
                const text = btn.querySelector('.btn-text-inner, span');
                if (text) {
                    gsap.to(text, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
                }
            }
        });
    });
})();

// ==================== HAMBURGER MENU ====================
(function() {
    // Index page hamburger
    const hamburger = document.getElementById('hamburgerBtn');
    const navMenuBtn = document.getElementById('navMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function openNav() {
        hamburger?.classList.add('active');
        mobileNav?.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeNav() {
        hamburger?.classList.remove('active');
        mobileNav?.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    hamburger?.addEventListener('click', () => {
        mobileNav?.classList.contains('active') ? closeNav() : openNav();
    });

    navMenuBtn?.addEventListener('click', openNav);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });

    // Work/About/Contact page hamburger
    const btnHamburger = document.querySelector('.btn-hamburger');
    const fixedNav = document.querySelector('.fixed-nav');
    const fixedNavBack = document.querySelector('.fixed-nav-back');

    if (btnHamburger && fixedNav) {
        btnHamburger.addEventListener('click', () => {
            const isActive = fixedNav.classList.contains('active');
            if (isActive) {
                fixedNav.classList.remove('active');
                fixedNavBack?.classList.remove('active');
                document.body.classList.remove('no-scroll');
            } else {
                fixedNav.classList.add('active');
                fixedNavBack?.classList.add('active');
                document.body.classList.add('no-scroll');
            }
        });

        fixedNavBack?.addEventListener('click', () => {
            fixedNav.classList.remove('active');
            fixedNavBack.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });

        fixedNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                fixedNav.classList.remove('active');
                fixedNavBack?.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }
})();

// ==================== GALLERY INFINITE SCROLL ====================
(function() {
    const rows = document.querySelectorAll('.gallery-row');
    rows.forEach(row => {
        const items = row.innerHTML;
        row.innerHTML = items + items;
    });
})();

// ==================== TIME ====================
(function() {
    function updateTime() {
        const el = document.getElementById('timeSpan');
        if (el) {
            const now = new Date();
            el.textContent = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short',
                timeZone: 'Asia/Dhaka'
            });
        }
    }
    updateTime();
    setInterval(updateTime, 60000);
})();

// ==================== NAME DUPLICATE FOR SEAMLESS SCROLL ====================
(function() {
    const track = document.querySelector('.hero-name-track');
    if (track) {
        track.innerHTML += track.innerHTML;
    }
})();

// ==================== PAGE TRANSITION ====================
(function() {
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html') && !href.startsWith('http') && !href.startsWith('#')) {
            link.addEventListener('click', e => {
                e.preventDefault();
                document.body.style.transition = 'opacity 0.3s ease';
                document.body.style.opacity = '0';
                setTimeout(() => { window.location.href = href; }, 300);
            });
        }
    });

    window.addEventListener('load', () => {
        document.body.style.transition = 'opacity 0.4s ease';
        document.body.style.opacity = '0';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.body.style.opacity = '1';
            });
        });
    });
})();

// ==================== WORK ITEMS STRIPE ANIMATION ====================
(function() {
    document.querySelectorAll('.work-list li').forEach(li => {
        li.addEventListener('mouseenter', () => {
            const stripe = li.querySelector('.stripe');
            if (stripe && typeof gsap !== 'undefined') {
                gsap.to(stripe, { scaleX: 1, duration: 0.4, ease: 'power2.out' });
            }
        });
    });
})();

// ==================== SCROLL PROGRESS ====================
(function() {
    const indicator = document.createElement('div');
    indicator.style.cssText = 'position:fixed;top:0;left:0;height:2px;background:var(--light);z-index:99999;transition:none;width:0%;mix-blend-mode:difference;';
    document.body.appendChild(indicator);

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        indicator.style.width = progress + '%';
    });
})();
