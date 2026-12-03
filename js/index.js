// Carrusel: el deslizamiento es CSS (scroll-snap); JS solo para flechas y puntos
document.querySelectorAll('article').forEach((articulo) => {
  const contenedor = articulo.firstElementChild;
  const track = contenedor.querySelector('.carrusel__track');
  const dotsBox = contenedor.querySelector('.carrusel__dots');
  const total = track.children.length;

  if (total < 2) {
    contenedor.classList.add('carrusel--single');
    return;
  }

  const actual = () => Math.round(track.scrollLeft / track.clientWidth);
  const irA = (i) => track.scrollTo({ left: ((i + total) % total) * track.clientWidth });

  const dots = Array.from({ length: total }, (_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ir a la imagen ${i + 1}`);
    dot.addEventListener('click', () => irA(i));
    dotsBox.appendChild(dot);
    return dot;
  });

  const marcar = () => dots.forEach((d, i) => d.classList.toggle('activo', i === actual()));

  contenedor.querySelector('.carrusel__btn--prev').addEventListener('click', () => irA(actual() - 1));
  contenedor.querySelector('.carrusel__btn--next').addEventListener('click', () => irA(actual() + 1));
  track.addEventListener('scroll', marcar, { passive: true });
  marcar();
});

const textarea = document.querySelector('.popup__inputs textarea');

textarea.addEventListener('input', () => {
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';
});