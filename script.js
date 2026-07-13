// --- Intersection Observer для анимаций ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

// --- Добавляем класс .fade-up всем секциям, кроме hero ---
const sections = document.querySelectorAll('.section:not(.hero)');
sections.forEach(section => {
    section.classList.add('fade-up');
    observer.observe(section);
});

// --- Принудительная проверка видимости при загрузке (на случай, если секции уже видны) ---
function checkVisibility() {
    document.querySelectorAll('.fade-up').forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        // Если элемент хотя бы частично виден (верхняя граница в пределах экрана или нижняя граница ниже нуля)
        if (rect.top < windowHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });
}

// Вызываем сразу после загрузки и при ресайзе (на всякий случай)
window.addEventListener('load', checkVisibility);
window.addEventListener('resize', checkVisibility);
// Также на случай, если DOMContentLoaded произошёл раньше
if (document.readyState === 'complete') {
    checkVisibility();
} else {
    document.addEventListener('DOMContentLoaded', checkVisibility);
}

// --- Sticky header shadow ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- Мобильное меню ---
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');
hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// --- Модальное окно (без изменений) ---
(function() {
    const overlay = document.getElementById('overlay');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMessage');

    function openModal() {
        overlay.classList.add('active');
        successMsg.classList.remove('show');
    }

    function closeModal() {
        overlay.classList.remove('active');
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            fetch('https://my-portfolio-backend-mfwm.onrender.com/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            })
            .then(response => {
                if (response.ok) {
                    successMsg.classList.add('show');
                    form.reset();
                    setTimeout(() => successMsg.classList.remove('show'), 5000);
                } else {
                    alert('Something went wrong. Please try again later.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Connection error. Please check your network.');
            });
        });
    }
})();