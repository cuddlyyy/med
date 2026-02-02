// Дополнительные анимации
document.addEventListener('DOMContentLoaded', function() {
    // Параллакс для фона
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const bg = document.querySelector('.honeycomb-bg');
        if(bg) bg.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
    });

    // Анимация появления элементов при скролле
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('slide-in');
            }
        });
    }, observerOptions);
    document.querySelectorAll('.honey-card').forEach(card => observer.observe(card));
});