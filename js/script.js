// ============================================
// CORPO CULTO SUPLEMENTOS - SCRIPT PRINCIPAL
// Funciona em todas as páginas (funções com guarda de elemento)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initLoja();
  initMenu();
  initCarousel();
  initPlanos();
  initCampanha();
  initGrupos();
  initLocalizacao();
  initFooter();
});

function whatsappUrl(mensagem = '') {
  const base = DADOS.loja.whatsappLink;
  if (!mensagem) return base;
  return `${base}?text=${encodeURIComponent(mensagem)}`;
}

function setWhatsAppLinks() {
  const links = ['header-whatsapp', 'mobile-whatsapp', 'hero-whatsapp', 'local-whatsapp', 'footer-whatsapp', 'campanha-whatsapp'];
  links.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === 'campanha-whatsapp') {
        el.href = whatsappUrl('Olá! Quero participar da campanha RESPIRE FUNDO e descartar meu vape.');
      } else {
        el.href = whatsappUrl('Olá! Gostaria de mais informações sobre a Corpo Culto Suplementos.');
      }
    }
  });
}

function initLoja() {
  setWhatsAppLinks();
  const elSemana = document.getElementById('hero-horario-semana');
  const elSabado = document.getElementById('hero-horario-sabado');
  if (elSemana) elSemana.textContent = DADOS.loja.horarios.semana;
  if (elSabado) elSabado.textContent = DADOS.loja.horarios.sabado;
}

function initMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-mobile');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('nav-close');
  if (!toggle || !nav || !overlay || !closeBtn) return;
  const links = nav.querySelectorAll('a');

  function openMenu() {
    nav.classList.add('open');
    overlay.classList.add('active');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    nav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    nav.classList.remove('open');
    overlay.classList.remove('active');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => nav.classList.contains('open') ? closeMenu() : openMenu());
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  links.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu(); });
}

// ---------- VITRINE: CARROSSEL HORIZONTAL COM FILTROS E DOTS ----------
function initCarousel() {
  const track = document.getElementById('produtos-track');
  const dotsWrap = document.getElementById('carousel-dots');
  if (!track) return;
  const filtros = document.querySelectorAll('.filtro-btn');
  let filtroAtual = 'todos';

  function cardHtml(p) {
    const imgHtml = p.imagem ? `<img src="${p.imagem}" alt="${p.nome}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : '';
    const placeholderStyle = p.imagem ? 'display:none' : 'display:flex';
    return `
      <article class="produto-card" role="listitem" data-categoria="${p.categoria}">
        <div class="produto-img">
          ${imgHtml}
          <div class="produto-placeholder" style="${placeholderStyle}" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none"><path d="M32 8L12 52H24L32 34L40 52H52L32 8Z" fill="#F25C05" opacity="0.5"/></svg>
          </div>
        </div>
        <div class="produto-body">
          <span class="produto-cat">${p.categoria}</span>
          <h3 class="produto-nome">${p.nome}</h3>
          <p class="produto-preco">${p.preco}</p>
          <a href="${whatsappUrl(`Olá! Tenho interesse no produto ${p.nome}. Poderia me passar mais informações?`)}" class="btn btn-whatsapp btn-card" target="_blank" rel="noopener noreferrer">Consultar pelo WhatsApp</a>
        </div>
      </article>`;
  }

  function renderDots(total) {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'dot-btn' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Ir para o produto ${i + 1}`);
      dot.addEventListener('click', () => scrollToCard(i));
      dotsWrap.appendChild(dot);
    }
  }

  function cards() { return Array.from(track.querySelectorAll('.produto-card')); }

  function scrollToCard(index) {
    const list = cards();
    if (!list[index]) return;
    const target = list[index].offsetLeft - (track.clientWidth - list[index].clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }

  function updateDots() {
    if (!dotsWrap) return;
    const dots = Array.from(dotsWrap.children);
    const list = cards();
    if (!list.length || !dots.length) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    list.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === best));
  }

  function renderProdutos() {
    const lista = filtroAtual === 'todos' ? DADOS.produtos : DADOS.produtos.filter(p => p.categoria === filtroAtual);
    if (lista.length === 0) {
      track.innerHTML = '<p class="carousel-vazio">Nenhum produto nesta categoria.</p>';
      if (dotsWrap) dotsWrap.innerHTML = '';
      return;
    }
    track.innerHTML = lista.map(cardHtml).join('');
    renderDots(lista.length);
    track.scrollTo({ left: 0 });
    updateDots();
  }

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      filtroAtual = btn.dataset.filtro;
      renderProdutos();
    });
  });

  let raf = null;
  track.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { updateDots(); raf = null; });
  }, { passive: true });

  const prev = document.getElementById('carousel-prev');
  const next = document.getElementById('carousel-next');
  if (prev) prev.addEventListener('click', () => {
    const list = cards();
    const center = track.scrollLeft + track.clientWidth / 2;
    let idx = 0, bestDist = Infinity;
    list.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - center); if (d < bestDist) { bestDist = d; idx = i; } });
    scrollToCard(Math.max(0, idx - 1));
  });
  if (next) next.addEventListener('click', () => {
    const list = cards();
    const center = track.scrollLeft + track.clientWidth / 2;
    let idx = 0, bestDist = Infinity;
    list.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - center); if (d < bestDist) { bestDist = d; idx = i; } });
    scrollToCard(Math.min(list.length - 1, idx + 1));
  });

  renderProdutos();
}

