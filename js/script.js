document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Sticky Navbar Effect ---
    const navbar = document.getElementById('navbar');
    const navbarWrapper = document.getElementById('navbar-wrapper');
    
    const isHomePage = window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-dark-900/90', 'border-dark-700', 'shadow-2xl');
            navbar.classList.remove('bg-white/5', 'border-white/10', 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]');
            if (navbarWrapper) {
                navbarWrapper.classList.add('md:top-2');
                navbarWrapper.classList.remove('md:top-6');
            }
        } else {
            navbar.classList.remove('bg-dark-900/90', 'border-dark-700', 'shadow-2xl');
            navbar.classList.add('bg-white/5', 'border-white/10', 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]');
            if (navbarWrapper) {
                navbarWrapper.classList.remove('md:top-2');
                navbarWrapper.classList.add('md:top-6');
            }
        }
    });

    // Handle initial scroll state on load
    if (window.scrollY > 50) {
        navbar.classList.add('bg-dark-900/90', 'border-dark-700', 'shadow-2xl');
        navbar.classList.remove('bg-white/5', 'border-white/10', 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]');
        if (navbarWrapper) {
            navbarWrapper.classList.add('md:top-2');
            navbarWrapper.classList.remove('md:top-6');
        }
    }

    // --- Hero Animation (Homepage) ---
    const heroContent = document.getElementById('hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.remove('opacity-0', 'translate-y-8');
            heroContent.classList.add('opacity-100', 'translate-y-0');
        }, 100); // slight delay for smooth aesthetic
    }

    // --- Testimonial Slider ---
    const slider = document.getElementById('testimonial-slider');
    const dots = document.querySelectorAll('.dot-btn');
    let currentIndex = 0;
    
    if (slider && dots.length > 0) {
        const updateSlider = (index) => {
            // Update slider translation
            slider.style.transform = `translateX(-${index * 100}%)`;
            
            // Update dots
            dots.forEach(d => {
                d.classList.remove('bg-brand-accent');
                d.classList.add('bg-dark-700');
            });
            dots[index].classList.remove('bg-dark-700');
            dots[index].classList.add('bg-brand-accent');
            
            currentIndex = index;
        };

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                updateSlider(index);
            });
        });

        // Auto slide
        setInterval(() => {
            let nextIndex = (currentIndex + 1) % dots.length;
            updateSlider(nextIndex);
        }, 5000); // 5 sec per slide
    }

    // --- Gallery Filtering & Lightbox ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxCaption = document.getElementById('lightbox-caption');

    let currentLightboxItems = [];
    let currentLightboxIndex = 0;

    if (filterBtns.length > 0 && galleryItems.length > 0) {
        
        // Setup Filter Logic
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update button styles
                filterBtns.forEach(b => {
                    b.classList.remove('bg-brand-accent', 'text-dark-900');
                    b.classList.add('text-white', 'border-dark-700');
                    b.classList.remove('border-brand-accent');
                });
                btn.classList.add('bg-brand-accent', 'text-dark-900', 'border-brand-accent');
                btn.classList.remove('text-white', 'border-dark-700');

                const filterValue = btn.getAttribute('data-filter');

                // Filter Items
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'block';
                        // Add fade-in inline animation feel
                        item.style.opacity = '0';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.style.display = 'none';
                    }
                });
                
                // Rebuild lightbox array based on visible items
                updateLightboxArray();
            });
        });

        const updateLightboxArray = () => {
            currentLightboxItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        };

        // Initialize Lightbox Array
        updateLightboxArray();

        // Open Lightbox
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').src;
                const category = item.querySelector('span').innerText;
                
                currentLightboxIndex = currentLightboxItems.indexOf(item);
                
                lightboxImg.src = imgSrc;
                lightboxCaption.innerText = category;
                lightboxCaption.classList.remove('hidden');
                
                lightbox.classList.remove('hidden');
                // trigger transition
                setTimeout(() => {
                    lightbox.classList.remove('opacity-0');
                    lightboxImg.classList.remove('scale-95');
                    lightboxImg.classList.add('scale-100');
                }, 10);
                
                document.body.style.overflow = 'hidden'; // prevent scrolling
            });
        });

        // Close Lightbox
        const closeLightbox = () => {
            lightbox.classList.add('opacity-0');
            lightboxImg.classList.remove('scale-100');
            lightboxImg.classList.add('scale-95');
            setTimeout(() => {
                lightbox.classList.add('hidden');
            }, 300); // match duration
            document.body.style.overflow = 'auto';
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if(e.target === lightbox) closeLightbox();
        });

        // Next / Prev navigation
        const navigateLightbox = (direction) => {
            if (currentLightboxItems.length === 0) return;
            
            if (direction === 'next') {
                currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxItems.length;
            } else {
                currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxItems.length) % currentLightboxItems.length;
            }

            const targetItem = currentLightboxItems[currentLightboxIndex];
            const imgSrc = targetItem.querySelector('img').src;
            const category = targetItem.querySelector('span').innerText;
            
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.src = imgSrc;
                lightboxCaption.innerText = category;
                lightboxImg.style.opacity = '1';
            }, 150);
        };

        lightboxNext.addEventListener('click', () => navigateLightbox('next'));
        lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('hidden')) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') navigateLightbox('next');
                if (e.key === 'ArrowLeft') navigateLightbox('prev');
            }
        });
    }

});
