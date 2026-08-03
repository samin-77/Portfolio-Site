// ==================== REDUCED MOTION ====================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ==================== LENIS SMOOTH SCROLL ====================
let lenis;
function initLenis() {
    if (prefersReducedMotion || typeof Lenis === 'undefined') return;
    if (lenis) lenis.destroy();
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
}
initLenis();

// ==================== LOADING SCREEN ====================
(function() {
    const loader = document.getElementById('loader');
    const loadingContainer = document.querySelector('.loading-container');
    const words = document.querySelectorAll('.loader-word');
    let index = 0;

    const hasVisited = sessionStorage.getItem('hasVisited');

    function hideLoader(el) {
        if (!el) return;
        if (el.id === 'loader') {
            el.classList.add('hidden');
        } else {
            el.style.display = 'none';
        }
        document.body.classList.remove('no-scroll');
        sessionStorage.setItem('hasVisited', '1');
        initAnimations();
    }

    // Safety: always hide loader after 3s max
    function safetyHide() {
        setTimeout(() => {
            if (loader && !loader.classList.contains('hidden')) hideLoader(loader);
            if (loadingContainer && loadingContainer.style.display !== 'none') hideLoader(loadingContainer);
        }, 3000);
    }

    // Index page loader
    if (loader && words.length > 0) {
        if (hasVisited) {
            hideLoader(loader);
        } else {
            document.body.classList.add('no-scroll');
            safetyHide();
            function showWord() {
                words.forEach(w => w.classList.remove('active'));
                if (index < words.length) {
                    words[index].classList.add('active');
                    index++;
                    setTimeout(showWord, 400);
                } else {
                    setTimeout(() => hideLoader(loader), 300);
                }
            }
            setTimeout(showWord, 400);
        }
    // Sub-page loader
    } else if (loadingContainer) {
        if (hasVisited) {
            hideLoader(loadingContainer);
        } else {
            document.body.classList.add('no-scroll');
            safetyHide();
            const lh2 = loadingContainer.querySelector('h2');
            if (lh2) lh2.classList.add('active');
            setTimeout(() => {
                loadingContainer.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                loadingContainer.style.opacity = '0';
                loadingContainer.style.transform = 'scale(1.05)';
                setTimeout(() => hideLoader(loadingContainer), 600);
            }, 1000);
        }
    } else {
        initAnimations();
    }
})();

// ==================== GSAP ANIMATIONS ====================
function initAnimations() {
    if (typeof gsap === 'undefined' || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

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

    const workItems = document.querySelectorAll('.work-list li, .work-listing-item');
    if (workItems.length) {
        gsap.fromTo(workItems,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.work-list, .work-listing-grid',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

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
                    trigger: '.tiles-grid, .work-listing-tiles',
                    start: 'top 80%',
                    once: true
                }
            }
        );
    }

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
    if (prefersReducedMotion || 'ontouchstart' in window) {
        document.querySelector('.cursor')?.remove();
        document.querySelector('.cursor-text')?.remove();
        document.querySelector('.cursor-project-image')?.remove();
        return;
    }

    const cursor = document.querySelector('.cursor');
    const cursorText = document.querySelector('.cursor-text');
    const cursorImage = document.querySelector('.cursor-project-image');
    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animate() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        if (cursor) { cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; }
        if (cursorText) { cursorText.style.left = mx + 'px'; cursorText.style.top = my + 'px'; }
        if (cursorImage) { cursorImage.style.left = mx + 'px'; cursorImage.style.top = my + 'px'; }
        requestAnimationFrame(animate);
    }
    animate();

    function bindCursorHovers() {
        document.querySelectorAll('a, button, .nav-menu-btn, .btn-click').forEach(el => {
            el.addEventListener('mouseenter', () => cursor?.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor?.classList.remove('hover'));
        });
        document.querySelectorAll('.work-list li, .tile, .work-items li, .work-listing-item').forEach(item => {
            const img = item.getAttribute('data-image');
            item.addEventListener('mouseenter', () => {
                cursor?.classList.add('hover');
                cursorImage?.classList.add('show');
                if (cursorImage && img) cursorImage.innerHTML = '<img src="' + img + '" alt="">';
                if (cursorText) { cursorText.classList.add('show'); cursorText.textContent = 'View'; }
            });
            item.addEventListener('mouseleave', () => {
                cursor?.classList.remove('hover');
                cursorImage?.classList.remove('show');
                cursorText?.classList.remove('show');
            });
        });
    }
    bindCursorHovers();
    window._bindCursorHovers = bindCursorHovers;
})();

