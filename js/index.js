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

if (textarea) {
  textarea.addEventListener('input', () => {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  });
}

// Panel desplegable de búsqueda según el wireframe del proyecto.
document.querySelectorAll('#searchBar').forEach((searchBar) => {
  const input = searchBar.querySelector('input[type="search"]');
  if (!input) return;

  const panel = document.createElement('section');
  panel.className = 'search-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Sugerencias de búsqueda');
  panel.innerHTML = `
    <div class="search-panel__tags" aria-label="Etiquetas recomendadas"></div>
    <h2>Usuarios</h2>
    <ul class="search-panel__users"></ul>`;
  searchBar.append(panel);
  input.setAttribute('aria-expanded', 'false');

  const tags = ['Ilustración', 'Logo', 'Identidad'];
  const users = [
    { name: '@Name', image: 'assets/images/profile_pic1.webp' },
    { name: '@Tsez_art', image: 'assets/images/profile_pic2.webp' },
    { name: '@MUHLMEN', image: 'assets/images/profile_pic1.webp' },
    { name: '@Artista', image: 'assets/images/profile_pic2.webp' },
    { name: '@Diseñador', image: 'assets/images/profile_pic1.webp' },
    { name: '@MEM', image: 'assets/images/profile_pic2.webp' },
  ];
  const pathPrefix = location.pathname.toLowerCase().includes('/userpage/') ? '../' : '';
  const tagList = panel.querySelector('.search-panel__tags');
  tags.forEach((tag) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tag;
    button.addEventListener('click', () => { input.value = tag; input.focus(); render(); });
    tagList.append(button);
  });

  const userList = panel.querySelector('.search-panel__users');
  function render() {
    const query = input.value.trim().toLocaleLowerCase('es');
    userList.replaceChildren();
    users.filter((user) => !query || user.name.toLocaleLowerCase('es').includes(query))
      .forEach((user) => {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = `${pathPrefix}userpage/user_page.html`;
        const avatar = document.createElement('img');
        avatar.src = pathPrefix + user.image;
        avatar.alt = '';
        const name = document.createElement('span');
        name.textContent = user.name;
        link.append(avatar, name);
        row.append(link);
        userList.append(row);
      });
  }
  const open = () => { panel.hidden = false; input.setAttribute('aria-expanded', 'true'); render(); };
  const close = () => { panel.hidden = true; input.setAttribute('aria-expanded', 'false'); };
  input.addEventListener('focus', open);
  input.addEventListener('input', open);
  input.addEventListener('keydown', (event) => { if (event.key === 'Escape') { close(); input.blur(); } });
  document.addEventListener('pointerdown', (event) => { if (!searchBar.contains(event.target)) close(); });
});

// Hero: al pulsar CREA / EXPLORA / CONOCE se muestra su texto y se ocultan los otros botones.
// Al volver a pulsar el mismo botón, todo vuelve al estado inicial.
const heroBotones = {
  crea: document.getElementById("hero_crea"),
  explora: document.getElementById("hero_explora"),
  conoce: document.getElementById("hero_conoce"),
};
const heroTextos = {
  crea: document.getElementById("fadein_crea"),
  explora: document.getElementById("fadein_explora"),
  conoce: document.getElementById("fadein_conoce"),
};
const fadein_text = document.getElementById("fadein_text");
let heroActivo = null;

function actualizarHero() {
  Object.keys(heroBotones).forEach((clave) => {
    const esActivo = clave === heroActivo;
    // Con uno activo, los otros dos botones se ocultan; el activo sigue visible
    heroBotones[clave].classList.toggle("ocultar_texto", heroActivo !== null && !esActivo);
    // Solo se muestra el texto del botón activo. Al cerrar no se toca,
    // para que el texto siga visible mientras se desvanece.
    if (heroActivo !== null) heroTextos[clave].classList.toggle("oculto", !esActivo);
  });
  fadein_text.classList.toggle("texto_dentro", heroActivo !== null);
  fadein_text.classList.toggle("texto_fuera", heroActivo === null);
}

Object.entries(heroBotones).forEach(([clave, boton]) => {
  boton.addEventListener("click", () => {
    heroActivo = heroActivo === clave ? null : clave;
    actualizarHero();
  });
});