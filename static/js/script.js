const gallerySlides = [
  {
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1800&q=85',
    alt: 'Cabaña de madera en un paisaje natural',
    title: 'El refugio',
    text: 'Un rincón para bajar un cambio'
  },
  {
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1800&q=85',
    alt: 'Interior cálido de una cabaña',
    title: 'Adentro',
    text: 'Calidez y comodidad en cada detalle'
  },
  {
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
    alt: 'Paisaje montañoso visto desde una casa',
    title: 'El paisaje',
    text: 'La naturaleza como parte de la estadía'
  },
  {
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=85',
    alt: 'Lago rodeado de montañas y árboles',
    title: 'Afuera',
    text: 'Aire libre para explorar sin apuro'
  }
];

const galleryImage = document.querySelector('.gallery-image');
const galleryCaption = document.querySelector('.gallery-caption');
const dotsContainer = document.querySelector('.gallery-dots');
let currentSlide = 0;

function renderDots() {
  gallerySlides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = index === 0 ? 'gallery-dot is-active' : 'gallery-dot';
    dot.setAttribute('aria-label', `Ver fotografía ${index + 1}`);
    dot.addEventListener('click', () => showSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function showSlide(index) {
  currentSlide = (index + gallerySlides.length) % gallerySlides.length;
  const slide = gallerySlides[currentSlide];
  galleryImage.classList.add('is-changing');
  window.setTimeout(() => {
    galleryImage.src = slide.image;
    galleryImage.alt = slide.alt;
    galleryCaption.innerHTML = `<span>${String(currentSlide + 1).padStart(2, '0')}</span><strong>${slide.title}</strong><small>${slide.text}</small>`;
    document.querySelectorAll('.gallery-dot').forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === currentSlide);
    });
    galleryImage.classList.remove('is-changing');
  }, 180);
}

document.querySelectorAll('.carousel-button').forEach((button) => {
  button.addEventListener('click', () => {
    showSlide(currentSlide + (button.dataset.direction === 'next' ? 1 : -1));
  });
});

renderDots();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// WhatsApp: al cargar, la etiqueta se despliega unos segundos y se vuelve a ocultar.
(function () {
    const wa = document.querySelector('.wa-float');
    if (!wa) return;
    setTimeout(() => wa.classList.add('wa-peek'), 2500);
    setTimeout(() => wa.classList.remove('wa-peek'), 7500);
})();
