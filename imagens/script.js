document.addEventListener('DOMContentLoaded', () => {
  // Atualiza ano no footer
  const anoSpan = document.getElementById('anoAtual');
  if (anoSpan) {
    anoSpan.textContent = new Date().getFullYear();
  }

  // Toggle nav (mobile)
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('navToggle');
  if (nav && btn) {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
    });

    // Fecha menu ao clicar num link
    document.querySelectorAll('#mainNav a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('active'));
    });
  }

  // Fallback de imagens se não forem encontradas
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      const src = img.getAttribute('src').split('/').pop();
      const fallbackPaths = [
        `./images/${src}`,
        `./img/${src}`,
        `./assets/${src}`,
        `../images/${src}`
      ];
      for (const path of fallbackPaths) {
        const testImg = new Image();
        testImg.onload = () => { img.src = path; };
        testImg.src = path;
      }
    });
  });

  // Envio do formulário (simulação)
  const form = document.getElementById('contatoForm');
  const msg = document.getElementById('formMsg');
  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.textContent = 'Mensagem enviada! Entraremos em contato em breve.';
      msg.style.color = 'green';
      form.reset();
      setTimeout(() => msg.textContent = '', 5000);
    });
  }
});
