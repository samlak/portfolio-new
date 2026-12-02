document.addEventListener('DOMContentLoaded', () => {
  // Top header: hidden at the top of the page, slides in once you scroll.
  const topbar = document.getElementById('topbar');
  if (topbar) {
    const update = () => topbar.classList.toggle('on', window.scrollY > 120);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Floating "Contact me" button on phones: shown once the hero button has
  // scrolled out of view, hidden again when the footer's button comes into view.
  const sticky = document.getElementById('sticky');
  const cta = document.getElementById('cta');
  const endcta = document.getElementById('endcta');

  if (sticky && cta && endcta && 'IntersectionObserver' in window) {
    let pastTop = false;
    let atEnd = false;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) pastTop = !e.isIntersecting && e.boundingClientRect.top < 0;
        else atEnd = e.isIntersecting || e.boundingClientRect.top < 0;
      }
      sticky.classList.toggle('on', pastTop && !atEnd);
    });

    io.observe(cta);
    io.observe(endcta);
  }
});