function initPlanos() {
  const grid = document.getElementById('planos-grid');
  if (!grid) return;
  grid.innerHTML = DADOS.planos.map(plano => {
    const beneficios = plano.beneficios.map(b => `<li>${b}</li>`).join('');
    return `
      <article class="plano-card ${plano.destaque ? 'destaque' : ''} cor-${plano.cor}">
        <h3 class="plano-nome">${plano.nome}</h3>
        <div class="plano-preco">R$ ${plano.preco}<span>/mês</span></div>
        <p class="plano-periodo">Assinatura mensal</p>
        <ul class="plano-beneficios">${beneficios}</ul>
        <a href="${whatsappUrl(`Olá! Tenho interesse no plano ${plano.nome} (R$ ${plano.preco}/mês). Poderia me passar mais informações?`)}" class="btn btn-card plano-btn" target="_blank" rel="noopener noreferrer">Quero este plano</a>
      </article>`;
  }).join('');
}

function initCampanha() {
  const msg = document.getElementById('campanha-msg');
  if (msg) msg.textContent = DADOS.campanha.mensagem;
}

function initGrupos() {
  const grid = document.getElementById('grupos-grid');
  if (!grid) return;
  grid.innerHTML = DADOS.grupos.map(g => {
    const temLink = g.link && g.link.trim() !== '';
    const btnClass = temLink ? 'btn btn-whatsapp btn-card' : 'btn btn-card grupo-btn disabled';
    const btnText = temLink ? 'Entrar no grupo' : 'Em breve';
    const href = temLink ? g.link : '#';
    const target = temLink ? 'target="_blank" rel="noopener noreferrer"' : '';
    return `
      <article class="grupo-card">
        <h3 class="grupo-nome">${g.nome}</h3>
        <p class="grupo-desc">${g.descricao}</p>
        <a href="${href}" class="${btnClass}" ${target}>${btnText}</a>
      </article>`;
  }).join('');
}

function initLocalizacao() {
  const cidade = document.getElementById('local-cidade');
  const semana = document.getElementById('local-semana');
  const sabado = document.getElementById('local-sabado');
  if (cidade) cidade.textContent = DADOS.loja.cidade;
  if (semana) semana.textContent = DADOS.loja.horarios.semana;
  if (sabado) sabado.textContent = DADOS.loja.horarios.sabado;
}

function initFooter() {
  const elCidade = document.getElementById('footer-cidade');
  const elAno = document.getElementById('ano');
  if (elCidade) elCidade.textContent = DADOS.loja.cidade;
  if (elAno) elAno.textContent = new Date().getFullYear();

  // Botões sociais do rodapé (Instagram + WhatsApp)
  const ig = document.getElementById('footer-instagram');
  const wa = document.getElementById('footer-whatsapp-btn');
  if (ig) {
    ig.href = DADOS.loja.instagram;
    ig.setAttribute('aria-label', 'Instagram da Corpo Culto');
  }
  if (wa) {
    wa.href = whatsappUrl('Olá! Gostaria de mais informações sobre a Corpo Culto Suplementos.');
    wa.setAttribute('aria-label', 'WhatsApp da Corpo Culto');
  }

  // Botão flutuante do Instagram (presente em todas as páginas)
  const floatIg = document.getElementById('float-instagram');
  if (floatIg) floatIg.href = DADOS.loja.instagram;
}
