/* main.js - Hệ thống Landing Page Tự động hóa */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Back to Top & Menu Logic
    const backToTop = document.getElementById('back-to-top');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Toggle Mobile Menu
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Đóng menu khi click vào link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 2. Reveal on Scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 3. Dynamic Feature Sliders
    const sliders = document.querySelectorAll('.feature-visual');

    sliders.forEach(async (slider) => {
        const category = slider.getAttribute('data-category');
        if (!category) return;

        const track = slider.querySelector('.slider-track');
        const dotsContainer = slider.querySelector('.slider-dots');
        const nextBtn = slider.querySelector('.next');
        const prevBtn = slider.querySelector('.prev');

        try {
            // Gọi PHP để lấy danh sách ảnh
            const response = await fetch(`get_images.php?category=${category}`);
            const images = await response.json();

            if (images.length === 0) {
                slider.style.display = 'none'; // Ẩn nếu không có ảnh
                return;
            }

            // Tạo các thẻ <img>
            images.forEach((src, i) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `${category} image ${i + 1}`;
                img.loading = 'lazy';
                track.appendChild(img);

                // Tạo dots
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            });

            // Khởi tạo logic chuyển ảnh
            let currentIndex = 0;
            const slides = track.querySelectorAll('img');
            const dots = dotsContainer.querySelectorAll('.dot');

            const updateSlider = () => {
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
                dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
            };

            const goToSlide = (index) => {
                currentIndex = index;
                updateSlider();
                resetAutoplay();
            };

            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
                resetAutoplay();
            });

            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateSlider();
                resetAutoplay();
            });

            // Autoplay Logic
            let slideInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
            }, 5000);

            const resetAutoplay = () => {
                clearInterval(slideInterval);
                slideInterval = setInterval(() => {
                    currentIndex = (currentIndex + 1) % slides.length;
                    updateSlider();
                }, 5000);
            };

            slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
            slider.addEventListener('mouseleave', () => resetAutoplay());

        } catch (error) {
            console.error(`Error loading images for ${category}:`, error);
        }
    });
});
