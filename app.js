// ================================================
//  CALVILLO PUEBLO MÁGICO — app.js
//  Submódulo 2 | Vicente Fonseca Lucero
// ================================================

// ── 1. Menú móvil ──────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('navMobile');
  menu.classList.toggle('open');
}

// Cierra el menú al hacer clic fuera
document.addEventListener('click', function (e) {
  const nav    = document.getElementById('navbar');
  const menu   = document.getElementById('navMobile');
  const toggle = document.querySelector('.nav-toggle');
  if (!nav.contains(e.target) && !toggle.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ── 2. Navbar fijo con sombra al hacer scroll ──
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 80) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
  }
});

// ── 3. Animación de aparición al hacer scroll ──
function observarElementos() {
  const elementos = document.querySelectorAll(
    '.info-card, .lugar-card, .gastro-card, .gal-item, .conclusion-box, .contacto-info'
  );

  elementos.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementos.forEach(el => observer.observe(el));
}

// ── 4. Formulario de contacto ──────────────────
function enviarFormulario(e) {
  e.preventDefault();
  const nombre  = document.getElementById('nombre').value.trim();
  const email   = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();
  const msgEl   = document.getElementById('form-msg');

  if (!nombre || !email || !mensaje) {
    msgEl.textContent = '⚠ Por favor, completa todos los campos.';
    msgEl.style.color = '#f0a080';
    return;
  }

  // Simulación de envío exitoso
  msgEl.textContent = `✅ ¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`;
  msgEl.style.color = '#a8d5be';

  // Limpiar el formulario
  document.getElementById('nombre').value   = '';
  document.getElementById('email').value    = '';
  document.getElementById('mensaje').value  = '';

  // Borrar el mensaje de confirmación después de 5 segundos
  setTimeout(function () {
    msgEl.textContent = '';
  }, 5000);
}

// ── 5. Enlace activo en el menú según sección ──
function marcarNavActivo() {
  const secciones = document.querySelectorAll('header, section[id]');
  const enlaces   = document.querySelectorAll('nav ul:not(.nav-mobile) li a');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id || 'inicio';
          enlaces.forEach(function (a) {
            a.style.color = a.getAttribute('href') === '#' + id
              ? 'var(--dorado)'
              : '';
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  secciones.forEach(s => observer.observe(s));
}

// ── 6. Año actual en el footer ─────────────────
(function actualizarAnio() {
  const anioEl = document.querySelector('.footer-copy p:last-child');
  if (anioEl) {
    const year = new Date().getFullYear();
    anioEl.textContent = `Vicente Fonseca Lucero · ${year}`;
  }
})();

// ── Inicialización ─────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  observarElementos();
  marcarNavActivo();
  console.log('✦ Calvillo Pueblo Mágico — Sitio cargado correctamente');
});
