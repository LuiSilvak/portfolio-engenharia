import { projetos } from './projetos.js?v=1';

function escapar(texto) {
    return String(texto)
        .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Projetos de cada área
document.querySelectorAll('.projetos-grid[data-area]').forEach((grade) => {
    const lista = projetos.filter((p) => p.area === grade.dataset.area);
    if (!lista.length) {
        grade.innerHTML = `<p class="projeto-vazio"><i class="fas fa-pen-ruler" aria-hidden="true"></i>Projetos desta área em preparação.</p>`;
        return;
    }
    grade.innerHTML = lista.map((p) => `
        <article class="projeto">
            ${p.imagem ? `<img src="${escapar(p.imagem)}" alt="${escapar(p.titulo)}" loading="lazy">` : ''}
            <div class="projeto-corpo">
                <h3>${escapar(p.titulo)}</h3>
                <p>${escapar(p.descricao)}</p>
                <ul class="chips">${(p.ferramentas || []).map((f) => `<li>${escapar(f)}</li>`).join('')}</ul>
                ${(p.links || []).length ? `<div class="projeto-links">${p.links.map((l) =>
                    `<a href="${escapar(l.url)}" target="_blank" rel="noopener">${escapar(l.texto)} <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`).join('')}</div>` : ''}
            </div>
        </article>`).join('');
});

// Menu no celular
const botao = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-links');
botao.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
    }
});

// Destaca no menu a seção visível
const links = [...menu.querySelectorAll('a[href^="#"]')];
const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const grupos = { modelagem: 'areas', simulacao: 'areas', eletromecanica: 'areas', industria: 'areas' };
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = grupos[entrada.target.id] || entrada.target.id;
        links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => observador.observe(s));
document.querySelectorAll('.secao-area').forEach((s) => observador.observe(s));

document.getElementById('ano').textContent = new Date().getFullYear();
