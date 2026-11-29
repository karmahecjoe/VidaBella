// Estado, controles manuales, pausa y gestos del carrusel de portada.
let slideIndex = 0, slideTimer = null, slidePaused = matchMedia('(prefers-reduced-motion: reduce)').matches, slideHover = false;
function ShowSlide(i, animate = true) {
    slideIndex = (i + slides.length) % slides.length;
    const s = slides[slideIndex];
    $('#slideTag').textContent = s.tag[IndiceIdioma()];
    $('#slideTitle').innerHTML = s.title[IndiceIdioma()];
    $('#slideDesc').textContent = s.desc[IndiceIdioma()];
    $('#slideNumber').textContent = String(slideIndex + 1).padStart(2, '0');
    $('#slideCaption').textContent = String(slideIndex + 1).padStart(2, '0') + ' / ' + s.caption[IndiceIdioma()];
    $('#heroImageTrack').style.transform = `translateX(-${slideIndex * 100}%)`;
    document.querySelectorAll('[data-slide]').forEach(b => {
        if (+b.dataset.slide === slideIndex)
            b.setAttribute('aria-current', 'true');
        else
            b.removeAttribute('aria-current');
    });
    if (animate) {
        const el = $('#heroCopy');
        el.classList.remove('slide-in');
        void el.offsetWidth;
        el.classList.add('slide-in');
    }
}
function ScheduleSlide() {
    clearInterval(slideTimer);
    if (!slidePaused && !slideHover && !document.hidden)
        slideTimer = setInterval(() => ShowSlide(slideIndex + 1), 5500);
}
function ManualSlide(i) {
    ShowSlide(i);
    ScheduleSlide();
}
$('#heroPrev').onclick = () => ManualSlide(slideIndex - 1);
$('#heroNext').onclick = () => ManualSlide(slideIndex + 1);
$('#heroDots').onclick = e => {
    const b = e.target.closest('[data-slide]');
    if (b)
        ManualSlide(+b.dataset.slide);
};
function PauseLabel() {
    const p = $('#heroPause');
    p.textContent = slidePaused ? '▶' : 'Ⅱ';
    p.setAttribute('aria-label', slidePaused ? 'Reproducir carrusel' : 'Pausar carrusel');
}
$('#heroPause').onclick = () => {
    slidePaused = !slidePaused;
    PauseLabel();
    ScheduleSlide();
};
const carousel = $('#heroCarousel');
carousel.addEventListener('mouseenter', () => {
    slideHover = true;
    ScheduleSlide();
});
carousel.addEventListener('mouseleave', () => {
    slideHover = false;
    ScheduleSlide();
});
let touchX = 0;
carousel.addEventListener('touchstart', e => touchX = e.changedTouches[0].clientX, { passive: true });
carousel.addEventListener('touchend', e => {
    let delta = e.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 65)
        ManualSlide(slideIndex + (delta < 0 ? 1 : -1));
}, { passive: true });
document.addEventListener('visibilitychange', ScheduleSlide);
PauseLabel();
ShowSlide(0, false);
ScheduleSlide();
