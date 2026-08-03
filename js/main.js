// ==================== LOADING SCREEN ====================
(function() {
    const loader = document.getElementById('loader');
    const loadingContainer = document.querySelector('.loading-container');
    const words = document.querySelectorAll('.loader-word');
    let index = 0;

    // Index page loader (multilingual words)
    if (loader && words.length > 0) {
        function showWord() {
            words.forEach(w => w.classList.remove('active'));
            if (index < words.length) {
                words[index].classList.add('active');
                index++;
                setTimeout(showWord, 450);
            } else {
                setTimeout(() => {
                    loader.classList.add('hidden');
                    document.body.classList.remove('no-scroll');
                    revealElements();
                }, 200);
            }
        }
        document.body.classList.add('no-scroll');
        setTimeout(showWord, 300);
    }
    // Work/About/Contact page loader
    else if (loadingContainer) {
        document.body.classList.add('no-scroll');
        setTimeout(() => {
            loadingContainer.style.opacity = '0';
            loadingContainer.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                loadingContainer.style.display = 'none';
                document.body.classList.remove('no-scroll');
            }, 500);
        }, 800);
    }
})();

// ==================== REVEAL ON SCROLL ====================
function revealElements() {
    const elements = document.querySelectorAll('.intro-left, .intro-right, .work-list li, .tile, .footer-top, .footer-btn-wrap, .footer-email');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==================== CUSTOM CURSOR ====================
(function() {
    const cursor = document.querySelector('.cursor');
    const cursorText = document.querySelector('.cursor-text');
    const cursorImage = document.querySelector('.cursor-project-image');
    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animate() {
        cx += (mx - cx) * 0.12;
        cy += (my - cy) * 0.12;
        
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

    document.querySelectorAll('a, button, .nav-menu-btn').forEach(el => {
        el.addEventListener('mouseenter', () => cursor?.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor?.classList.remove('hover'));
    });

    document.querySelectorAll('.work-list li, .tile').forEach(item => {
        const img = item.getAttribute('data-image');
        item.addEventListener('mouseenter', () => {
            cursor?.classList.add('hover');
            cursorImage?.classList.add('show');
            if (cursorImage && img) cursorImage.innerHTML = `<img src="${img}" alt="">`;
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

    if (btnHamburger && fixedNav) {
        btnHamburger.addEventListener('click', () => {
            fixedNav.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        fixedNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                fixedNav.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }
})();

// ==================== GALLERY DUPLICATE FOR INFINITE SCROLL ====================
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
document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html') && !href.startsWith('http')) {
        link.addEventListener('click', e => {
            e.preventDefault();
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            setTimeout(() => { window.location.href = href; }, 300);
        });
    }
});

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 50);
});
