/* ============================================
   KHALID KAPPER — ENTERPRISE JAVASCRIPT
   Ultra-Premium Barbershop Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===== PRELOADER =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.classList.remove('no-scroll');
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 60,
                disable: window.innerWidth < 768 ? 'phone' : false
            });
        }, 1200);
    });

    // ===== CUSTOM CURSOR =====
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (window.innerWidth > 1024) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.12;
            outlineY += (mouseY - outlineY) * 0.12;
            cursorOutline.style.left = outlineX - 18 + 'px';
            cursorOutline.style.top = outlineY - 18 + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .service-card, .product-card, .gallery-item');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('cursor-hover');
                cursorOutline.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('cursor-hover');
                cursorOutline.classList.remove('cursor-hover');
            });
        });
    }

    // ===== NAVBAR =====
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinksItems = document.querySelectorAll('.nav-link');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close mobile nav on link click
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink && scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinksItems.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);

    // ===== COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.hero-stat-number[data-count]');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function (ease-out-cubic)
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);
                
                stat.textContent = current;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            }
            
            requestAnimationFrame(updateCounter);
        });
        
        countersAnimated = true;
    }

    // Trigger counter when hero stats are in view
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(heroStats);
    }

    // ===== REVIEWS SLIDER =====
    const reviewsTrack = document.getElementById('reviewsTrack');
    const reviewPrev = document.getElementById('reviewPrev');
    const reviewNext = document.getElementById('reviewNext');
    const reviewDotsContainer = document.getElementById('reviewDots');
    
    if (reviewsTrack) {
        const reviewCards = reviewsTrack.querySelectorAll('.review-card');
        let currentSlide = 0;
        let slidesPerView = 3;
        
        function updateSlidesPerView() {
            if (window.innerWidth <= 640) {
                slidesPerView = 1;
            } else if (window.innerWidth <= 1024) {
                slidesPerView = 2;
            } else {
                slidesPerView = 3;
            }
        }
        
        function getTotalSlides() {
            return Math.max(0, reviewCards.length - slidesPerView);
        }
        
        function createDots() {
            reviewDotsContainer.innerHTML = '';
            const totalDots = getTotalSlides() + 1;
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('button');
                dot.classList.add('review-dot');
                dot.setAttribute('aria-label', `Ir a reseña ${i + 1}`);
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                reviewDotsContainer.appendChild(dot);
            }
        }
        
        function goToSlide(index) {
            currentSlide = Math.max(0, Math.min(index, getTotalSlides()));
            const cardWidth = reviewCards[0].offsetWidth + 16; // 16 = gap
            reviewsTrack.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
            
            // Update dots
            const dots = reviewDotsContainer.querySelectorAll('.review-dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }
        
        reviewPrev.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
        });
        
        reviewNext.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
        });
        
        // Auto-advance
        let autoSlide = setInterval(() => {
            if (currentSlide >= getTotalSlides()) {
                goToSlide(0);
            } else {
                goToSlide(currentSlide + 1);
            }
        }, 5000);
        
        // Pause on hover
        reviewsTrack.addEventListener('mouseenter', () => clearInterval(autoSlide));
        reviewsTrack.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => {
                if (currentSlide >= getTotalSlides()) {
                    goToSlide(0);
                } else {
                    goToSlide(currentSlide + 1);
                }
            }, 5000);
        });
        
        // Init
        updateSlidesPerView();
        createDots();
        
        window.addEventListener('resize', () => {
            updateSlidesPerView();
            createDots();
            goToSlide(0);
        });

        // Touch/Swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        reviewsTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        reviewsTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    goToSlide(currentSlide + 1);
                } else {
                    goToSlide(currentSlide - 1);
                }
            }
        }, { passive: true });
    }

    // ===== GALLERY LIGHTBOX =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentImageIndex = 0;
    const galleryImages = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        galleryImages.push(img.src);
        
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(img.src);
        });
    });

    function openLightbox(src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex];
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex];
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    });

    // ===== SHOPPING CART =====
    const cart = [];
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartFloat = document.getElementById('cartFloat');
    const cartCount = document.getElementById('cartCount');
    const cartCheckout = document.getElementById('cartCheckout');
    const addToCartBtns = document.querySelectorAll('.btn-cart');

    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    function updateCart() {
        // Update items display
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Tu carrito está vacío</p>
                </div>
            `;
            cartFooter.style.display = 'none';
            cartFloat.style.display = 'none';
        } else {
            cartItemsContainer.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-icon"><i class="fas fa-box"></i></div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">€${item.price.toFixed(2)}</div>
                    </div>
                    <button class="cart-item-remove" data-index="${index}" aria-label="Eliminar">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `).join('');
            
            // Add remove event listeners
            cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.dataset.index);
                    cart.splice(idx, 1);
                    updateCart();
                });
            });
            
            cartFooter.style.display = 'block';
            cartFloat.style.display = 'flex';
        }
        
        // Update total
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotalEl.textContent = `€${total.toFixed(2)}`;
        cartCount.textContent = cart.length;
        
        // Update WhatsApp link
        const productList = cart.map(item => `- ${item.name} (€${item.price.toFixed(2)})`).join('%0A');
        const totalText = `%0A%0ATotal: €${total.toFixed(2)}`;
        cartCheckout.href = `https://wa.me/34611333857?text=Hola%20Khalid!%20Me%20gustaría%20comprar:%0A${productList}${totalText}`;
    }

    // Add to cart buttons
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const product = btn.dataset.product;
            const price = parseFloat(btn.dataset.price);
            
            cart.push({ name: product, price: price });
            updateCart();
            
            // Visual feedback
            btn.classList.add('added');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> <span>Añadido</span>';
            
            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = originalHTML;
            }, 1500);
            
            // Open cart briefly
            openCart();
            setTimeout(() => {
                if (cart.length > 0) closeCart();
            }, 1200);
        });
    });

    // Cart controls
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    cartFloat.addEventListener('click', openCart);

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== PARALLAX EFFECT ON HERO =====
    const heroBgImg = document.querySelector('.hero-bg-img');
    
    if (heroBgImg && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBgImg.style.transform = `scale(${1.05 + scrolled * 0.0002}) translateY(${scrolled * 0.3}px)`;
            }
        });
    }

    // ===== REVEAL ON SCROLL (additional for non-AOS elements) =====
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ===== TYPING EFFECT FOR HERO (subtle) =====
    // Nothing extra needed — AOS handles the reveal

    console.log('%c✨ Khalid Kapper — Premium Barbershop', 'color: #C8A961; font-size: 16px; font-weight: bold; font-family: serif;');
    console.log('%cDesigned with precision.', 'color: #888; font-size: 12px;');

});