// ==================== MAGNETIC BUTTONS ====================
(function() {
    if (prefersReducedMotion) return;

    function bindMagnetic() {
        document.querySelectorAll('.magnetic').forEach(btn => {
            if (btn._magneticBound) return;
            btn._magneticBound = true;
            const strength = parseInt(btn.getAttribute('data-strength')) || 30;
            const textStrength = parseInt(btn.getAttribute('data-strength-text')) || 15;

            btn.addEventListener('mousemove', e => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                if (typeof gsap !== 'undefined') {
                    gsap.to(btn, { x: x * strength / 100, y: y * strength / 100, duration: 0.3, ease: 'power2.out' });
                    const text = btn.querySelector('.btn-text-inner, span');
                    if (text) gsap.to(text, { x: x * textStrength / 100, y: y * textStrength / 100, duration: 0.3, ease: 'power2.out' });
                }
            });
            btn.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
                    const text = btn.querySelector('.btn-text-inner, span');
                    if (text) gsap.to(text, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
                }
            });
        });
    }
    bindMagnetic();
    window._bindMagnetic = bindMagnetic;
})();

// ==================== HAMBURGER MENU ====================
(function() {
    // Index page hamburger — only bind once
    const hamburger = document.getElementById('hamburgerBtn');
    const navMenuBtn = document.getElementById('navMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    function openMobileNav() {
        hamburger?.classList.add('active');
        mobileNav?.classList.add('active');
        document.body.classList.add('no-scroll');
    }
    function closeMobileNav() {
        hamburger?.classList.remove('active');
        mobileNav?.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
    hamburger?.addEventListener('click', () => {
        mobileNav?.classList.contains('active') ? closeMobileNav() : openMobileNav();
    });
    navMenuBtn?.addEventListener('click', openMobileNav);
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Sub-page hamburger — uses delegation, only bind once
    document.addEventListener('click', e => {
        const btn = e.target.closest('.btn-hamburger');
        if (!btn) return;
        const fixedNav = document.querySelector('.fixed-nav');
        const fixedNavBack = document.querySelector('.fixed-nav-back');
        if (!fixedNav) return;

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

    document.addEventListener('click', e => {
        if (e.target.closest('.fixed-nav-back')) {
            const fixedNav = document.querySelector('.fixed-nav');
            const fixedNavBack = document.querySelector('.fixed-nav-back');
            fixedNav?.classList.remove('active');
            fixedNavBack?.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });

    document.addEventListener('click', e => {
        const link = e.target.closest('.fixed-nav a');
        if (!link) return;
        const fixedNav = document.querySelector('.fixed-nav');
        const fixedNavBack = document.querySelector('.fixed-nav-back');
        fixedNav?.classList.remove('active');
        fixedNavBack?.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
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
    if (track) track.innerHTML += track.innerHTML;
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
    if (prefersReducedMotion) return;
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

// ==================== BARBA.JS PAGE TRANSITIONS (CURTAIN WIPE) ====================
(function() {
    if (typeof barba === 'undefined') return;

    // Curtain element is in every HTML file, find it
    const curtain = document.getElementById('transition-curtain');
    if (!curtain) return;

    barba.init({
        preventRunning: true,
        transitions: [{
            name: 'curtain',
            leave(data) {
                return new Promise(resolve => {
                    // Kill all current ScrollTriggers before transition
                    ScrollTrigger.getAll().forEach(t => t.kill());
                    curtain.style.transformOrigin = 'bottom';
                    gsap.to(curtain, {
                        scaleY: 1,
                        duration: 0.5,
                        ease: 'power3.inOut',
                        onComplete: resolve
                    });
                });
            },
            enter(data) {
                return new Promise(resolve => {
                    // New container is hidden behind curtain — scroll to top instantly
                    window.scrollTo(0, 0);
                    // Reveal new container while curtain still covers screen
                    data.next.container.style.opacity = '1';
                    curtain.style.transformOrigin = 'top';
                    gsap.to(curtain, {
                        scaleY: 0,
                        duration: 0.5,
                        ease: 'power3.inOut',
                        onComplete: resolve
                    });
                });
            },
            after(data) {
                // Reinitialize everything
                initAnimations();
                if (window._bindCursorHovers) window._bindCursorHovers();
                if (window._bindMagnetic) window._bindMagnetic();
                ScrollTrigger.refresh();
            }
        }],
        views: [{
            namespace: 'home',
            afterEnter() {
                const rows = document.querySelectorAll('.gallery-row');
                rows.forEach(row => {
                    if (!row.dataset.duplicated) {
                        row.innerHTML += row.innerHTML;
                        row.dataset.duplicated = '1';
                    }
                });
            }
        }]
    });
})();
