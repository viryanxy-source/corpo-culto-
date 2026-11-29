document.addEventListener('DOMContentLoaded', () => {
  initLoja();
  initMenu();
  initProdutos();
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
  const links = ['header-whatsapp','mobile-whatsapp','hero-whatsapp','local-whatsapp','footer-whatsapp','float-whatsapp','campanha-whatsapp'];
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

function initProdutos() {
  const grid = document.getElementById('produtos-grid');
  const filtros = document.querySelectorAll('.filtro-btn');
  let filtroAtual = 'todos';

  function renderProdutos() {
    const lista = filtroAtual === 'todos' ? DADOS.produtos : DADOS.produtos.filter(p => p.categoria === filtroAtual);
    if (lista.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-sec);grid-column:1/-1;">Nenhum produto nesta categoria.</p>';
      return;
    }
    grid.innerHTML = lista.map(p => {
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
    }).join('');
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
  renderProdutos();
}

function initPlanos() {
  const grid = document.getElementById('planos-grid');
  grid.innerHTML = DADOS.planos.map(plano => {
    const beneficios = plano.beneficios.map(b => `<li>${b}</li>`).join('');
    return `
      <article class="plano-card ${plano.destaque ? 'destaque' : ''} cor-${plano.cor}">
        <h3 class="plano-nome">${plano.nome}</h3>
        <div class="plano-preco">R$ ${plano.preco}<span>/mês</span></div>
        <p class="plano-periodo">Assinatura mensal</p>
        <ul class="plano-beneficios">${beneficios}</ul>
        <a href="${whatsappUrl(`Olá! Tenho interesse no plano ${plano.nome} (R$ ${plano.preco}/mês). Poderia me passar mais informações?`)}" class="btn btn-primary btn-card" target="_blank" rel="noopener noreferrer">Quero este plano</a>
      </article>`;
  }).join('');
}

function initCampanha() {
  const msg = document.getElementById('campanha-msg');
  if (msg) msg.textContent = DADOS.campanha.mensagem;
}

function initGrupos() {
  const grid = document.getElementById('grupos-grid');
  grid.innerHTML = DADOS.grupos.map(g => {
    const temLink = g.link && g.link.trim() !== '';
    const btnClass = temLink ? 'btn btn-primary btn-card' : 'btn btn-card grupo-btn disabled';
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
  document.getElementById('local-cidade').textContent = DADOS.loja.cidade;
  document.getElementById('local-semana').textContent = DADOS.loja.horarios.semana;
  document.getElementById('local-sabado').textContent = DADOS.loja.horarios.sabado;
}

function initFooter() {
  document.getElementById('footer-cidade').textContent = DADOS.loja.cidade;
  document.getElementById('ano').textContent = new Date().getFullYear();
}
