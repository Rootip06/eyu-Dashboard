document.addEventListener('DOMContentLoaded', function () {
    const typingText = document.querySelector('.typing-text span');
    const textArray = ['Developer', 'Photographer', 'Creative Technologist'];
    let textIndex = 0;
    let charIndex = 0;
    let currentText = '';
    let isDeleting = false;
    const typingSpeed = 140;
    const deletingSpeed = 90;
    const pauseTime = 1600;

    function type() {
        if (!typingText) return;

        if (textIndex >= textArray.length) {
            textIndex = 0;
        }

        currentText = textArray[textIndex];

        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex--);
            if (charIndex < 0) {
                isDeleting = false;
                textIndex++;
                setTimeout(type, 350);
            } else {
                setTimeout(type, deletingSpeed);
            }
        } else {
            typingText.textContent = currentText.substring(0, charIndex++);
            if (charIndex > currentText.length) {
                isDeleting = true;
                setTimeout(type, pauseTime);
            } else {
                setTimeout(type, typingSpeed);
            }
        }
    }

    type();

    const toggle = document.querySelector('.navbar-toggle');
    const menu = document.querySelector('.navbar-menu');

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            const isActive = menu.classList.toggle('active');
            toggle.classList.toggle('active');
            toggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        });

        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const revealItems = document.querySelectorAll('.home-content, .home-visual, .stats > div');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'riseUp 0.7s ease forwards';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealItems.forEach((item) => observer.observe(item));
});